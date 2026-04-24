const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, unique: true, required: true },
        password: { type: String, required: true },

        avatar: String,

        role: {
            type: String,
            enum: ["ADMIN", "USER"],
            default: "USER",
        },
        interests: [String],
        age: Number,
        gender: String,
        location: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model("Users", userSchema);