const mongoose= require('mongoose');

const parkingRecordSchema = new mongoose.Schema({

    plateNumber:{
        type:mongoose.Schema.Types.ObjectID,
        ref:'Bus',
        required:true
    },
    spaceNumber:{
        type:mongoose.Schema.Types.ObjectID,
        ref:'ParkingSpace',
        required:true
    },
    parkingDate:{
        type:Date,
        required:true
    },
    durationDays:{
        type:Number,
        required:true
    },
    totalAmount:{
        type:Number,
        required:true
    },
    paymentStatus:{
        type:String,
        enum:['Pending','Paid'],
        default:'Pending'
    }
},
{
    timestamp: true
});
module.exports= mongoose.model('ParkingRecord',parkingRecordSchema)