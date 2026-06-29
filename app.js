const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const listingRouter =require ("./routes/listing.js");
const reviewRouter =require ("./routes/review.js");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const flash =require("connect-flash");
const User = require("./models/user.js");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const userRouter = require("./routes/user.js");


const sessionOptions = {
      secret:"mysecretcode",
      resave:false,
      saveUninitialized:true,
      cookie:{
        expires:Date.now()+1000*60*60*24*7,
        maxAge:1000*60*60*24*7,
        httpOnly:true
      }
};


app.set('view engine', 'ejs');
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.set('views', path.join(__dirname, 'views'));
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());
app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

const Mongo_Url="mongodb://127.0.0.1:27017/airbnb2";

main().then(()=>{
      console.log("Connected to MongoDB");
}
).catch((err)=>{
      console.log(err);
}
);

async function main(){
    await mongoose.connect(Mongo_Url);
}

app.use((req,res,next)=>{
      res.locals.success= req.flash("success");
      res.locals.error= req.flash("error");
      res.locals.currentUser= req.user;
      next();
})



app.get("/",(req,res)=>{
      res.send("Welcome to Airbnb"); 
      
});

//listing route
app.use("/listings",listingRouter);

//review route
app.use("/listings/:id/reviews",reviewRouter );

//user route
app.use("/users",userRouter);

app.all("/*splat", (req, res, next) => {
    next(new Error("Page Not Found"));
});

app.use((err, req, res, next) => {
    res.status(err.status || 404).send(err.message);
});


app.listen(6080, () => {
      console.log('Server is running on port 6080');
});