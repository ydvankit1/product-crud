const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/productsDB", {
            useNewurlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB connected");
    } catch (error) {
        console.error("Mongoose connection failed:", error);
        process.exit(1);
    }
}
module.exports = connectDB;