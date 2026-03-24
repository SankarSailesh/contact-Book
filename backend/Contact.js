const mongoose = require('mongoose');

// కాంటాక్ట్ స్కీమా డిజైన్
const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    }
});

// మోడల్‌ను ఎక్స్‌పోర్ట్ చేయడం
module.exports = mongoose.model('Contact', contactSchema);