const ParkingSpace= require('../models/ParkingSpace');
//creating space 
exports.createSpace = async (req, res) => {
    try {
      const { spaceNumber, location, pricePerDay} = req.body;
  
      const existingSpace = await ParkingSpace.findOne({ spaceNumber });
  
      if (existingSpace) {
        return res.status(400).json({ message: 'Space already exists' });
      }
  
      const space = new ParkingSpace({
        spaceNumber,
        location,
        pricePerDay
      });
  
      const savedSpace = await space.save();
  
      res.status(201).json(savedSpace);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
  //get all parking space
  exports.getAllSpaces = async(req,res)=>{
    try{
      const spaces= await ParkingSpace.find();
      res.status(200).json(spaces);
    }catch(error){
        res.status(500).json({message: error.message});
    }
  };
  //get one space
  exports.getOneSpace= async(req,res)=>{
    try{
        const space= await ParkingSpace.findById(req.param.id);
        if(!space){
            res.status(404).json({message:'Space not found'});
        }
        res.status(200).json(space);
    }catch(error){
        res.status(500).json({message: error.message});
    }
  };
  //update space
  exports.updateSpace= async(req,res)=>{
    try{
        const updatedSpace= await ParkingSpace.findByIdAndUpdate(req.params.id,{spaceNumber, location, pricePerDay},
           {new:true} 
        );
        res.status(200).json(updatedSpace);
    }catch(error){
            res.status(500).json({message: error.message});
        }
  };
  //Update space status
  exports.updateSpaceStatus = async (req, res) => {
    try {
      const { status } = req.body;
  
      const space = await ParkingSpace.findById(req.params.id);
  
      if (!space) {
        return res.status(404).json({ message: 'Space not found' });
      }
  
      space.status = status;
  
      const updatedSpace = await space.save();
  
      res.status(200).json(updatedSpace);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
  //Delete Space
  exports.deleteSpace = async (req, res) => {
    try {
      await ParkingSpace.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: 'Space deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };