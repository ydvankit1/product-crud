const Product = require('../models/Product');  // model name
const express = require('express');
const router = express.Router();

// Create

router.post('/', async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product); // 201 created
    } catch (err) {
        res.status(400).json({ error: err.messsage });
    }
});

// Read all

router.get('/', async (req, res) => {
    try {
        const product = await Product.find();
        res.status(200).json(product); //200 OK
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Read by ID

router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return (res.status(404).json({ error: "Product not found" }));
        }
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update by Id

router.put('/:id', async (req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(req.params.id, req.body)
        if (!updated) {
            return res.status(404).json({ error: "Product not found" });
        }
        res.json(updated);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

//Delete by ID

router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Product.findByIdAndDelete(req.params.id);
        if (!deleted) {
            res.status(404).json({ error: "Product not found" });
        }
        res.json({ message: "product deleeted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

