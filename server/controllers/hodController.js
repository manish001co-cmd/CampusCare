import mongoose from "mongoose";
import { User } from "../models/User.js";
import { Appointment } from "../models/Appointment.js";

const ATTENDANCE_RISK_THRESHOLD = 85;
const GPA_RISK_THRESHOLD = 7;

function getStudentRiskReasons(student) {
  const reasons = [];
  if (
    Number.isFinite(student.attendance) &&
    student.attendance < ATTENDANCE_RISK_THRESHOLD
  ) {
    reasons.push(`Attendance below ${ATTENDANCE_RISK_THRESHOLD}%`);
  }
  if (Number.isFinite(student.gpa) && student.gpa < GPA_RISK_THRESHOLD) {
    reasons.push(`GPA below ${GPA_RISK_THRESHOLD}`);
  }
  return reasons;
}

const DEMO_USER_FILTER = { $or: [{ isDemo: true }, { username: /^demo-/ }] };
const REAL_USER_FILTER = { isDemo: { $ne: true }, username: { $not: /^demo-/ } };

function isDemoAccount(user) {
  return Boolean(user?.isDemo || user?.username?.startsWith("demo-"));
}

export async function getHodDashboard(req, res) {
  try {
    const isDemo = isDemoAccount(req.user);
    const department = req.user.department;
    if (!isDemo && !department) {
      return res.status(403).json({
        success: false,
        message: "Your account is not assigned to a department.",
      });
    }

    const [students, faculty] = await Promise.all([
      User.find(
        isDemo
          ? { role: "student", ...DEMO_USER_FILTER }
          : { role: "student", department, ...REAL_USER_FILTER }
      )
        .select("fullName username identifier attendance gpa mentor")
        .sort({ fullName: 1 }),
      User.find(
        isDemo
          ? { role: "teacher", ...DEMO_USER_FILTER }
          : { role: "teacher", department, ...REAL_USER_FILTER }
      )
        .select("fullName username email identifier")
        .sort({ fullName: 1 })
        .lean(),
    ]);

    const studentIds = students.map((student) => student._id);
    const appointments = studentIds.length
      ? await Appointment.find({ studentId: { $in: studentIds } })
          .select("studentId counsellorName type title date time location status")
          .sort({ date: -1, createdAt: -1 })
          .lean()
      : [];
    const studentById = new Map(
      students.map((student) => [student._id.toString(), student])
    );

    const studentsAtRisk = students
      .map((student) => ({
        id: student._id,
        fullName: student.fullName,
        username: student.username,
        identifier: student.identifier,
        attendance: student.attendance,
        gpa: student.gpa,
        mentor: student.mentor || "",
        riskReasons: getStudentRiskReasons(student),
      }))
      .filter((student) => student.riskReasons.length > 0);

    const appointmentTypes = {
      academic: 0,
      career: 0,
      personal: 0,
    };
    for (const appointment of appointments) {
      if (Object.hasOwn(appointmentTypes, appointment.type)) {
        appointmentTypes[appointment.type] += 1;
      }
    }

    const recordedAttendance = students
      .map((student) => student.attendance)
      .filter(Number.isFinite);
    const recordedGpa = students
      .map((student) => student.gpa)
      .filter(Number.isFinite);

    return res.json({
      success: true,
      profile: {
        id: req.user._id,
        username: req.user.username,
        fullName: req.user.fullName,
        email: req.user.email,
        department,
        identifier: req.user.identifier,
        phone: req.user.phone || "",
        office: req.user.office || "",
        role: req.user.role,
      },
      summary: {
        studentCount: students.length,
        facultyCount: faculty.length,
        studentsAtRisk: studentsAtRisk.length,
        pendingAppointments: appointments.filter(
          (appointment) => appointment.status === "Pending"
        ).length,
        completedSessions: appointments.filter(
          (appointment) => appointment.status === "Completed"
        ).length,
        averageAttendance: recordedAttendance.length
          ? Math.round(
              recordedAttendance.reduce((total, value) => total + value, 0) /
                recordedAttendance.length
            )
          : null,
        averageGpa: recordedGpa.length
          ? Number(
              (
                recordedGpa.reduce((total, value) => total + value, 0) /
                recordedGpa.length
              ).toFixed(1)
            )
          : null,
        appointmentTypes,
      },
      faculty: faculty.map((member) => ({
        id: member._id,
        fullName: member.fullName,
        username: member.username,
        email: member.email || "",
        identifier: member.identifier || "",
      })),
      students: students.map((student) => ({
        id: student._id,
        fullName: student.fullName,
        username: student.username,
        identifier: student.identifier,
        attendance: student.attendance,
        gpa: student.gpa,
        mentor: student.mentor || "",
        riskReasons: getStudentRiskReasons(student),
      })),
      studentsAtRisk,
      appointments: appointments.map((appointment) => {
        const student = studentById.get(appointment.studentId.toString());
        return {
          id: appointment._id,
          studentName: student?.fullName || "Student",
          studentIdentifier: student?.identifier || "",
          counsellorName: appointment.counsellorName,
          type: appointment.type,
          title: appointment.title,
          date: appointment.date,
          time: appointment.time,
          location: appointment.location,
          status: appointment.status,
        };
      }),
    });
  } catch (error) {
    console.error("HOD dashboard data error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching department dashboard",
    });
  }
}

