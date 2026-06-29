const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const review = require("./review.js");
const User = require("./user.js");

const listingSchema = new Schema({
      title: {
            type: String,
            required: true
      },
      description: String,
      price: Number,
      location: String,
      country: String,
      image: {
            type: String,
            default: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?ixlib=rb-4.0.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            set :(v)=> v==="" ? "https://images.unsplash.com/photo-1501555088652-021faa106b9b?ixlib=rb-4.0.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" : v
      },
      reviews:[
            {
                  type:Schema.Types.ObjectId,
                  ref:"review",
            }
      ],
      owner:{
            type:Schema.Types.ObjectId,
            ref:"User",
      }
});

listingSchema.post("findOneAndDelete", async(listing)=>{
    if(listing){
        await review.deleteMany({
            _id: {
                $in: listing.reviews
            }
        });
    }
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;