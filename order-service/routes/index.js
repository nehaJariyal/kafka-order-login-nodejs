var express = require('express');
const orderController=require("../controllers/orderProducer")
const authMiddlware=require('../middleware/auth')



var router = express.Router();


router.post('/createOrder',authMiddlware,orderController.createOrder)


module.exports = router;
