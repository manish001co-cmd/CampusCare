import AppointmentRequestsHeader from "./AppointmentRequestsHeader";
import PendingRequestsSection from "./sections/PendingRequestsSection";
import HandledRequestsSection from "./sections/HandledRequestsSection";

export default function TeacherAppointmentsView({ requests, onAction }) {
    const pendingRequests = requests.filter((request) => request.status === "New");
    const handledRequests = requests.filter((request) => request.status !== "New");

    return (
        <main className="max-w-5xl p-4 sm:p-8">
            <AppointmentRequestsHeader pendingCount={pendingRequests.length} />
            <PendingRequestsSection
                requests={pendingRequests}
                onAction={onAction}
            />
            <HandledRequestsSection
                requests={handledRequests}
                onAction={onAction}
            />
        </main>
    );
}
