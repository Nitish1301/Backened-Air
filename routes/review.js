const express = require('express');
const router = express.Router({mergeParams:true});
const review =require("../models/review")
const wrapAsync = require('../utils/wrapAsync');
const { reviewSchema } = require('../schema');
const ExpressError = require("../utils/ExpressError");
const Listing = require('../models/listing');


//Middleware
const validatereview = (req,res,next)=>{
      const {error} = reviewSchema.validate(req.body);
      if(error){
            throw new ExpressError(error.details.map(el=>el.message).join(","));
      }
      else{
            next();
      }
}

router.post("/",validatereview,wrapAsync(async(req,res)=>{
      const {id} =req.params;
       const {content ,rating} = req.body;
       let newreview = new review({
            content:content,
            rating:rating
       });
       await newreview.save();

       const listing = await Listing.findById(id);
       listing.reviews.push(newreview._id);

       await listing.save();
       req.flash("success","New Review Created");
       res.redirect(`/listings/${id}`);
       

}));

router.delete("/:review_id", async (req, res) => {
      let{id,review_id}=req.params;
      
      await Listing.findByIdAndUpdate(id,{
            $pull:{reviews: review_id}
      });
      
      await review.findByIdAndDelete(review_id);
      req.flash("success","Review Deleted");
       res.redirect(`/listings/${id}`);

});

module.exports = router;