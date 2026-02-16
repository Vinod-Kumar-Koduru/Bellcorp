const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Local MongoDB connection failed: ${error.message}`);
        console.log('Attempting to use In-Memory MongoDB fallback...');

        try {
            const mongod = await MongoMemoryServer.create();
            const uri = mongod.getUri();

            const conn = await mongoose.connect(uri);
            console.log(`In-Memory MongoDB Connected: ${conn.connection.host}`);
        } catch (fallbackError) {
            console.error(`In-Memory Fallback failed: ${fallbackError.message}`);
            process.exit(1);
        }
    }
};

module.exports = connectDB;
