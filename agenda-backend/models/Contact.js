const mongoose = require('mongoose');

// Esquema del contacto
const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true }
});

// Exportar el modelo 
module.exports = mongoose.model('Contact', contactSchema);