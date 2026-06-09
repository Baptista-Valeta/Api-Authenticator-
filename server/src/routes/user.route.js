import { Router } from "express";
import { allProfile, deleteProfile, getProfile, login, putProfile, register } from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);

router.route("/profile")
    .get(authMiddleware, getProfile)
    .put(authMiddleware, putProfile)
    .delete(authMiddleware, deleteProfile);
    
router.get("/admin",allProfile);

export default router;