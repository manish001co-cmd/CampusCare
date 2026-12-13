import { useState } from "react";
import { createPortal } from "react-dom";
import Avatar from "../../atoms/Avatar";
import departmentOptions from "../../../constants/departments";

export default function RoleProfileSection({
    profile = {},
    title = "Profile",
    description = "Your account information.",
    roleLabel = "User",
    avatarVariant = "purple",
    modalTitle = "Update profile",
    displayFields = [],
    editableFields = [],
    onSaveProfile,
    externalMessage = "",
}) {
    const [draft, setDraft] = useState(null);
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState("");
    const [saveError, setSaveError] = useState("");

    const openEditor = () => {
        const initialDraft = {};
        for (const field of editableFields) {
            initialDraft[field.name] = profile?.[field.name] || "";
        }
        setDraft(initialDraft);
        setSaveError("");
        setSaveMessage("");
        setIsEditorOpen(true);
    };

    const closeEditor = () => {
        setIsEditorOpen(false);
        setDraft(null);
        setSaveError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!draft || !onSaveProfile) return;

        setIsSaving(true);
        setSaveError("");
        try {
            await onSaveProfile(draft);
            setIsEditorOpen(false);
            setDraft(null);
            setSaveMessage("Profile updated successfully.");
        } catch (requestError) {
            setSaveError(
                requestError instanceof Error
                    ? requestError.message
                    : "Unable to update your profile."
            );
        } finally {
            setIsSaving(false);
        }
    };

    const statusMessage = saveMessage || externalMessage;

    return (
        <main className="w-full max-w-7xl p-4 sm:p-7">
            <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
                    Account
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {title}
                </h1>
                <p className="mt-1 text-sm text-slate-500">{description}</p>
            </div>

            {statusMessage && (
                <div
                    role="status"
                    className="mb-5 max-w-2xl rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                >
                    {statusMessage}
                </div>
            )}

            <section className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
                    <Avatar
                        name={profile?.fullName || "User"}
                        size="lg"
                        variant={avatarVariant}
                    />
                    <div className="min-w-0">
                        <h2 className="truncate text-lg font-bold text-slate-900">
                            {profile?.fullName || "User"}
                        </h2>
                        <p className="text-sm text-slate-500">{roleLabel}</p>
                    </div>
                </div>

                <dl className="grid gap-4 pt-5 sm:grid-cols-2">
                    {displayFields.map(({ label, value }) => (
                        <div key={label} className="min-w-0">
                            <dt className="text-xs font-semibold text-slate-500">
                                {label}
                            </dt>
                            <dd className="mt-1 truncate text-sm font-medium text-slate-800">
                                {value || "—"}
                            </dd>
                        </div>
                    ))}
                </dl>

                {onSaveProfile && editableFields.length > 0 && (
                    <div className="mt-5 flex justify-end">
                        <button
                            type="button"
                            onClick={openEditor}
                            className="rounded-xl bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
                        >
                            Update
                        </button>
                    </div>
                )}
            </section>

            {isEditorOpen && draft && (
                <ProfileEditorModal
                    title={modalTitle}
                    fields={editableFields}
                    draft={draft}
                    onChange={(event) => {
                        const { name, value } = event.target;
                        setDraft((current) => ({ ...current, [name]: value }));
                    }}
                    onSubmit={handleSubmit}
                    onCancel={closeEditor}
                    isSaving={isSaving}
                    error={saveError}
                />
            )}
        </main>
    );
}

function ProfileEditorModal({
    title,
    fields,
    draft,
    onChange,
    onSubmit,
    onCancel,
    isSaving,
    error,
}) {
    return createPortal(
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="role-profile-editor-title"
                className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            >
                <h2
                    id="role-profile-editor-title"
                    className="mb-5 text-lg font-bold text-slate-900"
                >
                    {title}
                </h2>
                <form onSubmit={onSubmit} className="space-y-4">
                    {fields.map((field) => {
                        const value = draft[field.name] ?? "";
                        if (field.type === "department") {
                            return (
                                <label
                                    key={field.name}
                                    className="block text-xs font-semibold text-slate-600"
                                >
                                    {field.label}
                                    <select
                                        name={field.name}
                                        value={value}
                                        onChange={onChange}
                                        required={field.required}
                                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal text-slate-800 outline-none focus:border-indigo-500"
                                    >
                                        {!departmentOptions.includes(value) && value && (
                                            <option value={value}>{value}</option>
                                        )}
                                        {departmentOptions.map((department) => (
                                            <option key={department} value={department}>
                                                {department}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            );
                        }

                        if (field.type === "select") {
                            const normalizedOptions = (field.options || []).map(
                                (option) =>
                                    typeof option === "string"
                                        ? { value: option, label: option }
                                        : option
                            );
                            const optionValues = normalizedOptions.map(
                                (option) => option.value
                            );
                            return (
                                <label
                                    key={field.name}
                                    className="block text-xs font-semibold text-slate-600"
                                >
                                    {field.label}
                                    <select
                                        name={field.name}
                                        value={value}
                                        onChange={onChange}
                                        required={field.required}
                                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal text-slate-800 outline-none focus:border-indigo-500"
                                    >
                                        {!value && (
                                            <option value="" disabled>
                                                Select {field.label.toLowerCase()}
                                            </option>
                                        )}
                                        {!optionValues.includes(value) && value && (
                                            <option value={value}>{value}</option>
                                        )}
                                        {normalizedOptions.map((option) => (
                                            <option
                                                key={option.value}
                                                value={option.value}
                                            >
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            );
                        }

                        if (field.type === "textarea") {
                            return (
                                <label
                                    key={field.name}
                                    className="block text-xs font-semibold text-slate-600"
                                >
                                    {field.label}
                                    <textarea
                                        name={field.name}
                                        value={value}
                                        onChange={onChange}
                                        rows={3}
                                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-800 outline-none focus:border-indigo-500"
                                    />
                                </label>
                            );
                        }

                        return (
                            <label
                                key={field.name}
                                className="block text-xs font-semibold text-slate-600"
                            >
                                {field.label}
                                <input
                                    name={field.name}
                                    type={field.type || "text"}
                                    value={value}
                                    onChange={onChange}
                                    required={field.required}
                                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-800 outline-none focus:border-indigo-500"
                                />
                            </label>
                        );
                    })}

                    {error && (
                        <p role="alert" className="text-sm font-medium text-rose-700">
                            {error}
                        </p>
                    )}

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={isSaving}
                            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="rounded-xl bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 disabled:cursor-wait disabled:opacity-60"
                        >
                            {isSaving ? "Saving…" : "Save"}
                        </button>
                    </div>
                </form>
            </section>
        </div>,
        document.body
    );
}

