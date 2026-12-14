import { Menu, X } from "lucide-react";
import StudentProfilePill from "../../molecules/StudentProfilePill";
import DashboardBreadcrumb from "../shared/DashboardBreadcrumb";
import NotificationMenu from "../shared/NotificationMenu";

export default function StudentHeader({
    activeTab,
    student,
    onLogout,
    notifications = [],
    onMenuClick,
    mobileOpen = false,
}) {
    return (
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-2 border-b border-[#ece8dc] bg-[#faf9f5]/90 px-4 backdrop-blur-md sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={mobileOpen}
                    className="rounded-lg p-2 text-slate-600 hover:bg-slate-200/70 lg:hidden"
                >
                    {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
                <DashboardBreadcrumb section={activeTab} />
            </div>
            <div className="flex items-center gap-3">
                <NotificationMenu
                    notifications={notifications}
                    accent="emerald"
                />
                <StudentProfilePill
                    fullName={student?.fullName || "Student"}
                    identifier={student?.identifier || ""}
                    onLogout={onLogout}
                    profile={student || {}}
                />
            </div>
        </header>
    );
}
