import { useState } from "react";
import { apiUrl } from "../../api";

const emptyProfile = {
    fullName: "",
    username: "",
    email: "",
    department: "",
    identifier: "",
    semester: "",
    phone: "",
    emergencyContact: "",
    preferredMode: "",
    bio: "",
    mentor: "",
    mentorEmail: "",
    mentorRole: "",
    mentorOffice: "",
};

async function readResponse(response) {
    const body = await response.text();
    let data;
    try {
        data = JSON.parse(body);
    } catch {
        throw new Error(
            `The student API returned an invalid response (HTTP ${response.status}).`
        );
    }

    if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update your profile.");
    }
    return data;
}

export default function useStudentProfile() {
    const [profile, setProfile] = useState(emptyProfile);
    const [profileEdit, setProfileEdit] = useState(emptyProfile);
    const [profileSaveMsg, setProfileSaveMsg] = useState("");
    const [error, setError] = useState("");

    const saveProfile = async (updates) => {
        setProfileSaveMsg("");
        setError("");

        const token = localStorage.getItem("campuscare_token");
        if (!token) {
            throw new Error("Your session has expired. Please sign in again.");
        }

        const response = await fetch(apiUrl("/api/auth/profile"), {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(updates),
        });
        const result = await readResponse(response);
        const mergedProfile = { ...profile, ...result.user };
        setProfile(mergedProfile);
        setProfileEdit(mergedProfile);

        try {
            const storedUser = JSON.parse(
                localStorage.getItem("campuscare_user") || "{}"
            );
            localStorage.setItem(
                "campuscare_user",
                JSON.stringify({ ...storedUser, ...result.user })
            );
        } catch {
            // ignore localStorage parse error
        }

        setProfileSaveMsg("Profile updated successfully.");
        return result;
    };

    const handleSaveProfile = async (event) => {
        event.preventDefault();
        try {
            await saveProfile({
                phone: profileEdit.phone,
                emergencyContact: profileEdit.emergencyContact,
                preferredMode: profileEdit.preferredMode,
                bio: profileEdit.bio,
            });
        } catch (requestError) {
            setError(
                requestError instanceof Error
                    ? requestError.message
                    : "Unable to update your profile."
            );
        }
    };

    return {
        profile,
        setProfile,
        profileEdit,
        setProfileEdit,
        profileSaveMsg,
        setProfileSaveMsg,
        error,
        saveProfile,
        handleSaveProfile,
    };
}
