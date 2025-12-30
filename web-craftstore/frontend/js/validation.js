// Валидация форм

const Validation = {
    /**
     * Валидация email
     */
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    /**
     * Валидация телефона (российский формат)
     */
    validatePhone(phone) {
        const phoneRegex = /^(\+7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    },

    /**
     * Валидация обязательного поля
     */
    validateRequired(value) {
        return value.trim().length > 0;
    },

    /**
     * Показать ошибку валидации
     */
    showError(input, message) {
        input.classList.add('error');
        const errorSpan = input.parentElement.querySelector('.error-message');
        if (errorSpan) {
            errorSpan.textContent = message;
        }
    },

    /**
     * Убрать ошибку валидации
     */
    clearError(input) {
        input.classList.remove('error');
        const errorSpan = input.parentElement.querySelector('.error-message');
        if (errorSpan) {
            errorSpan.textContent = '';
        }
    },

    /**
     * Валидация контактной формы
     */
    validateContactForm(form) {
        let isValid = true;
        const nameInput = form.querySelector('#contact-name');
        const emailInput = form.querySelector('#contact-email');
        const phoneInput = form.querySelector('#contact-phone');
        const messageInput = form.querySelector('#contact-message');

        // Валидация имени
        if (!this.validateRequired(nameInput.value)) {
            this.showError(nameInput, 'Имя обязательно для заполнения');
            isValid = false;
        } else {
            this.clearError(nameInput);
        }

        // Валидация email
        if (!this.validateRequired(emailInput.value)) {
            this.showError(emailInput, 'Email обязателен для заполнения');
            isValid = false;
        } else if (!this.validateEmail(emailInput.value)) {
            this.showError(emailInput, 'Введите корректный email');
            isValid = false;
        } else {
            this.clearError(emailInput);
        }

        // Валидация телефона (необязательное поле, но если заполнено - проверяем)
        if (phoneInput.value && !this.validatePhone(phoneInput.value)) {
            this.showError(phoneInput, 'Введите корректный номер телефона');
            isValid = false;
        } else {
            this.clearError(phoneInput);
        }

        // Валидация сообщения
        if (!this.validateRequired(messageInput.value)) {
            this.showError(messageInput, 'Сообщение обязательно для заполнения');
            isValid = false;
        } else if (messageInput.value.trim().length < 10) {
            this.showError(messageInput, 'Сообщение должно содержать минимум 10 символов');
            isValid = false;
        } else {
            this.clearError(messageInput);
        }

        return isValid;
    },

    /**
     * Валидация формы оформления заказа
     */
    validateCheckoutForm(form) {
        let isValid = true;
        const nameInput = form.querySelector('#name');
        const emailInput = form.querySelector('#email');
        const phoneInput = form.querySelector('#phone');
        const addressInput = form.querySelector('#address');

        // Валидация имени
        if (!this.validateRequired(nameInput.value)) {
            this.showError(nameInput, 'Имя обязательно для заполнения');
            isValid = false;
        } else {
            this.clearError(nameInput);
        }

        // Валидация email
        if (!this.validateRequired(emailInput.value)) {
            this.showError(emailInput, 'Email обязателен для заполнения');
            isValid = false;
        } else if (!this.validateEmail(emailInput.value)) {
            this.showError(emailInput, 'Введите корректный email');
            isValid = false;
        } else {
            this.clearError(emailInput);
        }

        // Валидация телефона
        if (!this.validateRequired(phoneInput.value)) {
            this.showError(phoneInput, 'Телефон обязателен для заполнения');
            isValid = false;
        } else if (!this.validatePhone(phoneInput.value)) {
            this.showError(phoneInput, 'Введите корректный номер телефона');
            isValid = false;
        } else {
            this.clearError(phoneInput);
        }

        // Валидация адреса
        if (!this.validateRequired(addressInput.value)) {
            this.showError(addressInput, 'Адрес обязателен для заполнения');
            isValid = false;
        } else if (addressInput.value.trim().length < 10) {
            this.showError(addressInput, 'Адрес должен содержать минимум 10 символов');
            isValid = false;
        } else {
            this.clearError(addressInput);
        }

        return isValid;
    },

    /**
     * Очистка всех ошибок в форме
     */
    clearAllErrors(form) {
        const errorInputs = form.querySelectorAll('.error');
        errorInputs.forEach(input => this.clearError(input));
    },
};

