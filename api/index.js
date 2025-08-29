






// nodemon restarts the app automatically
// mongodb+srv://sharmanipun531:sharma04@cluster0.xbkff.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0


// sharma04

// k91AgCDyCJEKI8H9
// mongodb+srv://sharmanipun531:k91AgCDyCJEKI8H9@cluster0.qgr8q.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0



const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');

const app = express();

app.use(cors({ credentials: true, origin: 'http://localhost:3000' }));
app.use(express.json());
app.use(cookieParser());
app.use('/uploads', express.static(__dirname + '/uploads'));

mongoose.connect('mongodb+srv://sharmanipun531:k91AgCDyCJEKI8H9@cluster0.qgr8q.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0');
// mongoose.connect(
//   'mongodb://sharmanipun531:k91AgCDyCJEKI8H9@cluster0-shard-00-00.qgr8q.mongodb.net:27017,cluster0-shard-00-01.qgr8q.mongodb.net:27017,cluster0-shard-00-02.qgr8q.mongodb.net:27017/?ssl=true&replicaSet=atlas-xxx-shard-0&authSource=admin&retryWrites=true&w=majority'
// );

// Use the routes
app.use('/auth', authRoutes);
app.use('/post', postRoutes);

app.listen(4000, () => console.log('Server running on port 4000'));
