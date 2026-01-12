const { registerUser, loginUser, getMe } = require('../Controllers/auth');
const auth = require('../middleware/auth');

const router = require('express').Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', auth, getMe);

module.exports = router;