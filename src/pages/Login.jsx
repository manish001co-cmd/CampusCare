import AuthLayout from "../components/templates/AuthLayout";
import LoginHeroPanel from "../components/organisms/auth/LoginHeroPanel";
import RoleSelector from "../components/organisms/auth/RoleSelector";
import DemoFillBar from "../components/molecules/DemoFillBar";
import LoginForm from "../components/organisms/auth/LoginForm";
import LoginMobileBranding from "../components/organisms/auth/LoginMobileBranding";
import LoginPageHeading from "../components/organisms/auth/LoginPageHeading";
import LoginFooterNote from "../components/organisms/auth/LoginFooterNote";
import useLogin from "../hooks/useLogin";

const roles = [
    {
        value: "student",
        label: "Student",
        description: "Profile & counselling",
        demoUser: "demo-student",
    },
    {
        value: "teacher",
        label: "Teacher",
        description: "Students & appointments",
        demoUser: "demo-teacher",
    },
    {
        value: "hod",
        label: "HOD",
        description: "Department management",
        demoUser: "demo-hod",
    },
    {
        value: "admin",
        label: "Admin",
        description: "System administration",
    },
];

export default function Login() {
    const login = useLogin();

    const handleRoleSelect = (roleValue) => {
        login.setSelectedRole(roleValue);
        login.setUsername("");
        login.setPassword("");
        login.setError("");
    };

    const demoRoles = roles.filter((role) => role.demoUser);
    const activeDemoRole =
        demoRoles.find((role) => role.demoUser === login.username)?.value || "";

    return (
        <AuthLayout heroPanel={<LoginHeroPanel />}>
            <LoginMobileBranding />
            <LoginPageHeading isRegistering={false} />
            <RoleSelector
                roles={roles}
                selectedRole={login.selectedRole}
                onSelectRole={handleRoleSelect}
            />
            <DemoFillBar
                roles={demoRoles}
                activeDemoRole={activeDemoRole}
                onQuickFill={login.handleQuickFill}
            />
            <LoginForm
                username={login.username}
                setUsername={login.setUsername}
                password={login.password}
                setPassword={login.setPassword}
                selectedRole={login.selectedRole}
                onSubmit={login.handleSubmit}
                isLoading={login.isLoading}
                error={login.error}
                onForgotPassword={login.handleForgotPassword}
            />
            <LoginFooterNote />
        </AuthLayout>
    );
}
