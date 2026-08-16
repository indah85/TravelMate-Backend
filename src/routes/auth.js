import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();


// =========================
// REGISTER
// =========================

router.post("/register", async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      preferences = [],
    } = req.body;

    // Validasi
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Nama, email, dan password wajib diisi",
      });
    }

    // Cek email
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "Email sudah terdaftar",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Buat user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      preferences,
    });

    // Generate JWT
const token = jwt.sign(
  {
    id: user._id,
    role: user.role,
  },
  process.env.JWT_SECRET,
  {
    expiresIn: "7d",
  }
);


// Response
res.status(201).json({
  message: "Registrasi berhasil",

  token,

  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    preferences: user.preferences,
  },
});

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Terjadi kesalahan server",
    });
  }
});


// =========================
// LOGIN
// =========================

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validasi
    if (!email || !password) {
      return res.status(400).json({
        message: "Email dan password wajib diisi",
      });
    }

    // Cari user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Email atau password salah",
      });
    }

    // Cek password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Email atau password salah",
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.json({
      message: "Login berhasil",

      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        preferences: user.preferences,
      },
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Terjadi kesalahan server",
    });
  }
});


export default router;