export async function updateHodProfile(req, res) {
  const allowedFields = ["fullName", "email", "phone", "department", "office"];
  const updates = {};

  for (const field of allowedFields) {
    if (!Object.hasOwn(req.body ?? {}, field)) continue;
    if (typeof req.body[field] !== "string") {
      return res.status(400).json({
        success: false,
        message: `${field} must be a string.`,
      });
    }
    updates[field] = req.body[field].trim();
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Provide at least one profile field to update.",
    });
  }
  if (Object.hasOwn(updates, "fullName") && !updates.fullName) {
    return res.status(400).json({
      success: false,
      message: "Full name cannot be empty.",
    });
  }

  try {
    const hod = await User.findById(req.user._id);
    if (!hod) {
      return res.status(404).json({
        success: false,
        message: "HOD account not found.",
      });
    }

    Object.assign(hod, updates);
    await hod.save();

    return res.json({
      success: true,
      message: "Profile updated successfully.",
      profile: {
        id: hod._id,
        username: hod.username,
        fullName: hod.fullName,
        email: hod.email || "",
        phone: hod.phone || "",
        department: hod.department || "",
        identifier: hod.identifier || "",
        office: hod.office || "",
        role: hod.role,
      },
    });
  } catch (error) {
    console.error("HOD profile update error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update your profile.",
    });
  }
}

export async function assignStudentMentor(req, res) {
  try {
    const { studentId } = req.params;
    const { facultyId } = req.body;

    const isDemo = isDemoAccount(req.user);
    if (!isDemo && !req.user.department) {
      return res.status(403).json({
        success: false,
        message: "Your account is not assigned to a department.",
      });
    }

    if (
      !mongoose.isValidObjectId(studentId) ||
      !mongoose.isValidObjectId(facultyId)
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid student and faculty member are required.",
      });
    }

    const [student, faculty] = await Promise.all([
      User.findOne({
        _id: studentId,
        role: "student",
        ...(isDemo
          ? DEMO_USER_FILTER
          : { department: req.user.department, ...REAL_USER_FILTER }),
      }),
      User.findOne({
        _id: facultyId,
        role: "teacher",
        ...(isDemo
          ? DEMO_USER_FILTER
          : { department: req.user.department, ...REAL_USER_FILTER }),
      }).select("fullName"),
    ]);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found in your department.",
      });
    }
    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: "Faculty member not found in your department.",
      });
    }

    student.mentor = faculty.fullName;
    student.mentorId = faculty._id;
    await student.save();

    return res.json({
      success: true,
      message: "Faculty mentor assigned successfully.",
      studentId: student._id,
      mentor: student.mentor,
    });
  } catch (error) {
    console.error("Student mentor assignment error:", error);
    return res.status(500).json({
      success: false,
      message: "Error assigning faculty mentor.",
    });
  }
}

export async function assignMentorToStudents(req, res) {
  try {
    const { studentIds, facultyId } = req.body ?? {};
    const isDemo = isDemoAccount(req.user);

    if (!isDemo && !req.user.department) {
      return res.status(403).json({
        success: false,
        message: "Your account is not assigned to a department.",
      });
    }

    if (
      !Array.isArray(studentIds) ||
      studentIds.length === 0 ||
      !mongoose.isValidObjectId(facultyId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Select at least one student and a valid faculty member.",
      });
    }

    const validStudentIds = studentIds.filter((id) =>
      mongoose.isValidObjectId(id)
    );
    if (validStudentIds.length !== studentIds.length) {
      return res.status(400).json({
        success: false,
        message: "One or more selected students are invalid.",
      });
    }

    const faculty = await User.findOne({
      _id: facultyId,
      role: "teacher",
      ...(isDemo
        ? DEMO_USER_FILTER
        : { department: req.user.department, ...REAL_USER_FILTER }),
    }).select("fullName");

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: "Faculty member not found in your department.",
      });
    }

    const studentFilter = {
      _id: { $in: validStudentIds },
      role: "student",
      ...(isDemo
        ? DEMO_USER_FILTER
        : { department: req.user.department, ...REAL_USER_FILTER }),
    };

    const matchingStudents = await User.find(studentFilter).select("_id").lean();
    if (!matchingStudents.length) {
      return res.status(404).json({
        success: false,
        message: "No matching students found in your department.",
      });
    }

    const matchedIds = matchingStudents.map((student) => student._id);
    await User.updateMany(
      { _id: { $in: matchedIds } },
      { $set: { mentor: faculty.fullName, mentorId: faculty._id } }
    );

    return res.json({
      success: true,
      message: `Faculty mentor assigned to ${matchedIds.length} student${matchedIds.length === 1 ? "" : "s"}.`,
      studentIds: matchedIds.map((id) => id.toString()),
      mentor: faculty.fullName,
    });
  } catch (error) {
    console.error("Bulk student mentor assignment error:", error);
    return res.status(500).json({
      success: false,
      message: "Error assigning faculty mentor.",
    });
  }
}
