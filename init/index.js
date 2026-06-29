const mongoose = require('mongoose');
const Listing = require('../models/listing');
const data = require('./data');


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

const initDB = async()=>{
      await Listing.deleteMany({});
      await Listing.insertMany(data);
      
      console.log("Database Initialized");

}
initDB();