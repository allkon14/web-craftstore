const express = require('express');
const router = express.Router();
const Product = require('../models/product');

// In-memory хранилище корзины
// В реальном приложении это должно быть в базе данных или Redis
let cart = [];
let cartItemIdCounter = 1;

/**
 * GET /api/products
 * Возвращает список всех товаров
 */
router.get('/products', (req, res) => {
    try {
        const products = Product.getAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

/**
 * POST /api/cart
 * Добавление товара в корзину
 * Body: { productId: number, quantity: number }
 */
router.post('/cart', (req, res) => {
    try {
        const { productId, quantity } = req.body;

        // Валидация входных данных
        if (!productId || isNaN(productId)) {
            return res.status(400).json({ error: 'Valid productId is required' });
        }

        if (!quantity || isNaN(quantity) || quantity <= 0) {
            return res.status(400).json({ error: 'Valid quantity is required' });
        }

        // Проверка существования товара
        const product = Product.getById(productId);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        // Поиск товара в корзине
        const existingItem = cart.find(item => item.productId === productId);

        if (existingItem) {
            // Увеличиваем количество существующего товара
            existingItem.quantity += quantity;
        } else {
            // Добавляем новый товар в корзину
            cart.push({
                id: cartItemIdCounter++,
                productId: parseInt(productId),
                quantity: parseInt(quantity)
            });
        }

        res.status(201).json({
            success: true,
            message: 'Item added to cart',
            cart: cart
        });
    } catch (error) {
        console.error('Error adding to cart:', error);
        res.status(500).json({ error: 'Failed to add item to cart' });
    }
});

/**
 * PUT /api/cart/:id
 * Обновление количества товара в корзине
 * Body: { quantity: number }
 */
router.put('/cart/:id', (req, res) => {
    try {
        const itemId = parseInt(req.params.id);
        const { quantity } = req.body;

        // Валидация
        if (!quantity || isNaN(quantity)) {
            return res.status(400).json({ error: 'Valid quantity is required' });
        }

        // Поиск товара в корзине
        const item = cart.find(item => item.id === itemId);
        if (!item) {
            return res.status(404).json({ error: 'Cart item not found' });
        }

        // Если количество <= 0, удаляем товар
        if (quantity <= 0) {
            cart = cart.filter(item => item.id !== itemId);
            return res.json({
                success: true,
                message: 'Item removed from cart',
                cart: cart
            });
        }

        // Обновляем количество
        item.quantity = parseInt(quantity);

        res.json({
            success: true,
            message: 'Cart item updated',
            cart: cart
        });
    } catch (error) {
        console.error('Error updating cart:', error);
        res.status(500).json({ error: 'Failed to update cart item' });
    }
});

/**
 * DELETE /api/cart/:id
 * Удаление товара из корзины
 */
router.delete('/cart/:id', (req, res) => {
    try {
        const itemId = parseInt(req.params.id);

        // Поиск товара в корзине
        const item = cart.find(item => item.id === itemId);
        if (!item) {
            return res.status(404).json({ error: 'Cart item not found' });
        }

        // Удаляем товар из корзины
        cart = cart.filter(item => item.id !== itemId);

        res.json({
            success: true,
            message: 'Item removed from cart',
            cart: cart
        });
    } catch (error) {
        console.error('Error deleting from cart:', error);
        res.status(500).json({ error: 'Failed to remove item from cart' });
    }
});

/**
 * GET /api/cart
 * Получение текущей корзины (дополнительный эндпоинт для удобства)
 */
router.get('/cart', (req, res) => {
    try {
        res.json({
            success: true,
            cart: cart
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch cart' });
    }
});

module.exports = router;


