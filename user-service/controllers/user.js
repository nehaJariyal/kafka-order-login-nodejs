const logger=require('../models/logger.js')
const User=require('../models/userSchema')
const Client = require('../models/client.js')
const Kafka = require('kafka-node');
const jwt = require('jsonwebtoken');

 
const kafkaClient = new Kafka.KafkaClient({ kafkaHost: 'kafka:9092' });
const producer = new Kafka.Producer(kafkaClient);
const consumer = new Kafka.Consumer(kafkaClient, [{ topic: 'userSignup', partition: 0 }]);

producer.on('ready', () => {
  logger.info('Kafka Producer is ready');
});

consumer.on('message', (message) => {
  logger.info('Received message:', message.value);
});

    async function signUp (req, res) {

    const { username, password, userid } = req.body;
    const users = await User.findOne({ userid });
  if (users) {
    res.status(401).json({ message: 'already exist userid' });
    logger.info('message: already exist userid')
  } else {
    const user = new User({ username, password, userid });
    await user.save();
  }
  
    const payloads = [{ topic: 'userSignup', messages: JSON.stringify({ username }) }];
    producer.send(payloads, (err, data) => {
      if (err) {
        logger.error(err);
      } else {
        logger.info('User signup message sent');
      }
    });
  
    res.status(200).json({ message: 'User signed up successfully' });
    logger.info('message: User signed up successfully')

  };
  
  async function logIn (req, res) {
    const { username, password } = req.body;
  const user = await User.findOne({ username, password });
  if (user) {
		const result = req.body.password === user.password;
    if (result) {

      let token = jwt.sign({ email: req.body.email }, process.env.TOKEN_KEY, { expiresIn: "3h" })
      await Client.set('token:1', token)
      user.token = token;
                    

    res.status(200).json({ message: 'Login successful:',user,token });
    logger.info('Login successful:',user,"token    ==>",token)
		 
		} else {
			res.status(400).json({ error: "password doesn't match" });
      logger.error("password doesn't match")
		}
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
    logger.error('Invalid credentials')
  }
};
  module.exports={
    signUp,
    logIn
}