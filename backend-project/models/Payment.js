const mongoose= require('mongoose');

const paymentSchema= new mongoose.Schema({
parkingID:{
    type:mongoose.Schema.Types.ObjectID,
    ref:'ParkingRecord',
    required:true
},
paymentDate:{
     type:Date,
     default:Date.now,
     required:true
},
amount:{
     type:Number,
     required:true
},
receivedBy:{
    type:String,
    required:true,
    trim:true
}
},
{
    timestamps:true
});
module.exports= mongoose.model('Payment',paymentSchema);