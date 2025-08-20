const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const User = require('./user'); // ✅ Fixed

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/userDB")
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ Error connecting to MongoDB:', err));


// CREATE User
app.post('/api/users', async (req, res) => {
  try {
    const user = new User(req.body);   // expects { name, age }
    await user.save();
    res.status(201).json({ message: "User created successfully", data: user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ all Users
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ message: "Users fetched successfully", data: users });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ one User by ID
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User fetched successfully", data: user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE User
app.put('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User updated successfully", data: user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE User
app.delete('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("🚀 Server running at http://localhost:5000"));
