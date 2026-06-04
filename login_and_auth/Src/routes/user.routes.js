import express from 'express';
import { register, login } from '../controllers/user.controller.js';
import auth from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.get("/profile", auth, (req, res) => {
    res.status(200).json({
        message: "Profile fetched successfully",
        user: req.user
    });
});

export default router;