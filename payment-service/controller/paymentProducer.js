const logger=require('../models/logger')
const Kafka = require('kafka-node');

const kafkaClient = new Kafka.KafkaClient({ kafkaHost: 'kafka:9092' });
const producer = new Kafka.Producer(kafkaClient);

producer.on('ready', () => {
  logger.info('Kafka Producer for payment is ready');
});

async function createPayment(req, res) {
  const { userid, orderid, productName, paymentAmount, cardDetails } = req.body;

  const paymentDetails = {
    userid,
    orderid,
    productName,
    paymentAmount,
    cardDetails
  };

  const payloads = [{ topic: 'payment', messages: JSON.stringify(paymentDetails) }];
  producer.send(payloads, (err, data) => {
    if (err) {
      logger.error('Error producing payment:', err);
      res.status(500).send('Error creating Payment service');
    } else {
      logger.info('payment message sent', paymentDetails);
      res.status(200).send('Payment  successfully');
    }
  });
};
module.exports={createPayment}
