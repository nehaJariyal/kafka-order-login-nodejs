const kafka = require('kafka-node');

const client = new kafka.KafkaClient({
  kafkaHost: 'kafka:9092',
});

const admin = new kafka.Admin(client);

const topicsToCreate = ['createOrder', 'userSignup', 'payment']; // Replace with your desired topic names

function createTopics(topics, callback) {
  admin.createTopics(
    topics,
    (err, res) => {
      if (err) {
        console.error(`Error creating topics: ${err}`);
      } else {
        console.log('Topics created successfully:');
        topics.forEach((topic) => {
          console.log(`- ${topic.topic}`);
        });
      }
      client.close();
      if (callback) {
        callback(err, res);
      }
    }
  );
}

const topics = topicsToCreate.map((topicName) => ({
  topic: topicName,
  partitions: 1, // Specify the number of partitions you want
  replicationFactor: 1, // Specify the replication factor
}));

createTopics(topics);
