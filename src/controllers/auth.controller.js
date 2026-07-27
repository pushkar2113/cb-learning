const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function registerUser(req, res) {
  try {
    console.log("Register request body:", req.body);
    const { username, email, password, role = "user" } = req.body;

    // Validate required fields before continuing.
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Missing required fields: userName, email, and password are required.",
        received: { username, email, password }
      });
    }

    const existingUser = await userModel.findOne({ $or: [{ email }, { username }] }).lean();

    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);
    const newUser = await userModel.create({
      username,
      email,
      password: hash,
      role
    });

    const token = jwt.sign({ userId: newUser._id, role: newUser.role }, process.env.JWT_SECRET);
    res.cookie("token", token);

    return res.status(201).json({
      msg: "User registered successfully", token, user: {
        username, email, role,
        newUser
      }
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({ message: "Something went wrong", error: error.message });
  }
}


async function loginUser(req,res) {
  const { username, email, password } = req.body;
  console.log(req.body);

  const user = await userModel.findOne({ $or: [{ username }, { email }] });
  console.log(user);

  if (!user) {
    return res.status(401).json({ message: email? "Email not found":"UserName not found" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid  Password" });
  }
  const userData = user.toObject(); 
  delete userData.password;
  console.log(userData, '----user--2');

  const token = await jwt.sign({ id: userData.id, role: userData.role }, process.env.JWT_SECRET);

  res.cookie("token", token);

  return res.status(200).json({ message: "Loggedin sucessfully", data: userData });

}

module.exports = { registerUser, loginUser };