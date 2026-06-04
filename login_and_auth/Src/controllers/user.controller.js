import User from '../modules/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({
                message: "user already registered"
            });
        }

        const hashpassword = await bcrypt.hash(password, 12);

        const usersave = await User.create({
            name,
            email,
            password: hashpassword
        });

        return res.status(201).json(usersave);

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "internal server error"
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "invalid credentials"
            });
        }

        const ismatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!ismatch) {
            return res.status(401).json({
                message: "invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        return res.status(200).json({
            message: "login successful",
            token
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "internal server error"
        });
    }
};

