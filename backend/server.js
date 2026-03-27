const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/demoDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const UserSchema = new mongoose.Schema({
  username: String,
  password: String
});

const User = mongoose.model("User", UserSchema);

// Register API
app.post("/register", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json("User Registered");
});

// Login API
app.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);

  if (user) {
    res.json("Login Success");
  } else {
    res.json("Invalid Credentials");
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));