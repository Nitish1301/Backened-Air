const express = require('express');
const router = express.Router({mergeParams:true});
const User = require('../models/user');
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware");


router.get("/signup",(req,res)=>{
      res.render("../views/users/signup.ejs",{hideNavbar:true,hideFooter:true});
});

router.post("/signup",async(req,res)=>{
 let {username,email,password}= req.body;
    const user = new User({username,email});
      const registeredUser = await User.register(user,password);
            
   req.login(registeredUser,err=>{
      if(err){
            return next(err);
      }
      req.flash("success","Welcome to Airbnb");
       res.redirect("/listings");
});
     

});



router.get("/login",(req,res)=>{
      res.render("../views/users/login.ejs",{hideNavbar:true,hideFooter:true});
});

router.post("/login",saveRedirectUrl,passport.authenticate("local", {
    failureRedirect: "/users/login",
    failureFlash: true
}), (req, res) => {
    req.flash("success", `Welcome back, ${req.user.username}!`);
    res.redirect(res.locals.redirectUrl || "/listings");
});

router.get("/logout",(req,res)=>{
      req.logout((err)=>{
            if(err){
                  return next(err);
            }
            req.flash("success","Logged Out Successfully");
            res.redirect("/listings");
      })
});



module.exports = router;