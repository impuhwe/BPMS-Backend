const ParkingRecord = require('../models/ParkingRecord');
const Bus= require('../models/Bus');
const ParkingSpace= require('../models/ParkingSpace');

exports.createParkingRecord = async(req,res)=>{
    try{
        const{ plateNumber, spaceNumber, durationDays }= req.body;
        const bus= await Bus.findOne({plateNumber });
        if(!bus) {
            return res.status(404).json({ message:'Bus not found'});
        }
        const space= await ParkingSpace.findOne({ spaceNumber });
        if(!space){
            return res.status(404).json({message:'Parking Space not found'});
        }
        if(space.status ==='Occupied'){
            return res.status (400).json({message:'Space is already occupied'});
        }
        const totalAmount= durationDays* space.pricePerDay;
        const record= new ParkingRecord({
            plateNumber: bus._id,
            spaceNumber: space._id,
            parkingDate: new Date(),
            durationDays,
            totalAmount,
            paymentStatus: 'Pending'
        });
        const savedRecord= await record.save();
        space.status= 'Occupied';
        await space.save();
        res.status(201).json(savedRecord);
    }catch (error) {
        res.status(500).json({ message: error.message });
      }
};
//get all records
exports.getParkingRecords= async (req,res) =>{
    try{
    const records= await ParkingRecord.find();
    res.status(200).json(records);
}catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//delete record and free space
exports.deleteParkingRecord= async (req,res)=>{
    try{
    const record = await ParkingRecord.findById(req.params.id);
    if(!record){
        res.status(404).json({message:'Record not found'});
    }
    const space= await ParkingSpace.findOne({spacenumber: record.spacenumber});
    if(space){
        space.status ='Available';
        await space.save();
    }
    await ParkingRecord.findByIdAndDelete(req.params.id);
    res.status(200).json({message:'Record deleted and space freed'});
    }catch (error) {
        res.status(500).json({ message: error.message });
      }
}