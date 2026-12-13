import RoleProfileSection from "../../shared/RoleProfileSection";

export default function StudentProfileView({
    profile,
    onSaveProfile,
    saveMsg,
}) {
    const displayFields = [
        { label: "Username", value: profile?.username },
        { label: "Full name", value: profile?.fullName },
        { label: "Email ID", value: profile?.email },
        { label: "Mobile number", value: profile?.phone },
        { label: "Department", value: profile?.department },
        { label: "Roll number", value: profile?.identifier },
        { label: "Semester", value: profile?.semester },
        { label: "Assigned mentor", value: profile?.mentor },
        { label: "Emergency contact", value: profile?.emergencyContact },
        { label: "Preferred mode", value: profile?.preferredMode },
    ];

    const roomLabel = profile?.mentorOffice?.trim() || "Faculty Room";
    const inPersonOption = `In-Person (${roomLabel})`;

    const editableFields = [
        { name: "fullName", label: "Full name", required: true },
        { name: "email", label: "Email ID", type: "email" },
        { name: "phone", label: "Mobile number", type: "tel" },
        { name: "department", label: "Department", type: "department", required: true },
        { name: "emergencyContact", label: "Emergency contact" },
        {
            name: "preferredMode",
            label: "Preferred mode",
            type: "select",
            options: [inPersonOption, "Virtual"],
        },
        { name: "bio", label: "Bio", type: "textarea" },
    ];

    return (
        <RoleProfileSection
            profile={profile}
            title="Profile"
            description="Your student account information."
            roleLabel="Student"
            avatarVariant="purple"
            modalTitle="Update student profile"
            displayFields={displayFields}
            editableFields={editableFields}
            onSaveProfile={onSaveProfile}
            externalMessage={saveMsg}
        />
    );
}
