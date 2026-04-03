const mongoose = require("mongoose");
const plm = require("passport-local-mongoose");

const userschema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,
        required: [true, "username is required"],
        minLength: [3, "usernamemust be atleast 3 characters long"],
        maxLength: [15, "username must not exceed more than 15 chacters"],
        trim: true,
    },
    password: String,
    email: {
        type:String,
            required: [true, "Email is Required"],
            lowercase: true,
            trim: true,
            match: [/^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/, "Invalid Email Format"],
        },
        avatar:{
            type:String,
            default:
                "https://plus.unsplash.com/premium_photo-1692948505024-20a1288d0b65?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        },

    
    });

    userschema.plugin(plm);
    const userSchema = mongoose.model("user,userSchema");
    module.exports = userschema;
