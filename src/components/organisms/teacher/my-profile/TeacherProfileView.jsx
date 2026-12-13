import RoleProfileSection from "../../shared/RoleProfileSection";

export default function TeacherProfileView({ teacher, onUpdateProfile }) {
    const displayFields = [
        { label: "Username", value: teacher?.username },
        { label: "Full name", value: teacher?.fullName },
        { label: "Email ID", value: teacher?.email },
        { label: "Mobile number", value: teacher?.phone },
        { label: "Department", value: teacher?.department },
        { label: "Room number", value: teacher?.office },
        { label: "Designation", value: teacher?.designation },
        { label: "Specialization", value: teacher?.specialization },
    ];

    const editableFields = [
        { name: "fullName", label: "Full name", required: true },
        { name: "email", label: "Email ID", type: "email" },
        { name: "phone", label: "Mobile number", type: "tel" },
        { name: "department", label: "Department", type: "department", required: true },
        { name: "office", label: "Room number" },
        { name: "designation", label: "Designation" },
        { name: "specialization", label: "Specialization" },
        { name: "bio", label: "Bio", type: "textarea" },
    ];

    return (
        <RoleProfileSection
            profile={teacher}
            title="Profile"
            description="Your faculty account information."
            roleLabel={teacher?.designation || "Faculty Mentor"}
            avatarVariant="purple"
            modalTitle="Update teacher profile"
            displayFields={displayFields}
            editableFields={editableFields}
            onSaveProfile={onUpdateProfile}
        />
    );
}
