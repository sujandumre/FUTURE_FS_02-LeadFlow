const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// admin registration
const registerAdmin = async (req, res) => {
  try {
    const {name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json(
        {message: "Please provide all required fields"}
      )
    }

    if (password.length <8) {
      return res.status(400).json({
        message: "Password must be at Least 8 characters"
      })
    }

    const existingAdmin = await Admin.findOne({email})

    if (existingAdmin) {
      return res.status(409).json({
        message: "Admin with this email already exists"
      })
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      name,
      email,
      password: hashedPassword,
    });
    res.status(201).json({
      message: "Admin registered successfully",
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });
  }
  catch (error) {
    res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};


// admin login

const loginAdmin = async (req, res) => {
  try {
    const {email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide an email and password",
      });
    
    }
     const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }
    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });
  }
  catch (error) {
    res.status(500).json({
      message: "Login failed",
      error:error.message,
    });
  }
};

module.exports = {
  registerAdmin,
  loginAdmin,
};