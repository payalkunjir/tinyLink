require('dotenv').config();
const express=require('express');
const cors=require('cors');
const helmet=require('helmet');
const morgan=require('morgan');
const connectDB=require('./src/config/db');
const linkRoutes=require('./src/routes/linkRoutes');
const path=require('path');

const app=express();

app.use(helmet());
app.use(morgan('dev'));
app.use(cors({
  origin: "*"
}));
app.use(express.json());

// connect DB
connectDB(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/tinylinkdb');

// API routes
app.use('/api',linkRoutes);

// for redirect: ensure direct app.get('/:code') handles it — route in the router already covers /:code (but since we mounted at '/api', we also need to mount redirect separately)
app.get('/:code',require('./src/controllers/linkControllers').getLinkandRedirect);

// serve static frontend in production (optional)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
};

const Port=process.env.PORT || 5000;
app.listen(Port,()=>console.log(`Server is running on ${Port}`));



