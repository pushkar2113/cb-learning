require('dotenv').config();
const app = require('./src/app');
const connectDb = require('./src/db/db');

(async () => {
  await connectDb();

  console.log('Connected to MongoDB');

  app.listen(3001, () => {
    console.log('Server is running on port 3001');
  });
})();