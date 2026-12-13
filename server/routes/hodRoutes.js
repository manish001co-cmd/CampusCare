import { Router } from "express";
import {
  assignMentorToStudents,
  assignStudentMentor,
  getHodDashboard,
  updateHodProfile,
} from "../controllers/hodController.js";
import { authorizeRoles, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);
router.use(authorizeRoles("hod"));

router.get("/dashboard", getHodDashboard);
router.put("/profile", updateHodProfile);
router.patch("/students/mentor", assignMentorToStudents);
router.patch("/students/:studentId/mentor", assignStudentMentor);

export default router;
