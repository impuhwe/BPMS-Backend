const mongoose= require('mongoose');

const parkingSpaceSchema = new mongoose.Schema({
    spaceNumber:{
        type:Number,
        required:true
    },
    location:{
        type:String,
        required:true,
        trim:true
    },
    pricePerDay:{
         type:Number,
         required:true
    },
   status:{
         type: String,
         enum:['Available','Occupied'],
         default:'Available'
   }
},{
    timestamps:true 
});
module.exports= mongoose.model('ParkingSpace',parkingSpaceSchema);