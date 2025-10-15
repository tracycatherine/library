const dotenv = require('dotenv');
dotenv.config();
const { MongoClient } = require('mongodb');

let database;

/**
 * Initialize MongoDB connection
 */
const initDb = (callback) => {
    if (database) {
        console.log('✅ Using existing database connection');
        return callback(null, database);
    }

    console.log('🌐 Attempting MongoDB connection...');
    MongoClient.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 10000,
        socketTimeoutMS: 45000,
    })
    .then((client) => {
        database = client.db(process.env.DB_NAME);
        console.log('✅ Successfully connected to MongoDB');
        callback(null, database);
    })
    .catch((err) => {
        console.error('❌ MongoDB connection error:', err);
        callback(new Error(`Failed to connect to MongoDB: ${err.message}`));
    });
};

/**
 * Get the database instance
 */
const getDatabase = () => {
    if (!database) {
        throw new Error('Database not initialized');
    }
    return database;
};

/**
 * Check if database is connected
 */
const checkConnection = () => {
    return database != null;
};

module.exports = {
    initDb,
    getDatabase,
    checkConnection
};
