import ClassPerformanceHeader from "./ClassPerformanceHeader";
import AttendanceWarningBanner from "./AttendanceWarningBanner";
import ClassPerformanceStats from "./ClassPerformanceStats";
import ClassPerformanceCharts from "./ClassPerformanceCharts";
import StudentPerformanceTable from "./StudentPerformanceTable";

export default function TeacherPerformanceView({
    students,
    stats,
    tasks,
    requests,
}) {
    const atRiskStudents = students.filter(
        (student) =>
            Number.isFinite(student.attendance) && student.attendance < 75
    );

    return (
        <main className="max-w-6xl p-4 sm:p-8">
            <ClassPerformanceHeader studentCount={students.length} />
            <AttendanceWarningBanner students={atRiskStudents} />
            <ClassPerformanceStats students={students} stats={stats} />
            <ClassPerformanceCharts
                students={students}
                tasks={tasks}
                requests={requests}
            />
            <StudentPerformanceTable students={students} />
        </main>
    );
}
