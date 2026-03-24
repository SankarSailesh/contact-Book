const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // మాంగోడిబి కనెక్షన్ యుఆర్ఎల్ (Localhost)
        const conn = await mongoose.connect('mongodb://127.0.0.1:27017/contact_manager', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('DB Connected Successfully!');
    } catch (error) {
        console.log('DB Connection Error:', error);
        process.exit(1);
    }
};

module.exports = connectDB;