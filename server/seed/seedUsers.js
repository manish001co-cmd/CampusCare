import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, ".env") });
dotenv.config({ path: path.resolve(__dirname, "../.env") });
import { connectDB } from "../config/db.js";
import { Appointment } from "../models/Appointment.js";
import { Notification } from "../models/Notification.js";
import { Task } from "../models/Task.js";
import { User } from "../models/User.js";

const DEMO_Account_PASSWORD = "password123";
const DEPARTMENT = "Computer Science & Engineering";
const DEMO_DEPARTMENT = "Demo Department";
const DEMO_PASSWORD = "CSE001";
const Admin_password = "CC123";

export const initialUsers = [
  {
    username: "CCadmin",
    password: Admin_password,
    role: "admin",
    fullName: "System Administrator",
    email: "admin@campuscare.edu",
    department: "Campus Administration",
    identifier: "ADMIN-001",
  },
  {
    username: "demo-student",
    password: DEMO_Account_PASSWORD,
    role: "student",
    fullName: "Demo Student",
    email: "demo.student@campuscare.edu",
    department: DEMO_DEPARTMENT,
    identifier: "CSE-2026-DEMO",
    semester: "Semester 4",
    mentor: "Demo Teacher",
    gpa: 8.4,
    attendance: 90,
    isDemo: true,
    phone: "+91 90000 00001",
    emergencyContact: "+91 90000 00009 (Demo Guardian)",
    preferredMode: "In-Person (Demo Room 101)",
    bio: "Demo-only student workflow preview for role structure and counselling flow.",
  },
  {
    username: "demo-teacher",
    password: DEMO_Account_PASSWORD,
    role: "teacher",
    fullName: "Demo Teacher",
    email: "demo.teacher@campuscare.edu",
    department: DEMO_DEPARTMENT,
    identifier: "CSE-DEMO-TEACHER",
    isDemo: true,
    phone: "+91 90000 00002",
    designation: "Demo Faculty Mentor",
    office: "Demo Room 101",
    specialization: "Demo mentoring workflow",
    bio: "Demo-only teacher workflow preview for student oversight and mentoring.",
  },
  {
    username: "demo-hod",
    password: DEMO_Account_PASSWORD,
    role: "hod",
    fullName: "Demo HOD",
    email: "demo.hod@campuscare.edu",
    department: DEMO_DEPARTMENT,
    identifier: "HOD-CSE-DEMO",
    isDemo: true,
    phone: "+91 90000 00003",
    designation: "Demo Department Head",
    office: "Demo Office",
    bio: "Demo-only HOD workflow preview for department oversight and mentoring.",
  },

  {
    username: "hod",
    password: DEMO_PASSWORD,
    role: "hod",
    fullName: "Mr. B.L. Pal",
    email: "demo.hod@campuscare.edu",
    department: DEPARTMENT,
    designation: "Department Head",
    office: "MB-140",
    bio: "HOD workflow preview for department oversight and mentoring.",
  },

   {
    username: "EMP001",
    password: DEMO_PASSWORD,
    role: "teacher",
    fullName: "Mr. Dilip Menariya",
    email: "emp001@campuscare.edu",
    department: DEPARTMENT,
    designation: "Demo Faculty",
    office: "Mb-138",
    specialization: "mentoring workflow",
    bio: "teacher workflow preview for student oversight and mentoring.",
  },
   {
    username: "EMP002",
    password: DEMO_PASSWORD,
    role: "teacher",
    fullName: "Ms. Yukti Tiwari",
    email: "emp002@campuscare.edu",
    department: DEPARTMENT,
    designation: "Faculty",
    office: "Mb-142",
    specialization: "mentoring workflow",
    bio: "teacher workflow preview for student oversight and mentoring.",
  },
  {
    username: "mu001",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Aarav Sharma",
    email: "aarav.sharma@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-001",
    semester: "Semester 5",
    mentor: "Mr. Dilip Menariya",
    gpa: 8.6,
    attendance: 92,
    phone: "+91 98765 43210",
    emergencyContact: "+91 98765 01234 (Guardian)",
    preferredMode: "In-Person (Room 2B)",
    bio: "Interested in software engineering, distributed systems, and student wellbeing.",
  },
  {
    username: "mu002",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Neha Singh",
    email: "neha.singh@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-002",
    semester: "Semester 3",
    mentor: "Mr. Dilip Menariya",
    gpa: 7.4,
    attendance: 82,
    phone: "+91 98765 12345",
    emergencyContact: "+91 98765 22345 (Guardian)",
    preferredMode: "Virtual Video Call",
    bio: "Working on study planning and confidence with core programming courses.",
  },
  {
    username: "mu003",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Kabir Patel",
    email: "kabir.patel@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-003",
    semester: "Semester 1",
    mentor: "Ms. Yukti Tiwari",
    gpa: 6.8,
    attendance: 73,
    phone: "+91 98765 34567",
    emergencyContact: "+91 98765 45678 (Guardian)",
    preferredMode: "Hybrid / Flexible",
    bio: "First-year student looking for academic and time-management support.",
  },
  {
    username: "mu004",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Riya Kapoor",
    email: "riya.kapoor@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-004",
    semester: "Semester 5",
    mentor: "Mr. Dilip Menariya",
    gpa: 8.4,
    attendance: 90,
    phone: "+91 98765 20011",
    emergencyContact: "+91 98765 20012 (Guardian)",
    preferredMode: "In-Person (Room 2B)",
    bio: "Interested in mentoring support and project-based learning.",
  },
  {
    username: "mu005",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Ishaan Verma",
    email: "ishaan.verma@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-005",
    semester: "Semester 4",
    mentor: "Mr. Dilip Menariya",
    gpa: 7.9,
    attendance: 88,
    phone: "+91 98765 20021",
    emergencyContact: "+91 98765 20022 (Guardian)",
    preferredMode: "Virtual Video Call",
    bio: "Strives to improve academic planning and communication confidence.",
  },
  {
    username: "mu006",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Meera Joshi",
    email: "meera.joshi@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-006",
    semester: "Semester 4",
    mentor: "Mr. Dilip Menariya",
    gpa: 8.1,
    attendance: 93,
    phone: "+91 98765 20031",
    emergencyContact: "+91 98765 20032 (Guardian)",
    preferredMode: "Hybrid / Flexible",
    bio: "Interested in balancing academics with personal wellbeing and mentoring support.",
  },
  {
    username: "mu007",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Vihaan Nair",
    email: "vihaan.nair@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-007",
    semester: "Semester 3",
    mentor: "Mr. Dilip Menariya",
    gpa: 7.5,
    attendance: 84,
    phone: "+91 98765 20041",
    emergencyContact: "+91 98765 20042 (Guardian)",
    preferredMode: "In-Person (Room 2B)",
    bio: "Working on time-management and study routines with mentor guidance.",
  },
  {
    username: "mu008",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Ananya Rao",
    email: "ananya.rao@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-008",
    semester: "Semester 5",
    mentor: "Mr. Dilip Menariya",
    gpa: 8.7,
    attendance: 95,
    phone: "+91 98765 20051",
    emergencyContact: "+91 98765 20052 (Guardian)",
    preferredMode: "Virtual Video Call",
    bio: "Looking for structured academic mentoring and career planning support.",
  },
  {
    username: "mu009",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Dhruv Sen",
    email: "dhruv.sen@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-009",
    semester: "Semester 2",
    mentor: "Mr. Dilip Menariya",
    gpa: 7.2,
    attendance: 80,
    phone: "+91 98765 20061",
    emergencyContact: "+91 98765 20062 (Guardian)",
    preferredMode: "Hybrid / Flexible",
    bio: "Needs support with coursework load and confidence in programming labs.",
  },
  {
    username: "mu010",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Pooja Iyer",
    email: "pooja.iyer@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-010",
    semester: "Semester 4",
    mentor: "Mr. Dilip Menariya",
    gpa: 8.3,
    attendance: 89,
    phone: "+91 98765 20071",
    emergencyContact: "+91 98765 20072 (Guardian)",
    preferredMode: "In-Person (Room 2B)",
    bio: "Interested in mentoring conversations around academic performance and growth.",
  },
  {
    username: "mu011",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Aditi Khanna",
    email: "aditi.khanna@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-011",
    semester: "Semester 3",
    mentor: "Mr. Dilip Menariya",
    gpa: 7.8,
    attendance: 86,
    phone: "+91 98765 20081",
    emergencyContact: "+91 98765 20082 (Guardian)",
    preferredMode: "Virtual Video Call",
    bio: "Seeks support with academic strategy, peer collaboration, and mental wellbeing.",
  },
  {
    username: "mu012",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Yash Malhotra",
    email: "yash.malhotra@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-012",
    semester: "Semester 1",
    mentor: "Ms. Yukti Tiwari",
    gpa: 6.9,
    attendance: 75,
    phone: "+91 98765 20091",
    emergencyContact: "+91 98765 20092 (Guardian)",
    preferredMode: "Hybrid / Flexible",
    bio: "Transitioning into university life and seeking first-year mentoring support.",
  },
  {
    username: "mu013",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Saanvi Kulkarni",
    email: "saanvi.kulkarni@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-013",
    semester: "Semester 2",
    mentor: "Ms. Yukti Tiwari",
    gpa: 7.3,
    attendance: 81,
    phone: "+91 98765 20101",
    emergencyContact: "+91 98765 20102 (Guardian)",
    preferredMode: "Virtual Video Call",
    bio: "Needs coaching for programming fundamentals and study habits.",
  },
  {
    username: "mu014",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Arnav Shah",
    email: "arnav.shah@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-014",
    semester: "Semester 3",
    mentor: "Ms. Yukti Tiwari",
    gpa: 7.7,
    attendance: 85,
    phone: "+91 98765 20111",
    emergencyContact: "+91 98765 20112 (Guardian)",
    preferredMode: "In-Person (Room 2B)",
    bio: "Learning to plan coursework and build better academic routines.",
  },
  {
    username: "mu015",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Tanvi Desai",
    email: "tanvi.desai@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-015",
    semester: "Semester 2",
    mentor: "Ms. Yukti Tiwari",
    gpa: 7.1,
    attendance: 79,
    phone: "+91 98765 20121",
    emergencyContact: "+91 98765 20122 (Guardian)",
    preferredMode: "Hybrid / Flexible",
    bio: "Looking for mentoring around lab performance and confidence-building.",
  },
  {
    username: "mu016",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Kunal Gupta",
    email: "kunal.gupta@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-016",
    semester: "Semester 1",
    mentor: "Ms. Yukti Tiwari",
    gpa: 6.7,
    attendance: 72,
    phone: "+91 98765 20131",
    emergencyContact: "+91 98765 20132 (Guardian)",
    preferredMode: "Hybrid / Flexible",
    bio: "Needs support with study planning, time management, and course transition.",
  },
  {
    username: "mu017",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Nisha Reddy",
    email: "nisha.reddy@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-017",
    semester: "Semester 4",
    mentor: "Ms. Yukti Tiwari",
    gpa: 8.2,
    attendance: 91,
    phone: "+91 98765 20141",
    emergencyContact: "+91 98765 20142 (Guardian)",
    preferredMode: "Virtual Video Call",
    bio: "Interested in structured mentoring for better academic consistency.",
  },
  {
    username: "mu018",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Rohan Batra",
    email: "rohan.batra@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-018",
    semester: "Semester 2",
    mentor: "Ms. Yukti Tiwari",
    gpa: 7.6,
    attendance: 83,
    phone: "+91 98765 20151",
    emergencyContact: "+91 98765 20152 (Guardian)",
    preferredMode: "In-Person (Room 2B)",
    bio: "Seeking mentoring for academic planning and engineering portfolio growth.",
  },
  {
    username: "mu019",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Suhani Chawla",
    email: "suhani.chawla@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-019",
    semester: "Semester 5",
    mentor: "Ms. Yukti Tiwari",
    gpa: 8.5,
    attendance: 94,
    phone: "+91 98765 20161",
    emergencyContact: "+91 98765 20162 (Guardian)",
    preferredMode: "Virtual Video Call",
    bio: "Interested in mentoring conversations around projects and future planning.",
  },
  {
    username: "mu020",
    password: DEMO_PASSWORD,
    role: "student",
    fullName: "Aditya Banerjee",
    email: "aditya.banerjee@campuscare.edu",
    department: DEPARTMENT,
    identifier: "CSE-2026-020",
    semester: "Semester 3",
    mentor: "Ms. Yukti Tiwari",
    gpa: 7.9,
    attendance: 87,
    phone: "+91 98765 20171",
    emergencyContact: "+91 98765 20172 (Guardian)",
    preferredMode: "Hybrid / Flexible",
    bio: "Working with mentor support on academics and confidence in technical courses.",
  },
];

