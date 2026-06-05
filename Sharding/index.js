import express from "express";
import dotenv from "dotenv";
import "./Src/config/Shard.js";
import userRoutes from "./Src/routes/user.routes.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/users", userRoutes);

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});