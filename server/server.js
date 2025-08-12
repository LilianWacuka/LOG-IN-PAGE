const express =require('express');
const connectDB = require('./config/db');
const dotenv = require('dotenv');
const cors = require('cors')

const userRoutes =require('./routes/userRoutes');
const adminRoutes =require('./routes/adminRoutes')

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res)=>{
    res.send('Welcome to my login page')
});

//routes
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);
//server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
