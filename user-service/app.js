const logger=require('./models/logger')
const express = require('express');
 require('dotenv').config()
 const cors=require('cors');


const app = express();
app.use(express.json());

 const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

app.use('/api-docs', swaggerUi.serve);
app.get('/api-docs', swaggerUi.setup(swaggerDocument));
app.use(cors())
 

var indexRouter = require('./routes/index');
app.use('/', indexRouter);

const port = process.env.PORT
app.listen(port, () => {
   logger.info(` service is running on port ${port}`);
});
