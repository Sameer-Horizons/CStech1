import usermodel from "../Models/Usermodel.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

//Register
export const register = async (req, res) => {

    const { name, email, mobileno, password } = req.body;
    if (!name, !email, !mobileno, !password) {
        return res.json({ success: false, message: 'missing details' })
    }
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const existinguser = await usermodel.findOne({ email });
        if (existinguser) {
            return res.json("user already exist")
        }
        const user = new usermodel({ name, email, mobileno, password: hashedPassword })
        await user.save();

        //JWT token
        const token = jwt.sign({ id: user._id }, process.env.JWT_S, { expiresIn: '7d' });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'prodution' ?
                'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        return res.json({ success: true });

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
};

//login

export const login = async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.json({ success: false, message: 'details required' })
    }
    try {
        const user = await usermodel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: 'invalid email' })
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: 'incorrect password' })
        }
        //JWT token
        const token = jwt.sign({ id: user._id }, process.env.JWT_S, { expiresIn: '7d' });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'prodution' ?
                'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        return res.json({ success: true });
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
};

//Logout 
export const Logout = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'prodution' ?
                'none' : 'strict',
        })
        return res.json({ success: true, message: " logged out " })
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
};