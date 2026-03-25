import express from 'express';
import userRoutes from './routes/user.route.js';
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res)=> {
    return res.json({message: "Hello World"});
});

app.use('/users', userRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});