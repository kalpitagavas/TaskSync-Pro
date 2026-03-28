const express = require('express');
// Add getAllEmployees to this import!
const { Register, Login, getAllEmployees } = require('../controller/authController'); 
// Ensure you import your protect middleware
const { protect } = require('../middleware/authMiddleware'); 

const router = express.Router();

router.post('/register', Register);
router.post('/login', Login);
// Now this will work because the functions are defined
router.get('/employees', protect, getAllEmployees); 

module.exports = router;