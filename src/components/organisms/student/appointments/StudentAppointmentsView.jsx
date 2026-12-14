import AppointmentPageHeader from "./AppointmentPageHeader";
import AppointmentStatusTabs from "./AppointmentStatusTabs";
import AppointmentStatusSection from "./AppointmentStatusSection";

export default function StudentAppointmentsView({
    appointments = [],
    statusFilter,
    setStatusFilter,
    onRequestNew,
}) {
    return (
        <main className="max-w-5xl p-4 sm:p-8">
            <AppointmentPageHeader onRequestNew={onRequestNew} />
            <AppointmentStatusTabs
                activeStatus={statusFilter}
                onSelectStatus={setStatusFilter}
            />
            <AppointmentStatusSection
                status={statusFilter}
                appointments={appointments}
                onRequestNew={onRequestNew}
            />
        </main>
    );
}
