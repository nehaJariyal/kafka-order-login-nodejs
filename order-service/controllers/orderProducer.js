const logger = require('../models/logger.js');
const Kafka = require('kafka-node');


const kafkaClient = new Kafka.KafkaClient({ kafkaHost: 'kafka:9092' });
const producer = new Kafka.Producer(kafkaClient);

producer.on('ready', () => {
  logger.info('Kafka Producer for Order Creation is ready');
});

    async function createOrder(req, res) {
  const { userid,orderid, productName, address, email, paymentAmount } = req.body;

  const orderDetails = {
    userid,
    orderid,
    productName,
    address,
    email,
    paymentAmount
  };

  const payloads = [{ topic: 'createOrder', messages: JSON.stringify(orderDetails) }];
  producer.send(payloads, (err, data) => {
    if (err) {
      logger.error('Error producing order:', err);
      res.status(500).send('Error creating order');
    } else {
      logger.info('Order message sent', orderDetails);
      res.status(200).send('Order created successfully');
    }
  });
};
module.exports={createOrder}
