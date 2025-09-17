const express = require('express');
const cors = require('cors');
const app = express();

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

app
  .use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))
  .use(cors())
  .use(express.json())
  .use(express.urlencoded({ extended: true }))
  .use('/', require('./routes')); // make sure ./routes/index.js exists

const db = require('./models');
db.mongoose
  .connect(db.url, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('✅ Connected to the database!');
  })
  .catch((err) => {
    console.log('❌ Cannot connect to the database!', err);
    process.exit();
  });

const PORT = process.env.PORT || 8000;
console.log(`Server is running on http://localhost:${PORT}`);
app.listen(PORT);
