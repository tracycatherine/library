const dotenv = require('dotenv');
dotenv.config();
const { MongoClient } = require('mongodb');

let database;
let client;

/**
 * Initialize MongoDB connection
 */
const initDb = (callback) => {
    if (database) {
        console.log('✅ Using existing database connection');
        return callback(null, database);
    }

    console.log('🌐 Attempting MongoDB connection...');
    console.log('📝 MONGODB_URI exists:', !!process.env.MONGODB_URI);
    console.log('📝 DB_NAME:', process.env.DB_NAME);
    
    const dbName = process.env.DB_NAME || 'librarydb';
    console.log('📝 Using database name:', dbName);
    
    MongoClient.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 10000,
        socketTimeoutMS: 45000,
    })
    .then((connectedClient) => {
        client = connectedClient;
        database = client.db(dbName);
        console.log(`✅ Successfully connected to MongoDB - Database: ${database.databaseName}`);
        
        // Test the connection by listing collections
        database.listCollections().toArray()
            .then(collections => {
                console.log('📚 Available collections:', collections.map(c => c.name));
                callback(null, database);
            })
            .catch(err => {
                console.error('⚠️ Error listing collections:', err);
                callback(null, database);
            });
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