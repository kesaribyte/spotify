
const jwt = require("jsonwebtoken");
const usermodel = require("../model/user.model");

async function authMiddleware(req, res, next) {
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await usermodel.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                message: "User account not found"
            });
        }

        req.user = {
            id: user._id.toString(),
            username: user.username,
            email: user.email,
            role: user.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

function checkRole(role) {
    return async function (req, res, next) {
        await authMiddleware(req, res, () => {
            if (req.user.role !== role) {
                return res.status(403).json({
                    message: "You don't have access"
                });
            }

            next();
        });
    };
}

const authArtist = checkRole("artist");
const authUser = checkRole("user");
const authAdmin = checkRole("admin");

module.exports = {
    authMiddleware,
    authArtist,
    authUser,
    authAdmin
};
