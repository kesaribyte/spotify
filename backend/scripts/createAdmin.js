
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const usermodel = require("../src/model/user.model");
const connectDB = require("../src/db/db");

async function createAdmin() {
    try {
        const { ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_USERNAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Add ADMIN_USERNAME, ADMIN_EMAIL and ADMIN_PASSWORD to .env");
        }

        await connectDB();

        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

        let admin = await usermodel.findOne({ email: ADMIN_EMAIL });

        if (admin) {
            admin.username = ADMIN_USERNAME;
            admin.password = hashedPassword;
            admin.role = "admin";
            await admin.save();

            console.log("Existing account promoted to admin.");
        } else {
            await usermodel.create({
                username: ADMIN_USERNAME,
                email: ADMIN_EMAIL,
                password: hashedPassword,
                role: "admin"
            });

            console.log("Admin account created successfully.");
        }
    } catch (error) {
        console.error("Admin creation failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();
