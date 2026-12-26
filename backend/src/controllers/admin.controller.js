
const mongoose = require("mongoose");
const usermodel = require("../model/user.model");

async function getAllUsers(req, res) {
    try {
        const users = await usermodel
            .find()
            .select("username email role createdAt")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Users fetched successfully",
            users
        });

    } catch (error) {
        console.error("ADMIN GET USERS ERROR:", error);

        return res.status(500).json({
            message: "Unable to fetch users"
        });
    }
}

async function updateUserRole(req, res) {
    try {
        const { userId } = req.params;
        const { role } = req.body;

        if (!mongoose.isValidObjectId(userId)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        if (!["user", "artist"].includes(role)) {
            return res.status(400).json({
                message: "Only user and artist roles can be assigned"
            });
        }

        if (userId === req.user.id) {
            return res.status(403).json({
                message: "You cannot change your own admin role"
            });
        }

        const user = await usermodel.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (user.role === "admin") {
            return res.status(403).json({
                message: "Admin accounts cannot be changed here"
            });
        }

        user.role = role;
        await user.save();

        return res.status(200).json({
            message: role === "artist"
                ? "Artist access granted successfully"
                : "Artist access removed successfully",

            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("ADMIN UPDATE ROLE ERROR:", error);

        return res.status(500).json({
            message: "Unable to update user role"
        });
    }
}

module.exports = {
    getAllUsers,
    updateUserRole
};
