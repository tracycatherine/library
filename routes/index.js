const router = require('express').Router();
const db = require('../data/database');

// Swagger route
router.use('/', require('./swagger'));

// Debug route - ADD THIS
router.get('/debug', async (req, res) => {
  try {
    console.log('=== DEBUG ROUTE ===');
    const database = db.getDatabase();
    
    // Get database name
    const dbName = database.databaseName;
    console.log('Database name:', dbName);
    
    // List all collections
    const collections = await database.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
    
    // Count documents in books and authors
    const booksCount = await database.collection('books').countDocuments();
    const authorsCount = await database.collection('authors').countDocuments();
    console.log('Books count:', booksCount);
    console.log('Authors count:', authorsCount);
    
    // Get first book if any
    const firstBook = await database.collection('books').findOne();
    console.log('First book:', firstBook);
    
    // Get first author if any
    const firstAuthor = await database.collection('authors').findOne();
    console.log('First author:', firstAuthor);
    
    res.json({
      success: true,
      databaseName: dbName,
      collections: collections.map(c => c.name),
      counts: {
        books: booksCount,
        authors: authorsCount
      },
      samples: {
        firstBook,
        firstAuthor
      }
    });
  } catch (error) {
    console.error('Debug route error:', error);
    res.status(500).json({
      success: false,
      error: error.message,
      stack: error.stack
    });
  }
});

// Basic home route
router.get('/', (req, res) => {
  //#swagger.tags = ['Hello World']
  res.send('📚 Welcome to the Library API!');
});

// Main routes
router.use('/books', require('./books'));
router.use('/authors', require('./authors'));

module.exports = router;