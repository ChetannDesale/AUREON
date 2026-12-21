
const Order = require('../models/Order');
const Product = require('../models/Product');
const sendEmail = require('../utils/sendEmail');

const addOrderItems = async (req, res) => {
  try {
    const { items, address, paymentId } = req.body;

    // Validate order items
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    // Validate shipping address
    const requiredAddressFields = [
      'fullName', 'street', 'city', 'postalCode', 'country'
    ];

    if (
      !address ||
      requiredAddressFields.some(
        (field) =>
          typeof address[field] !== 'string' ||
          !address[field].trim()
      )
    ) {
      return res.status(400).json({
        message: 'Please provide a complete shipping address'
      });
    }

    // Validate products and quantities
    const productIds = [];

    for (const item of items) {
      if (
        !item.productId ||
        !Number.isInteger(item.qty) ||
        item.qty <= 0
      ) {
        return res.status(400).json({
          message: 'Invalid product or quantity'
        });
      }

      productIds.push(item.productId);
    }

    // Prevent duplicate products
    if (new Set(productIds.map(String)).size !== productIds.length) {
      return res.status(400).json({
        message: 'Duplicate products are not allowed'
      });
    }

    // Fetch products from MongoDB
    const products = await Product.find({
      _id: { $in: productIds }
    });

    if (products.length !== items.length) {
      return res.status(400).json({
        message: 'One or more products were not found'
      });
    }

    let totalAmount = 0;
    const orderItems = [];

    // Build order items using trusted database values
    for (const item of items) {
      const product = products.find(
        (p) => p._id.toString() === String(item.productId)
      );

      if (!product) {
        return res.status(400).json({
          message: 'Product not found'
        });
      }

      if (!product.name) {
        return res.status(400).json({
          message: 'Product name is missing in database'
        });
      }

      if (product.stock < item.qty) {
        return res.status(400).json({
          message: `${product.name} has insufficient stock`
        });
      }

      orderItems.push({
        productId: product._id,
        name: product.name,
        qty: item.qty,
        price: product.price
      });

      totalAmount += product.price * item.qty;
    }

    totalAmount = Number(totalAmount.toFixed(2));

    const isDemoPayment =
      typeof paymentId === 'string' &&
      paymentId.startsWith('bypass_txn_');

    const order = new Order({
      userId: req.user._id,
      items: orderItems,
      totalAmount,
      address: {
        fullName: address.fullName.trim(),
        street: address.street.trim(),
        city: address.city.trim(),
        postalCode: address.postalCode.trim(),
        country: address.country.trim()
      },
      paymentId: paymentId || undefined,
      paymentStatus: isDemoPayment ? 'Demo' : 'Pending'
    });

    const createdOrder = await order.save();

    // Send confirmation email
    try {
      const message = `
        <h2>Order Confirmation</h2>
        <p>Hello ${req.user.name},</p>
        <p>Your order has been placed successfully!</p>
        <p>Order ID: <strong>${createdOrder._id}</strong></p>
        <p>Total Amount: â‚¹${totalAmount.toFixed(2)}</p>
        <p>Payment type: ${isDemoPayment ? 'Demo/Test' : 'Payment submitted'}</p>
        <p>Shipping address: ${address.street}, ${address.city}</p>
        <p>Thank you for shopping with AUREON!</p>
      `;

      await sendEmail({
        email: req.user.email,
        subject: 'AUREON - Order Confirmation',
        message
      });
    } catch (emailError) {
      console.error('Order email failed:', emailError.message);
    }

    return res.status(201).json(createdOrder);

  } catch (error) {
    console.error('Order creation error:', error.message);
    return res.status(500).json({
      message: 'Unable to create order'
    });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id });
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('userId', 'id name');

    return res.json(orders);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ['Pending', 'Shipped', 'Delivered'];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid order status'
      });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedOrder) {
      return res.status(404).json({
        message: 'Order not found'
      });
    }

    return res.json(updatedOrder);

  } catch (error) {
    console.error('Order status update error:', error.message);

    return res.status(500).json({
      message: 'Unable to update order status'
    });
  }
};


module.exports = {
  addOrderItems,
  getMyOrders,
  getOrders,
  updateOrderStatus
};
