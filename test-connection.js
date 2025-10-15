require('dotenv').config();
const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME || 'librarydb';

console.log('=== MongoDB Connection Test ===');
console.log('URI provided:', !!uri);
console.log('Database name:', dbName);
console.log('');

async function testConnection() {
  let client;
  
  try {
    console.log('🔄 Connecting to MongoDB...');
    client = await MongoClient.connect(uri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000,
    });
    
    console.log('✅ Connected to MongoDB successfully!');
    
    const database = client.db(dbName);
    console.log('📊 Using database:', database.databaseName);
    
    // List all databases
    const adminDb = client.db().admin();
    const dbs = await adminDb.listDatabases();
    console.log('\n📚 Available databases:');
    dbs.databases.forEach(db => {
      console.log(`  - ${db.name} (${(db.sizeOnDisk / 1024 / 1024).toFixed(2)} MB)`);
    });
    
    // List collections in our database
    console.log(`\n📂 Collections in "${dbName}":`);
    const collections = await database.listCollections().toArray();
    if (collections.length === 0) {
      console.log('  ⚠️ No collections found!');
    } else {
      for (const col of collections) {
        const count = await database.collection(col.name).countDocuments();
        console.log(`  - ${col.name}: ${count} documents`);
      }
    }
    
    // Try to fetch data from books collection
    console.log('\n📖 Attempting to fetch from "books" collection:');
    const booksCollection = database.collection('books');
    const books = await booksCollection.find().limit(3).toArray();
    console.log(`Found ${books.length} books`);
    if (books.length > 0) {
      console.log('Sample book:', JSON.stringify(books[0], null, 2));
    }
    
    // Try to fetch data from authors collection
    console.log('\n✍️ Attempting to fetch from "authors" collection:');
    const authorsCollection = database.collection('authors');
    const authors = await authorsCollection.find().limit(3).toArray();
    console.log(`Found ${authors.length} authors`);
    if (authors.length > 0) {
      console.log('Sample author:', JSON.stringify(authors[0], null, 2));
    }
    
    console.log('\n✅ Test completed successfully!');
    
  } catch (error) {
    console.error('\n❌ Connection failed!');
    console.error('Error:', error.message);
    console.error('Full error:', error);
  } finally {
    if (client) {
      await client.close();
      console.log('\n🔌 Connection closed');
    }
  }
}

testConnection();