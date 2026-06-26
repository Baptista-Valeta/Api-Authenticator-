import { Router } from "express";

const router = Router();

router.get("/", async (req, res) => {
    return res.json({
        name_server: "Authentication Server",
        status: "online",
        date: new Date()
    });
});

export default router;
