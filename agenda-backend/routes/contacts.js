const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// Crear un contacto (POST)
router.post('/', async (req, res) => {
    try {
        const contact = new Contact(req.body);
        await contact.save();
        res.status(201).json(contact);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Obtener todos los contactos (GET)
router.get('/', async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.json(contacts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Editar un contacto por ID (PUT)
router.put('/:id', async (req, res) => {
    try {
        // Tomar el ID que viene en la URL
        const id = req.params.id;

        // Tomar los nuevos datos que vienen en el body
        const { name, phone, email } = req.body;

        // Buscar y actualizar el contacto
        const updatedContact = await Contact.findByIdAndUpdate(id,
            { name, phone, email },
            { new: true } // Esto hace que devuelva el contacto ya actualizado
        );

        // Si no se encuentra el contacto
        if (!updatedContact) {
            return res.status(404).json({ message: 'Contacto no encontrado' });
        }

        // Responder con el contacto actualizado
        res.json(updatedContact);

    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar el contacto', error });
    }
});

// Eliminar un contacto por ID (DELETE)
router.delete('/:id', async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Contacto no encontrado'});
        }
        res.json({ message: "Contacto eliminado correctamente"});
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router; 