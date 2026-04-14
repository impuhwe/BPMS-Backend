const mongoose= require('mongoose');

const busSchema= new mongoose.Schema({
    plateNumber:{
        type:String,
        required:true,
        unique:true
    },
    busType:{
        type:String,
        required:true
    },
    owner:{
        type:mongoose.Schema.Types.ObjectID,
        required:true,
        ref:'Owner'
    }
},
{
    timestamps:true,
    strictPopulate: false

});
module.exports= mongoose.model('Bus',busSchema);