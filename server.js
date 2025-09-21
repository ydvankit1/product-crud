
const express = require('express');
const connectDB = require('./config/db');
const productRoutes = require('./controllers/productController');

const app = express();
const PORT = 5000;

connectDB();
app.use(express.json()); // Middleware to parse JSON bodies (middleware in Express.js that parses incoming requests with JSON payloads. It makes the parsed data available in req.body.)
app.use('/api/products', productRoutes); // Mount product routes 

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});