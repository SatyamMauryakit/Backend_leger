const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');    
    })
    .catch((error) => {
        console.log('Error connecting to MongoDB:', error);   
        process.exit(1);
    });
    }

module.exports = connectToDB;