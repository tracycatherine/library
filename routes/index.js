const router = require('express').Router();

// Swagger route
router.use('/', require('./swagger'));

// Basic home route
router.get('/', (req, res) => {
  //#swagger.tags = ['Hello World']
  res.send('📚 Welcome to the Library API!');
});

// Main routes
router.use('/books', require('./books'));
router.use('/authors', require('./authors'));

module.exports = router;
