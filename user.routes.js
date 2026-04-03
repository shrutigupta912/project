const express = require("express");
const router = express.Router();
const userschema = require("../models/user.schema");

const passport =require("passport");
const localstrategy = require("passport-local");
passport.use(new localstrategy());

router.get("/signup", async(req,res)=>{
    res.render("signupuser",{title:"Expense Tracker | signup"});
});

router.post("/signup",async (req,res)=>{
    try{
        const { username,email,password} = req.body;
        await userschema.register({ username, email}, password);
        res.redirect("/user/signin");
    } catch (error) {
        next(error);

    }
});
router.get("/signin",async(req,res)=>{
    res.render("signinuser",{title:"Expense Tracker | signin"});
});
module.exports = router;