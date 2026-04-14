const mongoose= require('mongoose');
const bcrypt= require('bcryptjs');

const userSchema= new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
});

//Hash password 
userSchema.pre('save', async function(){
    if(!this.isModified('password')) return;
    this.password= await bcrypt.hash(this.password,10);
});
userSchema.method.comparePassword= async function(candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password);
};

module.exports= mongoose.model('User',userSchema);