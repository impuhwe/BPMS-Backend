const express= require('express');
const router= express.Router();
const authMiddleware= require('../middleware/authMiddleware');
const authController= require('../controllers/authController');
const ownerController= require('../controllers/ownerController');
const parkingRecordController= require('../controllers/parkingRecordController');
const parkingSpaceController= require('../controllers/parkingSpaceController');
const paymentController= require('../controllers/paymentController');
const busController= require('../controllers/busController');

//Auth routes
router.post('/login',authController.login);
router.post('/register',authController.register);

//owner routes
router.post('/owners',authMiddleware, ownerController.createOwner);
router.get('/owners',authMiddleware, ownerController.getAllOwners);
router.get('/owners/:id',authMiddleware, ownerController.getOwnerById);
router.put('/owners/:id',authMiddleware, ownerController.updateOwner);
router.delete('/owners/:id',authMiddleware, ownerController.deleteOwner);

//bus routes
router.post('/buses',authMiddleware, busController.createBus);
router.get('/buses',authMiddleware, busController.getAllBuses);
router.get('/buses/:id',authMiddleware, busController.getOneBus);
router.put('/buses/:id',authMiddleware, busController.updateBus);
router.delete('/buses/:id',authMiddleware, busController.deleteBus);

//parking space routes
router.post('/parking-spaces',authMiddleware, parkingSpaceController.createSpace);
router.get('/parking-spaces',authMiddleware, parkingSpaceController.getAllSpaces);
router.get('/parking-spaces/:id',authMiddleware, parkingSpaceController.getOneSpace);
router.put('/parking-spaces/:id',authMiddleware, parkingSpaceController.updateSpace);
router.delete('/parking-spaces/:id',authMiddleware, parkingSpaceController.deleteSpace);

//parking record controller
router.post('/parking-records',authMiddleware, parkingRecordController.createParkingRecord);
router.get('/parking-records',authMiddleware, parkingRecordController.getParkingRecords);
router.delete('/parking-records/:id',authMiddleware, parkingRecordController.deleteParkingRecord);

//payment routes

router.post('/payments',authMiddleware, paymentController.createPayment);
router.get('/payments',authMiddleware, paymentController.getPayments);
router.get('/payments/:id',authMiddleware, paymentController.getPaymentById);

module.exports= router;