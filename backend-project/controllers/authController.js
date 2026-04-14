const User= require('../models/User');
const jwt= require('jsonwebtoken');

exports.register= async (req,res)=>{
    try{
        const{username, password}= req.body;
        const existingUser = await User.findOne({ username });
        if(existingUser){
            return res.status(400).json({message:'User already exists'});
        }
        const user= new User({username,password});
        const savedUser= await user.save();
        res.status(201).json(savedUser);
    }catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.login= async (req,res)=>{
    try{
        const { username,password }= req.body;
        const user= await User.findOne({username});
        if(!user){
            return res.status(404).json({message:'User not found'});
        }
        const token= jwt.sign({id:user._id,username: user.username }, process.env.JWT_SECRET,{expiresIn:'1d'});
        res.status(200).json({
            message:'Login successful',
            token,
            user:{
                id: user._id,
                username: user.username
            }
        });
    }catch(error){
        res.status(500).json({ message: error.message });
    }
};