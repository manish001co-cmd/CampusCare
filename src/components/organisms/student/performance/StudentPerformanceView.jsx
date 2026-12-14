import PerformanceHeader from "./PerformanceHeader";
import PerformanceMetrics from "./PerformanceMetrics";
import GpaTrendChart from "./GpaTrendChart";
import SessionHistorySection from "./SessionHistorySection";

export default function StudentPerformanceView({ performance }) {
    const data = performance || {};

    return (
        <main className="max-w-5xl p-4 sm:p-8">
            <PerformanceHeader />
            <PerformanceMetrics performance={data} />
            <GpaTrendChart semesterTrend={data.semesterTrend} />
            <SessionHistorySection history={data.recentHistory || []} />
        </main>
    );
}
