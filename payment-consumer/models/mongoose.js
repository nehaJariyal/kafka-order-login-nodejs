const logger=require('./logger')
const mongoose=require('mongoose')
require('dotenv').config()
mongoose.connect(process.env.MONGO_URL)
.then(() => logger.info(" user Connected to MongoDB"))
.catch((error) => logger.error(error,"mongodb  is not connected"));

const User = mongoose.model('users', new mongoose.Schema({
    username: String,
    password: String
  }));
  
  const Order = mongoose.model('Order', new mongoose.Schema({
    userid: String,
    orderid: String,
    productName: String,
    address: String,
    email: String
  }));
  
  const Payment = mongoose.model('payment', new mongoose.Schema({
      userid: String,
      orderid: String,
      productName: String,
      paymentAmount: String
  
    }));

module.exports={User,Order ,Payment}
