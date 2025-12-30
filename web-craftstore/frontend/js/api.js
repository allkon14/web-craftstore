// API конфигурация
const API_BASE_URL = 'http://localhost:3000/api';

// Объект для работы с API
const API = {
    /**
     * Выполняет HTTP запрос
     */
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
            },
            ...options,
        };

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                const error = await response.json().catch(() => ({ error: 'Ошибка сервера' }));
                throw new Error(error.error || `HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },

    /**
     * GET запрос - получение списка товаров
     */
    async getProducts() {
        try {
            const products = await this.request('/products');
            return products;
        } catch (error) {
            // Fallback на localStorage если API недоступен
            const localProducts = localStorage.getItem('products');
            if (localProducts) {
                return JSON.parse(localProducts);
            }
            throw error;
        }
    },

    /**
     * POST запрос - добавление товара в корзину
     */
    async addToCart(productId, quantity = 1) {
        try {
            const result = await this.request('/cart', {
                method: 'POST',
                body: JSON.stringify({ productId, quantity }),
            });
            
            // Обновляем localStorage для синхронизации
            this.updateLocalCart(result);
            return result;
        } catch (error) {
            // Fallback на localStorage
            const cart = JSON.parse(localStorage.getItem('cart') || '[]');
            const existingItem = cart.find(item => item.productId === productId);
            
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.push({
                    id: Date.now(),
                    productId,
                    quantity,
                });
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            return { success: true, cart };
        }
    },

    /**
     * PUT запрос - обновление количества товара в корзине
     */
    async updateCartItem(itemId, quantity) {
        try {
            const result = await this.request(`/cart/${itemId}`, {
                method: 'PUT',
                body: JSON.stringify({ quantity }),
            });
            
            this.updateLocalCart(result);
            return result;
        } catch (error) {
            // Fallback на localStorage
            const cart = JSON.parse(localStorage.getItem('cart') || '[]');
            const item = cart.find(item => item.id === itemId);
            
            if (item) {
                if (quantity <= 0) {
                    const index = cart.indexOf(item);
                    cart.splice(index, 1);
                } else {
                    item.quantity = quantity;
                }
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            return { success: true, cart };
        }
    },

    /**
     * DELETE запрос - удаление товара из корзины
     */
    async removeFromCart(itemId) {
        try {
            const result = await this.request(`/cart/${itemId}`, {
                method: 'DELETE',
            });
            
            this.updateLocalCart(result);
            return result;
        } catch (error) {
            // Fallback на localStorage
            const cart = JSON.parse(localStorage.getItem('cart') || '[]');
            const filteredCart = cart.filter(item => item.id !== itemId);
            localStorage.setItem('cart', JSON.stringify(filteredCart));
            return { success: true, cart: filteredCart };
        }
    },

    /**
     * Синхронизация корзины с localStorage
     */
    updateLocalCart(apiResult) {
        if (apiResult && apiResult.cart) {
            localStorage.setItem('cart', JSON.stringify(apiResult.cart));
        }
    },

    /**
     * Получение корзины из localStorage (fallback)
     */
    getCart() {
        return JSON.parse(localStorage.getItem('cart') || '[]');
    },
};

