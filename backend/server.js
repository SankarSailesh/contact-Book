const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db'); // db.js ని ఇంపోర్ట్ చేయడం
const Contact = require('./Contact');    // contact.js మోడల్‌ను ఇంపోర్ట్ చేయడం

const app = express();

// మిడిల్ వేర్స్ (Middlewares)
app.use(cors()); // ఫ్రంట్-ఎండ్ (React) తో కమ్యూనికేట్ అవ్వడానికి
app.use(express.json()); // JSON డేటాని యక్సెప్ట్ చేయడానికి

// డేటాబేస్ కనెక్ట్ చేయడం
connectDB();

// --- API ROUTES ---

// 1. కొత్త కాంటాక్ట్ క్రియేట్ చేయడం (CREATE)
app.post('/api/contacts', async (req, res) => {
    try {
        const contact = await Contact.create(req.body);
        res.status(200).json(contact);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. అన్ని కాంటాక్ట్‌లను పొందడం (READ)
app.get('/api/contacts', async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.status(200).json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. కాంటాక్ట్ వివరాలను అప్‌డేట్ చేయడం (UPDATE)
app.put('/api/contacts/:id', async (req, res) => {
    try {
        const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(contact);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 4. కాంటాక్ట్‌ను డిలీట్ చేయడం (DELETE)
app.delete('/api/contacts/:id', async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Contact Deleted Successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// సర్వర్ పోర్ట్ సెటప్
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});