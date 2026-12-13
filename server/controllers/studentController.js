import { User } from "../models/User.js";
import { Appointment } from "../models/Appointment.js";
import { Notification } from "../models/Notification.js";
import { Task } from "../models/Task.js";

const DEMO_USER_FILTER = { $or: [{ isDemo: true }, { username: /^demo-/ }] };
const REAL_USER_FILTER = { isDemo: { $ne: true }, username: { $not: /^demo-/ } };

function isDemoAccount(user) {
  return Boolean(user?.isDemo || user?.username?.startsWith("demo-"));
}

// GET /api/student/dashboard
export async function getStudentDashboard(req, res) {
  try {
    const user = req.user;
    const isDemo = isDemoAccount(user);
    const scopeFilter = isDemo ? DEMO_USER_FILTER : REAL_USER_FILTER;

    const [appointments, tasks, mentor, counsellors] = await Promise.all([
      Appointment.find({ studentId: user._id }).sort({ createdAt: -1 }).lean(),
      Task.find({ studentId: user._id })
        .sort({ completed: 1, dueDate: 1 })
        .lean(),
      isDemo
        ? User.findOne({ role: "teacher", ...DEMO_USER_FILTER })
          .select("fullName email designation office")
          .lean()
        : user.mentorId
          ? User.findOne({ _id: user.mentorId, ...REAL_USER_FILTER })
            .select("fullName email designation office")
            .lean()
          : User.findOne({
            role: "teacher",
            ...REAL_USER_FILTER,
            fullName: user.mentor,
            department: user.department,
          })
            .select("fullName email designation office")
            .lean(),
      User.find({
        role: { $in: ["teacher", "hod"] },
        ...scopeFilter,
        ...(!isDemo && user.department ? { department: user.department } : {}),
      })
        .select("fullName role department designation")
        .sort({ fullName: 1 })
        .lean(),
    ]);

    const allowedCounsellorNames = new Set(counsellors.map((c) => c.fullName));
    const filteredAppointments = isDemo
      ? appointments.filter((appointment) =>
        allowedCounsellorNames.has(appointment.counsellorName)
      )
      : appointments;
    const filteredTasks = isDemo
      ? tasks.filter(
        (task) => !task.assignedBy || allowedCounsellorNames.has(task.assignedBy)
      )
      : tasks;

    const notifications = await Notification.find({ userId: user._id })
      .sort({ createdAt: -1 })
      .limit(25)
      .lean();

    const completedCount = filteredAppointments.filter(
      (appointment) => appointment.status === "Completed"
    ).length;

    return res.json({
      success: true,
      profile: {
        id: user._id,
        username: user.username,
        fullName: user.fullName,
        email: user.email || "",
        department: user.department || "",
        identifier: user.identifier || "",
        semester: user.semester || "",
        phone: user.phone || "",
        emergencyContact: user.emergencyContact || "",
        preferredMode: user.preferredMode || "",
        bio: user.bio || "",
        mentor: mentor?.fullName || (isDemo ? "Demo Teacher" : user.mentor || ""),
        mentorEmail: mentor?.email || "",
        mentorRole: mentor?.designation || "",
        mentorOffice: mentor?.office || "",
        role: user.role,
        isDemo,
      },
      counsellors: counsellors.map((counsellor) => ({
        id: counsellor._id,
        fullName: counsellor.fullName,
        role: counsellor.role,
        department: counsellor.department || "",
        designation: counsellor.designation || "",
      })),
      appointments: filteredAppointments,
      tasks: filteredTasks,
      notifications: notifications.map((notification) => ({
        id: notification._id,
        title: notification.title,
        body: notification.body,
        type: notification.type,
        read: notification.read,
        time: notification.createdAt
          ? new Date(notification.createdAt).toLocaleString()
          : "Just now",
      })),
      performance: {
        cgpa: user.gpa ?? null,
        attendance: user.attendance ?? null,
        totalSessionsCompleted: completedCount,
        gpaGrowth: isDemo ? "+0.3 vs last semester" : "",
        attendanceStatus:
          user.attendance == null
            ? ""
            : user.attendance >= 85
              ? "Above 85% requirement"
              : "Below 85% requirement",
        semesterTrend: isDemo
          ? [
            { semester: "Sem 1", gpa: 7.8 },
            { semester: "Sem 2", gpa: 8.0 },
            { semester: "Sem 3", gpa: 8.1 },
            { semester: "Sem 4", gpa: user.gpa ?? 8.4 },
          ]
          : [],
        recentHistory: filteredAppointments
          .filter((appointment) => appointment.status === "Completed")
          .map((appointment) => ({
            id: appointment._id,
            date: appointment.date,
            title: appointment.title,
            mentor: appointment.counsellorName,
            outcome: appointment.notes || "",
            type: appointment.type,
          })),
      },
    });
  } catch (error) {
    console.error("Student dashboard data error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching student dashboard.",
    });
  }
}

