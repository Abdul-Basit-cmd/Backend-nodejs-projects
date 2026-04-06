const express = require('express');
const multer = require('multer');
const uploadFile = require('./services/storage.service')
const categoryModel = require('./models/category.model');
const productModel = require('./models/product.model');
const cors = require('cors');


const app = express();
app.use(express.json());

app.use(cors());

const upload = multer({ storage: multer.memoryStorage() });


app.get('/categories', async (req, res) => {
    try {
        const categories = await categoryModel.find();
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ message: "Categories fetch nahi ho sakeen", error: error.message });
    }
});


app.post('/categories', async (req, res) => {
    try {
        const { name, description } = req.body;
        const newCategory = await categoryModel.create({ name, description });
        res.status(201).json({ message: "Category ban gayi!", data: newCategory });
    } catch (error) {
        res.status(400).json({ message: "Category nahi bani", error: error.message });
    }
});



app.get('/products', async (req, res) => {
    try {
        
        const products = await productModel.find().populate('category');
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: "Products fetch nahi ho sake", error: error.message });
    }
});


app.post('/products', upload.single('image'), async (req, res) => {
    try {

        const { name, description, price, category, stock } = req.body;

        if (!req.file) {
            return res.status(400).json({ message: "Product image zaroori hai" });
        }

        const result = await uploadFile(req.file.buffer);

        const newProduct = await productModel.create({
            name,
            description,
            price: Number(price),
            imageUrl: result.url,
            category,
            stock: Number(stock)
        });

        res.status(201).json({ 
            message: "Product add ho gaya!", 
            data: newProduct 
        });

    } catch (error) {
        console.error(error);
        res.status(400).json({ 
            message: "Product add karne mein masla aaya", 
            error: error.message 
        });
    }
});



module.exports = app;