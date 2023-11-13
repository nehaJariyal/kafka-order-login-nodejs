var express = require('express');

const paymentController=require("../controller/paymentProducer")
var router = express.Router();
 
router.post('/payment',paymentController.createPayment)
module.exports = router;
