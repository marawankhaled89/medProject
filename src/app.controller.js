import express from 'express';
import {connectDB} from './database/index.js';
import authrouter from './modules/auth/auth.controller.js';
import medsrouter from './modules/meds/meds.conroller.js';


export const bootstrap = async () => {
    const app = express();
    app.use(express.json());
    await connectDB();
    app.use('/auth', authrouter);
    app.use('/meds', medsrouter);
    app.get('/', (req, res) => {
        res.send('Hello World!');
    });
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });
}
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMmM5MzRiNjcwZjZlZTJjMWJlNjc3OCIsImVtYWlsIjoiZGZld3NkcyIsImlhdCI6MTc4MTQ2MDc2NSwiZXhwIjoxNzgxNDY0MzY1fQ.xE0njP75kaUaFksatjPLafRCevhpUpqsmjFRTTxEKus