// PUT /api/student/profile
export async function updateStudentProfile(req, res) {
  try {
    const allowedFields = [
      "phone",
      "emergencyContact",
      "preferredMode",
      "bio",
    ];
    const updates = {};

    for (const field of allowedFields) {
      if (!Object.hasOwn(req.body, field)) continue;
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

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-password");

    return res.json({
      success: true,
      message: "Profile updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Student profile update error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating profile.",
    });
  }
}

// POST /api/student/appointments
export async function createAppointment(req, res) {
  try {
    const user = req.user;
    const { counsellorName, type, title, date, time, location, notes } =
      req.body;

    if (
      typeof title !== "string" ||
      typeof date !== "string" ||
      typeof time !== "string" ||
      !title.trim() ||
      !date.trim() ||
      !time.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a title, date, and time.",
      });
    }
    if (
      type !== undefined &&
      !["academic", "career", "personal"].includes(type)
    ) {
      return res.status(400).json({
        success: false,
        message: "Select a valid counselling type.",
      });
    }
    const isDemo = isDemoAccount(user);
    const selectedCounsellor =
      typeof counsellorName === "string" && counsellorName.trim()
        ? counsellorName.trim()
        : user.mentor;
    const counsellor = selectedCounsellor
      ? await User.findOne({
        fullName: selectedCounsellor,
        role: { $in: ["teacher", "hod"] },
        ...(isDemo ? DEMO_USER_FILTER : REAL_USER_FILTER),
        ...(!isDemo && user.department ? { department: user.department } : {}),
      }).select("_id")
      : null;
    if (!counsellor) {
      return res.status(400).json({
        success: false,
        message: "Select an available counsellor from your department.",
      });
    }

    const appointment = await Appointment.create({
      studentId: user._id,
      studentUsername: user.username,
      counsellorName: selectedCounsellor,
      type: type || "academic",
      title: title.trim(),
      date: date.trim(),
      time: time.trim(),
      location:
        typeof location === "string" && location.trim()
          ? location.trim()
          : user.preferredMode || "",
      status: "Pending",
      notes: typeof notes === "string" ? notes.trim() : "",
    });

    if (counsellor) {
      await Notification.create({
        userId: counsellor._id,
        type: "appointment",
        title: "New appointment request",
        body: `${user.fullName} requested: ${title.trim()}`,
      });
    }

    return res.status(201).json({
      success: true,
      message: "Counselling appointment requested successfully.",
      appointment,
    });
  } catch (error) {
    console.error("Student appointment creation error:", error);
    return res.status(500).json({
      success: false,
      message: "Error requesting appointment.",
    });
  }
}

// PATCH /api/student/tasks/:id/toggle
export async function toggleTask(req, res) {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ _id: id, studentId: req.user._id });
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    task.completed = !task.completed;
    await task.save();

    const isDemo = isDemoAccount(req.user);
    const teacher = await User.findOne({
      role: "teacher",
      ...(isDemo ? DEMO_USER_FILTER : REAL_USER_FILTER),
      ...(!isDemo
        ? {
            $or: [
              { _id: req.user.mentorId },
              { fullName: req.user.mentor, department: req.user.department, mentorId: null },
            ],
          }
        : {}),
    }).select("_id fullName");

    if (teacher) {
      await Notification.create({
        userId: teacher._id,
        type: "task",
        title: "Student task update",
        body: `${req.user.fullName} marked task as ${task.completed ? "completed" : "pending"}: ${task.title}`,
      });
    }

    return res.json({
      success: true,
      message: `Task marked as ${task.completed ? "completed" : "pending"}.`,
      task,
    });
  } catch (error) {
    console.error("Student task update error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating task.",
    });
  }
}
