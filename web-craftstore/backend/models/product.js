const fs = require('fs');
const path = require('path');

const PRODUCTS_FILE = path.join(__dirname, '../data/products.json');

class Product {
    /**
     * Получить все товары
     */
    static getAll() {
        try {
            const data = fs.readFileSync(PRODUCTS_FILE, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            console.error('Error reading products file:', error);
            return [];
        }
    }

    /**
     * Получить товар по ID
     */
    static getById(id) {
        const products = this.getAll();
        return products.find(product => product.id === parseInt(id));
    }

    /**
     * Проверить существование товара
     */
    static exists(id) {
        return this.getById(id) !== undefined;
    }

    /**
     * Валидация данных товара
     */
    static validate(product) {
        const errors = [];

        if (!product.name || product.name.trim().length === 0) {
            errors.push('Name is required');
        }

        if (!product.price || isNaN(product.price) || product.price <= 0) {
            errors.push('Valid price is required');
        }

        if (!product.description || product.description.trim().length === 0) {
            errors.push('Description is required');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }
}

module.exports = Product;


