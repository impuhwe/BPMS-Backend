const Bus= require('../models/Bus');
const Owner= require('../models/Owner');

//Creates a bus
exports.createBus = async(req,res)=>{
    try{
        const { plateNumber, busType , owner}= req.body;
        const existingOwner= await Owner.findById(owner);
        if(!existingOwner){
            return res.status(404).json({message: 'Owner not found'});
        }
        const bus= new Bus({ plateNumber, busType, owner});
        const savedBus= await bus.save();
        res.status(201).json(savedBus);
    }catch(error){
            res.status(500).json({message: error.message});
        }
};
//get all buses
exports.getAllBuses= async(req,res)=>{
    try{
        const buses= await Bus.find().populate('owner');
        res.status(200).json(buses);
    }catch(error){
        res.status(500).json({message:error.message});
    }
};
//get one bus 
exports.getOneBus= async(req,res)=>{
    try{
        const bus= await Bus.findById(req.params.id).populate('Owner');
        if(!bus){
            return res.status(404).json({message:"Bus not found"});
        }
        res.status(200).json(bus);
    }catch(error){
        res.status(500).json({message: error.message});
    }
};
//update bus
exports.updateBus= async(req,res)=>{
    try{
        const {plateNumber, busType, owner}= req.body;
        const updatedBus= await Bus.findByIdAndUpdate(req.params.id,{ plateNumber,busType, owner},{new:true});
        res.status(200).json(updatedBus);
    }catch(error){
        res.status(500).json({message: error.message});
    }
};
//delete bus
exports.deleteBus= async (req,res)=>{
    try{
       const deletedBus = await Bus.findByIdAndDelete(req.params.id);
       if (!deletedBus) {
           return res.status(404).json({ message: 'Bus not found' });
       }
        res.status(200).json({message:'Bus deleted successfully'});
    }catch(error){
        res.status(500).json({message: error.message});
    }
};