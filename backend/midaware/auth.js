
const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
    let token;

    // Check karein ki Headers mein Token aa raha hai ya nahi
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // "Bearer TOKEN_VALUE" mese token nikalein
            token = req.headers.authorization.split(' ')[1];

            // Token ko verify karein (JWT_SECRET aapki .env file se aayega)
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Req mein user ki id attach karein taaki controller use kar sake
            req.user = decoded; 
            next(); // Agle step (Controller) par bhejein
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

module.exports = { protect };