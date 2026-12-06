import express from 'express';
import session from 'express-session';
import cors from 'cors';
import './database/emplogindata.js';
import loginroute from './routes/loginroute.js';
import employeedocdataroute from './routes/employeedocdataroute.js';

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

// Session middleware
app.use(session({
    secret: 'your_secret_key_change_this', // Change this to a strong secret
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: false, // Set to true if using HTTPS
        httpOnly: true, // Prevents client-side JS from accessing the cookie
        maxAge: 1000 * 60 * 60 * 24 // 24 hours
    }
}));

app.use(express.json());
app.use('/', loginroute);
app.use('/api', employeedocdataroute);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
