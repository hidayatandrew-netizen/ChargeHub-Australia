const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

// User registration endpoint
router.post('/register', async (req, res) => {
    // Registration logic here
});

// JWT authentication middleware
const authenticateJWT = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (token) {
        jwt.verify(token, 'your_jwt_secret', (err, user) => {
            if (err) {
                return res.sendStatus(403);
            }
            req.user = user;
            next();
        });
    } else {
        res.sendStatus(401);
    }
};

module.exports = { router, authenticateJWT };