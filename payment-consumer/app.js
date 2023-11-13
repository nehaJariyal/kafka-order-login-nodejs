const logger=require('./models/logger')
const Kafka = require('kafka-node');
require('dotenv').config()
const paymentSchema= require('./models/mongoose');
const Stripe = require('stripe');

const stripe = Stripe('sk_test_51Ns5CQSCuztxtzGc6RsLaSEk36oNfpipklOEB5B7NNxZmvJDX4jhdX0cXY2LuxgFEKMKk6pG1Mrdzr8JCx1Scea600ja3DPT6f'); // Replace 'YOUR_STRIPE_SECRET_KEY' with your actual Stripe secret key


const kafkaClient = new Kafka.KafkaClient({ kafkaHost: 'kafka:9092' });
const consumer = new Kafka.Consumer(kafkaClient, [{ topic: 'payment', partition: 0 }]);

consumer.on('message', async (message) => {
  const PaymentDetails = JSON.parse(message.value);

  const { userid, orderid, productName, paymentAmount, cardDetails } = PaymentDetails;

  const user = await paymentSchema.User.findOne({ userid }) && await  paymentSchema.Order.findOne({ orderid });

  if (user) {
    logger.info('UserId and orderId authenticated. Processing Payment.');

    try {
      
      const payment = await stripe.paymentIntents.create({
        amount: parseFloat(paymentAmount),  
        currency: 'INR',  
        payment_method_types: ['card'],
        // payment_method_data: {
        //     type: 'card',
        //     card: {
        //       number: "4242424242424242",
        //       exp_month: "12",
        //       exp_year: "25",
        //       cvc: "123",
        //     },
        //   },
        description: `Payment for ${productName}`,
        metadata: { orderid, userid, productName }
      });

      const newPayment = new paymentSchema.Payment({
        userid,
        orderid,
        productName,
        paymentAmount
      });

      await newPayment.save();

      logger.info('Payment submitted:', newPayment);

    } catch (error) {
      logger.error('Payment failed:', error);
    }
  } else {
    logger.info('UserId or orderId not found. Order creation denied.');
    
       
  }
});
