const Owner= require('../models/Owner');

//create owner
exports.createOwner= async(req,res)=>{
    try{
     const { name, phone } = req.body;
     const trimmedPhone = phone.trim();
     const existingOwner = await Owner.findOne({ phone: trimmedPhone });
     if (existingOwner) {
         return res.status(400).json({ message: 'Owner with this phone number already exists' });
     }
     const owner= new Owner({name: name.trim(), phone: trimmedPhone});
     const savedOwner= await owner.save();
     res.status(201).json(savedOwner);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

//get all owners
exports.getAllOwners= async(req,res)=>{
    try{
        const owners= await Owner.find();
        res.json(owners);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};
//get one owner
exports.getOwnerById = async(req,res)=>{
    try{
        const owner= await Owner.findById(req.params.id);
        if(!owner){
            return res.status(404).json({message:'Owner not found'});
        }
        res.status(200).json(owner);
    }catch (error){
        res.status(500).json({message: error.message});
    }
};
//update owner
exports.updateOwner = async (req,res)=>{
    try{
        const {name, phone}= req.body;
        const updatedOwner= await Owner.findByIdAndUpdate(req.params.id,{ name,phone},{new:true});
        res.status(200).json(updatedOwner)
    }catch(error){
        res.status(500).json({ message: error.message});
    }
};
//delete owner
exports.deleteOwner = async (req,res)=>{
    try{
        await Owner.findByIdAndDelete(req.params.id);
        res.status(200).json({message:'Owner deleted'});
    }catch(error){
        res.status(500).json({message: error.message});
    }
};