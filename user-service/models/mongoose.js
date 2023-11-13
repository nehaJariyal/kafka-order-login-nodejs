const logger=require('./logger')
const mongoose =require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.MONGO_URL)
.then(() => logger.info(" user Connected to MongoDB"))
.catch((error) => logger.error(error,"mongodb  is not connected"));



module.exports=mongoose;