import { Router } from "express";
import { allProfile, deleteProfile, getProfile, login, putProfile, register } from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);

router.route("/profile")
    .all(authMiddleware)
    .get(getProfile)
    .put(putProfile)
    .delete(deleteProfile);
    
router.get("/admin", authMiddleware, allProfile);

export default router;