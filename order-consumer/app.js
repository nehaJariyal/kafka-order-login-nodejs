const express = require('express');
 require('dotenv').config()
const Kafka = require('kafka-node');
const orderSchema= require('./models/mongoose');
const logger = require('./models/logger.js');

const app = express();
app.use(express.json());

const kafkaClient = new Kafka.KafkaClient({ kafkaHost: 'kafka:9092' });
const consumer = new Kafka.Consumer(kafkaClient, [{ topic: 'createOrder', partition: 0 }]);
consumer.on('message', async (message) => {
    const orderDetails = JSON.parse(message.value);
  
     
    const { orderid, userid, productName, address, email, paymentAmount } = orderDetails;
  
     
    const user = await orderSchema.User.findOne({ userid });    
    if (user) {
      logger.info('User authenticated. Processing order creation.');
      const newOrder = new orderSchema.Order({
          orderid,
          userid,
          productName,
          address,
          email,
          paymentAmount
        });
    
      await newOrder.save();
        
      logger.info('Order created:', newOrder);
    } else {
      logger.error('UserId not found. Order creation denied.');
    }
  });
  

const port = process.env.PORT
app.listen(port, () => {
  logger.info(` service is running on port ${port}`);
});
