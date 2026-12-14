import { cloneElement, useState } from "react";
import SidebarMobileOverlay from "../organisms/navigation/SidebarMobileOverlay";

export default function DashboardLayout({
    sidebar,
    header,
    children,
}) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const closeMobile = () => setMobileOpen(false);

    return (
        <div className="flex min-h-screen min-w-0 bg-[#faf9f5] text-slate-800">
            {cloneElement(sidebar, {
                mobileOpen,
                onCloseMobile: closeMobile,
            })}
            {mobileOpen && <SidebarMobileOverlay onClose={closeMobile} />}

            <div className="ml-0 flex min-w-0 flex-1 flex-col lg:ml-64">
                {cloneElement(header, {
                    mobileOpen,
                    onMenuClick: () => setMobileOpen((open) => !open),
                })}
                {children}
            </div>
        </div>
    );
}
