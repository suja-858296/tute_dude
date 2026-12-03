const mongoose = require('mongoose');

function connectDB() {
    const DB_URI = process.env.MONGO_URI;
    mongoose.connect(DB_URI, {

    })
    const db = mongoose.connection;
    db.on('error', console.error.bind(console, 'MongoDB connection error:'));
    db.once('open', () => {
        console.log('Connected to MongoDB');
    });
}




module.exports = connectDB;