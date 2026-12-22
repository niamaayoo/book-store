
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["ADMIN", "USER"],
        default: "USER"
    }
});

const User = mongoose.model("User", userSchema);

export default User;