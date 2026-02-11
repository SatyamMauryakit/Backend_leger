const express = require('express');
const router = express.Router();
const { userRegisterController } = require('../controllers/auth.controller');
const { userLoginController } = require('../controllers/auth.controller');



router.post('/register', userRegisterController);

/*POST /api/auth/register
*/
router.post("/login", userLoginController)


module.exports = router;