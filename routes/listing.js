const express = require('express');
const router = express.Router({mergeParams:true});
const Listing = require('../models/listing');
const wrapAsync = require('../utils/wrapAsync');
const { listingSchema } = require('../schema');
const ExpressError = require("../utils/ExpressError");
const { isLoggedIn } = require("../middleware");


//Middleware
const validatelisting = (req,res,next)=>{
      const {error} = listingSchema.validate(req.body);
      if(error){
            throw new ExpressError(error.details.map(el=>el.message).join(","));
      }
      else{
            next();
      }
}

router.get("/",async(req,res)=>{
   const allListings = await Listing.find({});
      res.render("index.ejs",{allListings,hideNavbar:false,hideFooter:false});
});
 
router.get("/new",isLoggedIn,(req,res)=>{
   
    res.render("new.ejs",{hideNavbar:false,hideFooter:false});

     
});

router.get("/:id/edit",wrapAsync(async(req,res,next)=>{
      const {id} = req.params;
      const listing = await Listing.findById(id);
      res.render("edit.ejs",{listing,hideNavbar:false,hideFooter:false});
}));


router.get("/:id",wrapAsync(async(req,res,next)=>{
      const {id} = req.params;
         const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            options: {
                sort: { createdAt: -1 }
            }
        });

      res.render("show.ejs",{listing,hideNavbar:false,hideFooter:false});

}));


router.post(
    "/",
    isLoggedIn,
    validatelisting,
    wrapAsync(async (req, res) => {

        const newlisting = new Listing(req.body);
        console.log(req.user);

     newlisting.owner = req.user._id;

        await newlisting.save();
           

        req.flash("success", "New Listing Created");

        res.redirect("/listings");
    })
);



router.put("/:id",isLoggedIn,validatelisting,wrapAsync(async(req,res,next)=>{
  const {id} = req.params;
  await Listing.findByIdAndUpdate(id,req.body);
  console.log(req.body);
      res.redirect(`/listings/${id}`);
}));

router.delete("/:id",isLoggedIn,wrapAsync(async(req,res,next)=>{
  const {id} = req.params;
      await Listing.findByIdAndDelete(id);
      req.flash("success"," Listing Deleted");
      res.redirect("/listings");
}));

  
module.exports =router;