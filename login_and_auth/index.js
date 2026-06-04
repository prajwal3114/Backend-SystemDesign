import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import userRoutes from "./Src/routes/user.routes.js";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running"
    });
});

const PORT = process.env.PORT || 3000;

mongoose.connection.on("connected", () => {
    console.log("✅ MongoDB Connected");
});

mongoose.connection.on("error", (err) => {
    console.log("❌ MongoDB Error:", err.message);
});

mongoose.connection.on("disconnected", () => {
    console.log("⚠️ MongoDB Disconnected");
});

const connectDB = async () => {
    try {
        console.log("Loading Environment Variables...");
        console.log("MONGO_URI:", process.env.MONGO_URI);

        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ Database Connected Successfully");
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });

    } catch (err) {
        console.error("❌ Database Connection Error:");
        console.error(err);
        process.exit(1);
    }
};

connectDB();

app.use("/api/users", userRoutes);