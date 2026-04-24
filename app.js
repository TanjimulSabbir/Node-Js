require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./config/database");
const Users = require("./models/users");
app.use(express.json());

connectDB().then(() => {
    console.log("✅ Connected to MongoDB successfully");
    app.listen(7777, () => {
        console.log("🚀 Server running on port 7777");
    });
}).catch((error) => {
    console.error("❌ Failed to connect to MongoDB:", error);
});


app.get("/", (req, res) => {
    res.send("Server and MongoDB are working");
});
app.post("/signup", async (req, res) => {
    const userData = {
        name: "Tanjimul Islam Sabbir",
        email: "tanjimulsabbir.dev@gmail.com",
        password: "password123",
        avatar: "https://example.com/avatar.jpg",
        age: 25,
        gender: "Male",
        location: "Dhaka, Bangladesh",
        interests: ["Reading", "Traveling", "Photography"]
    };
    const users = new Users(userData);
    const result = await users.save();
    console.log("User saved:", result);
    res.send("User signed up successfully");
});

app.get("/users", async (req, res) => {
    try {
        const users = await Users.find();
        res.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "Failed to fetch users" });
    }
});
app.get("/users/email", async (req, res) => {
    const { email } = req.query;
    console.log("Fetching users with email:", email);
    try {
        const users = await Users.findOne({ email: email });
        if (!users) {
            return res.status(200).json({data:[], message: "User not found" });
        } else {
            res.json(users)
        };
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "Failed to fetch users" });
    }
});
app.get("/hi", (req, res) => {
    res.send("This is Dev Tinder Server");
});