const DEMO_USERNAMES = initialUsers
  .filter(({ role }) => role !== "admin")
  .map(({ username }) => username);

function formatDate(offsetDays) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}

async function ensureSimpleDemoWorkspace() {
  const demoDefaults = initialUsers.filter((user) => user.isDemo);
  for (const userData of demoDefaults) {
    const lowerUsername = userData.username.toLowerCase();
    const existing = await User.findOne({ username: lowerUsername });
    if (!existing) {
      await User.create({ ...userData, username: lowerUsername });
      continue;
    }

    existing.isDemo = true;
    existing.fullName = userData.fullName;
    existing.email = userData.email;
    existing.department = userData.department;
    existing.identifier = userData.identifier;
    existing.phone = userData.phone || existing.phone;
    existing.bio = userData.bio || existing.bio;
    if (userData.role === "student") {
      existing.semester = existing.semester || userData.semester;
      existing.mentor = userData.mentor;
      existing.gpa = existing.gpa ?? userData.gpa;
      existing.attendance = existing.attendance ?? userData.attendance;
      existing.emergencyContact =
        existing.emergencyContact || userData.emergencyContact;
      existing.preferredMode = existing.preferredMode || userData.preferredMode;
    } else {
      existing.designation = userData.designation || existing.designation;
      existing.office = userData.office || existing.office;
      if (userData.specialization) {
        existing.specialization = userData.specialization;
      }
    }
    await existing.save();
  }

  const [demoStudent, demoTeacher, demoHod] = await Promise.all([
    User.findOne({ username: "demo-student" }),
    User.findOne({ username: "demo-teacher" }),
    User.findOne({ username: "demo-hod" }),
  ]);

  if (!demoStudent || !demoTeacher) return;

  if (
    !demoStudent.mentorId ||
    demoStudent.mentorId.toString() !== demoTeacher._id.toString() ||
    demoStudent.mentor !== demoTeacher.fullName
  ) {
    demoStudent.mentor = demoTeacher.fullName;
    demoStudent.mentorId = demoTeacher._id;
    await demoStudent.save();
  }

  const demoCounsellorNames = [demoTeacher.fullName, demoHod?.fullName].filter(
    Boolean
  );
  await Promise.all([
    Appointment.deleteMany({
      studentId: demoStudent._id,
      counsellorName: { $nin: demoCounsellorNames },
    }),
    Task.deleteMany({
      studentId: demoStudent._id,
      assignedBy: { $nin: demoCounsellorNames },
    }),
  ]);

  const [appointmentCount, taskCount, studentNotifCount, teacherNotifCount] =
    await Promise.all([
      Appointment.countDocuments({ studentId: demoStudent._id }),
      Task.countDocuments({ studentId: demoStudent._id }),
      Notification.countDocuments({ userId: demoStudent._id }),
      Notification.countDocuments({ userId: demoTeacher._id }),
    ]);

  if (appointmentCount === 0) {
    await Appointment.insertMany([
      {
        studentId: demoStudent._id,
        studentUsername: demoStudent.username,
        counsellorName: demoTeacher.fullName,
        type: "academic",
        title: "Study plan check-in",
        date: formatDate(2),
        time: "10:30 AM - 11:15 AM",
        location: "Demo Room 101",
        status: "Accepted",
        notes: "Sample demo appointment to preview upcoming mentoring sessions.",
      },
      {
        studentId: demoStudent._id,
        studentUsername: demoStudent.username,
        counsellorName: demoTeacher.fullName,
        type: "academic",
        title: "Semester orientation session",
        date: formatDate(-4),
        time: "11:00 AM - 11:45 AM",
        location: "Demo Room 101",
        status: "Completed",
        notes: "Completed initial academic goal setting in demo mode.",
      },
    ]);
  }

  if (taskCount === 0) {
    await Task.insertMany([
      {
        studentId: demoStudent._id,
        studentUsername: demoStudent.username,
        title: "Review weekly study schedule",
        assignedBy: demoTeacher.fullName,
        assignedById: demoTeacher._id,
        dueDate: formatDate(2),
        completed: false,
        priority: "High",
        category: "Academic",
        feedback: "Bring your weekly study draft to the next demo check-in.",
      },
      {
        studentId: demoStudent._id,
        studentUsername: demoStudent.username,
        title: "Complete semester self-assessment",
        assignedBy: demoTeacher.fullName,
        assignedById: demoTeacher._id,
        dueDate: formatDate(-1),
        completed: true,
        priority: "Medium",
        category: "Academic",
        feedback: "Great start on your demo learning goals.",
      },
    ]);
  }

  if (studentNotifCount === 0) {
    await Notification.create({
      userId: demoStudent._id,
      type: "appointment",
      title: "Upcoming demo session",
      body: `Your study plan check-in with ${demoTeacher.fullName} is confirmed.`,
    });
  }

  if (teacherNotifCount === 0) {
    await Notification.create({
      userId: demoTeacher._id,
      type: "system",
      title: "Demo mentee assigned",
      body: `${demoStudent.fullName} is linked to your demo mentor workspace.`,
    });
  }
}

