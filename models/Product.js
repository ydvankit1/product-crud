
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true
    },
    priceRange: {
        type: String,
        required: true
    },
}, { timeStamps: true });

module.exports = mongoose.model('Product', productSchema); // Product is the name of the model, which will create a collection named 'products' in MongoDB. 