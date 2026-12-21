const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');
const fs = require('fs/promises');
const uploadToCloudinary = async (filePath) => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: 'shopnest-products',
      resource_type: 'image'
    });

    return result.secure_url;
  } finally {
    await fs.unlink(filePath).catch(() => { });
  }
};

const getProducts = async (req, res) => {
  try {
    const {
      keyword,
      category,
      minPrice,
      maxPrice,
      sort,
      page = 1,
      limit = 8
    } = req.query;

    const filter = {};

    // Search by product name
    if (keyword) {
      filter.name = {
        $regex: keyword,
        $options: 'i'
      };
    }

    // Filter by category
    if (category) {
      filter.category = category;
    }

    // Validate price filters
    const minimum = Number(minPrice);
    const maximum = Number(maxPrice);

    if (minPrice !== undefined && minPrice !== '' && !Number.isFinite(minimum)) {
      return res.status(400).json({ message: 'Invalid minimum price' });
    }

    if (maxPrice !== undefined && maxPrice !== '' && !Number.isFinite(maximum)) {
      return res.status(400).json({ message: 'Invalid maximum price' });
    }

    if (minPrice !== undefined && minPrice !== '') {
      filter.price = { ...filter.price, $gte: minimum };
    }

    if (maxPrice !== undefined && maxPrice !== '') {
      filter.price = { ...filter.price, $lte: maximum };
    }

    if (minimum > maximum && minPrice !== '' && maxPrice !== '') {
      return res.status(400).json({ message: 'Minimum price cannot exceed maximum price' });
    }

    // Sorting
    let sortOption = { createdAt: -1 };

    if (sort === 'price_asc') {
      sortOption = { price: 1 };
    } else if (sort === 'price_desc') {
      sortOption = { price: -1 };
    }

    // Pagination
    const currentPage = Math.max(1, parseInt(page, 10) || 1);
    const pageSize = Math.min(50, Math.max(1, parseInt(limit, 10) || 8));
    const skip = (currentPage - 1) * pageSize;

    const total = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(pageSize);

    res.json({
      products,
      page: currentPage,
      pages: Math.ceil(total / pageSize),
      total
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body;
    let imageUrl = '';

    if (req.file) {
      imageUrl = await uploadToCloudinary(req.file.path);
    }
    const product = new Product({
      name, description, price, category, stock, imageUrl
    });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body;
    const product = await Product.findById(req.params.id);
    if (product) {
      if (name !== undefined) product.name = name;
      if (description !== undefined) product.description = description;
      if (price !== undefined) product.price = price;
      if (category !== undefined) product.category = category;
      if (stock !== undefined) product.stock = stock;

      if (req.file) {
        product.imageUrl = await uploadToCloudinary(req.file.path);
      }
      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      await product.deleteOne();
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
