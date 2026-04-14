const Payment= require('../models/Payment');
const ParkingRecord= require('../models/ParkingRecord');

exports.createPayment= async (req,res)=>{
    try{
        const{ parkingID, receivedBy}= req.body;
        //find Parking Record
        const record= await ParkingRecord.findById(parkingID);
        //check if record exists
        if(!record){
            return res.status(404).json({message:'Record not found'});
        }
        //check if already paid
        if (record.paymentStatus === 'Paid') {
            return res.status(400).json({ message: 'Payment already made' });
          }
        // Create payment
    const payment = new Payment({
        parkingID,
        amount: record.totalAmount,
        paymentDate: new Date(),
        receivedBy
      });
      //Save payment
      const savedPayment= await payment.save();
      // Update parking record status
      record.paymentStatus= 'Paid';
      await record.save();
      //send response
      res.status(201).json(savedPayment);
    }catch (error) {
        res.status(500).json({ message: error.message });
      }
};
exports.getPayments= async (req,res)=>{
    try{
        const payments= await Payment.find();
        res.status(201).json(payments);
    }catch(error){
        res.status(404).json({message:error.message});
    }
};
//get one payment
exports.getPaymentById= async(req,res)=>{
    try{
        const payment= await Payment.findById(req.params.id);
        if(!payment){
            return res.status(404).json({message:'Payment not found'});
        }
        res.status(200).json(payment);
    }catch (error) {
        res.status(500).json({ message: error.message });
      }
};
//Daily Report Logic
exports.getDailyIncome = async (req, res) => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
  
      const income = await Payment.aggregate([
        {
          $match: {
            paymentDate: { $gte: today }
          }
        },
        {
          $group: {
            _id: null,
            totalIncome: { $sum: "$amount" }
          }
        }
      ]);
  
      res.status(200).json(income[0] || { totalIncome: 0 });
  
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };