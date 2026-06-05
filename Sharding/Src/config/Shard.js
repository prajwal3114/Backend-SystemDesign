import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const db1 = mongoose.createConnection(process.env.DB1);

export const db2 = mongoose.createConnection(process.env.DB2);

export const db3 = mongoose.createConnection(process.env.DB3);

db1.on("connected", () => {
    console.log("DB1 Connected");
});

db2.on("connected", () => {
    console.log("DB2 Connected");
});

db3.on("connected", () => {
    console.log("DB3 Connected");
});

db1.on("error", (err) => {
    console.log("DB1 Error:", err.message);
});

db2.on("error", (err) => {
    console.log("DB2 Error:", err.message);
});

db3.on("error", (err) => {
    console.log("DB3 Error:", err.message);
});

export const getShard = (userID) => {
    const shard = userID % 3;

    if (shard === 0) return db1;
    if (shard === 1) return db2;

    return db3;
};