export async function seedDatabase() {
  console.log("Checking database demo accounts...");
  for (const userData of initialUsers) {
    const lowerUsername = userData.username.toLowerCase();
    const existingUser = await User.findOne({ username: lowerUsername });
    if (existingUser) continue;

    await User.create({ ...userData, username: lowerUsername });
    console.log(
      `Created [${userData.role.toUpperCase()}] user: username='${userData.username}'`
    );
  }

  await ensureSimpleDemoWorkspace();
  console.log("Default demo accounts and simple demo workspace verified.");
}

export async function seedDemoData() {
  const demoUsers = await User.find({
    username: { $in: DEMO_USERNAMES.map((u) => u.toLowerCase()) },
  }).select("_id username");
  const demoUserIds = demoUsers.map((user) => user._id);

  await Promise.all([
    Appointment.deleteMany({
      $or: [
        { studentId: { $in: demoUserIds } },
        { studentUsername: { $in: DEMO_USERNAMES } },
      ],
    }),
    Task.deleteMany({
      $or: [
        { studentId: { $in: demoUserIds } },
        { studentUsername: { $in: DEMO_USERNAMES } },
      ],
    }),
    Notification.deleteMany({ userId: { $in: demoUserIds } }),
  ]);
  await User.deleteMany({
    username: { $in: DEMO_USERNAMES.map((u) => u.toLowerCase()) },
  });
  await User.deleteMany({ username: { $in: ["admin", "ccadmin", "CCadmin"] } });

  const users = await User.create(
    initialUsers.map((u) => ({ ...u, username: u.username.toLowerCase() }))
  );
  const byUsername = new Map(users.map((user) => [user.username, user]));
  const students = users.filter((user) => user.role === "student" && !user.isDemo);
  const teachers = users.filter((user) => user.role === "teacher" && !user.isDemo);

  const emp1 = byUsername.get("emp001");
  const emp2 = byUsername.get("emp002");
  for (const stu of students) {
    const teacher = stu.mentor === "Ms. Yukti Tiwari" ? emp2 : emp1;
    if (teacher) {
      stu.mentor = teacher.fullName;
      stu.mentorId = teacher._id;
      await stu.save();
    }
  }

  await ensureSimpleDemoWorkspace();

  const mu001 = byUsername.get("mu001");
  const mu002 = byUsername.get("mu002");
  const mu003 = byUsername.get("mu003");
  if (mu001 && mu002 && mu003 && emp1 && emp2) {
    const appointmentRows = [
      {
        student: mu001,
        teacher: emp1,
        type: "academic",
        title: "Midterm study plan check-in",
        offset: 2,
        status: "Pending",
        notes: "Review study schedule and preparation goals.",
      },
      {
        student: mu001,
        teacher: emp1,
        type: "career",
        title: "Internship planning session",
        offset: 5,
        status: "Accepted",
        notes: "Discuss internship interests and next steps.",
      },
      {
        student: mu002,
        teacher: emp1,
        type: "academic",
        title: "Programming course support",
        offset: 1,
        status: "Pending",
        notes: "Plan weekly practice and review current coursework.",
      },
      {
        student: mu002,
        teacher: emp1,
        type: "personal",
        title: "Wellbeing follow-up",
        offset: -3,
        status: "Completed",
        notes: "Follow-up completed; continue the agreed study routine.",
      },
      {
        student: mu003,
        teacher: emp2,
        type: "academic",
        title: "First semester support meeting",
        offset: 3,
        status: "Pending",
        notes: "Discuss transition to university and programming support.",
      },
    ];

    await Appointment.insertMany(
      appointmentRows.map(({ student: owner, teacher: counsellor, ...row }) => ({
        studentId: owner._id,
        studentUsername: owner.username,
        counsellorName: counsellor.fullName,
        type: row.type,
        title: row.title,
        date: formatDate(row.offset),
        time: row.offset < 0 ? "10:00 AM - 10:45 AM" : "10:30 AM - 11:15 AM",
        location: "Counselling Room 2B",
        status: row.status,
        notes: row.notes,
      }))
    );

    const taskRows = [
      {
        student: mu001,
        teacher: emp1,
        title: "Complete weekly study routine",
        offset: 2,
        priority: "High",
        completed: false,
        feedback: "Bring a draft schedule to the next meeting.",
      },
      {
        student: mu001,
        teacher: emp1,
        title: "Review internship opportunities",
        offset: 5,
        priority: "Medium",
        completed: false,
        feedback: "List three roles that interest you.",
      },
      {
        student: mu002,
        teacher: emp1,
        title: "Submit programming practice notes",
        offset: 1,
        priority: "Medium",
        completed: false,
        feedback: "Focus on the topics discussed in the last session.",
      },
      {
        student: mu002,
        teacher: emp1,
        title: "Create a weekly study plan",
        offset: -1,
        priority: "Low",
        completed: true,
        feedback: "Good progress; review this plan next week.",
      },
      {
        student: mu003,
        teacher: emp2,
        title: "Attend programming lab support",
        offset: 3,
        priority: "High",
        completed: false,
        feedback: "Please bring questions from the first lab.",
      },
    ];

    await Task.insertMany(
      taskRows.map(({ student: owner, teacher: assigner, ...row }) => ({
        studentId: owner._id,
        studentUsername: owner.username,
        title: row.title,
        assignedBy: assigner.fullName,
        assignedById: assigner._id,
        dueDate: formatDate(row.offset),
        completed: row.completed,
        priority: row.priority,
        category: "Academic",
        feedback: row.feedback,
      }))
    );
  }

  console.log(
    `Replaced demo data: ${students.length} students, ${teachers.length} teachers.`
  );
}

if (process.argv[1]?.endsWith("seedUsers.js")) {
  try {
    await connectDB();
    if (process.argv.includes("--demo-reset")) {
      await seedDemoData();
    } else {
      await seedDatabase();
    }
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
