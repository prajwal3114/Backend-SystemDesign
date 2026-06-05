import userSchema from "../models/user.model.js";
import { getShard, db1, db2, db3 } from "../config/Shard.js";

export const createUser = async (req, res) => {
    try {

        const {
            userID,
            user,
            email,
            password
        } = req.body;

        const conn = getShard(userID);

        const User =
            conn.models.User ||
            conn.model("User", userSchema);

        const userData = await User.create({
            userID,
            user,
            email,
            password
        });

        res.status(201).json(userData);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

export const getUser = async (req, res) => {
    try {

        const userID = Number(req.params.id);

        const conn = getShard(userID);

        const User =
            conn.models.User ||
            conn.model("User", userSchema);

        const userData = await User.findOne({
            userID
        });

        if (!userData) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(userData);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

export const getAllUsers = async (req, res) => {
    try {

        const User1 =
            db1.models.User ||
            db1.model("User", userSchema);

        const User2 =
            db2.models.User ||
            db2.model("User", userSchema);

        const User3 =
            db3.models.User ||
            db3.model("User", userSchema);

        const a = await User1.find();
        const b = await User2.find();
        const c = await User3.find();

        res.json([...a, ...b, ...c]);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};