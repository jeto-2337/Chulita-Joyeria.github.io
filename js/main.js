// Funcionalidad del carrito de compras
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 DOM cargado - Inicializando Chulita Joyería');
    
    // ========== CONFIGURACIÓN INICIAL ==========
    let cart = [];
    
    // Elementos del DOM - con verificación segura
    const elements = {
        cartToggle: document.getElementById('cart-toggle'),
        cartSidebar: document.getElementById('cart-sidebar'),
        closeCart: document.getElementById('close-cart'),
        cartItems: document.getElementById('cart-items'),
        cartTotal: document.getElementById('cart-total'),
        checkoutBtn: document.getElementById('checkout-btn'),
        cartCount: document.querySelector('.cart-count')
    };
    
    // ========== MODAL DE MÉTODO DE PAGO ==========
    function initPaymentModal() {
        console.log('💳 Inicializando modal de pago...');
        
        // Crear modal de pago si no existe
        if (!document.getElementById('payment-modal')) {
            const paymentModal = document.createElement('div');
            paymentModal.id = 'payment-modal';
            paymentModal.className = 'modal';
            paymentModal.innerHTML = `
                <div class="modal-content payment-modal-content">
                    <div class="modal-header">
                        <h3>Método de Pago</h3>
                        <button class="close-modal" id="close-payment">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="payment-methods">
                            <div class="payment-method selected" data-method="card">
                                <div class="method-icon">
                                    <i class="fas fa-credit-card"></i>
                                </div>
                                <div class="method-info">
                                    <h4>Tarjeta de Crédito/Débito</h4>
                                    <p>Pago seguro con tarjeta</p>
                                </div>
                                <div class="method-check">
                                    <i class="fas fa-check"></i>
                                </div>
                            </div>
                            
                            <div class="payment-method" data-method="paypal">
                                <div class="method-icon">
                                    <i class="fab fa-paypal"></i>
                                </div>
                                <div class="method-info">
                                    <h4>PayPal</h4>
                                    <p>Pago rápido y seguro</p>
                                </div>
                                <div class="method-check">
                                    <i class="fas fa-check"></i>
                                </div>
                            </div>
                            
                            <div class="payment-method" data-method="oxxo">
                                <div class="method-icon">
                                    <i class="fas fa-store"></i>
                                </div>
                                <div class="method-info">
                                    <h4>Pago en OXXO</h4>
                                    <p>Paga en efectivo</p>
                                </div>
                                <div class="method-check">
                                    <i class="fas fa-check"></i>
                                </div>
                            </div>
                            
                            <div class="payment-method" data-method="transfer">
                                <div class="method-icon">
                                    <i class="fas fa-university"></i>
                                </div>
                                <div class="method-info">
                                    <h4>Transferencia Bancaria</h4>
                                    <p>Transferencia interbancaria</p>
                                </div>
                                <div class="method-check">
                                    <i class="fas fa-check"></i>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Formulario de Tarjeta -->
                        <div class="payment-form" id="card-payment-form">
                            <h4>Información de la Tarjeta</h4>
                            <div class="form-group">
                                <label for="card-number">Número de Tarjeta</label>
                                <input type="text" id="card-number" placeholder="1234 5678 9012 3456" maxlength="19">
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="card-name">Nombre en la Tarjeta</label>
                                    <input type="text" id="card-name" placeholder="JUAN PEREZ">
                                </div>
                                <div class="form-group">
                                    <label for="card-expiry">Fecha de Expiración</label>
                                    <input type="text" id="card-expiry" placeholder="MM/AA" maxlength="5">
                                </div>
                                <div class="form-group">
                                    <label for="card-cvv">CVV</label>
                                    <input type="text" id="card-cvv" placeholder="123" maxlength="3">
                                </div>
                            </div>
                        </div>
                        
                        <!-- Resumen del Pedido -->
                        <div class="order-summary">
                            <h4>Resumen del Pedido</h4>
                            <div class="summary-items" id="payment-summary-items">
                                <!-- Los productos se cargarán aquí -->
                            </div>
                            <div class="summary-totals">
                                <div class="summary-row">
                                    <span>Subtotal:</span>
                                    <span id="payment-subtotal">$0.00</span>
                                </div>
                                <div class="summary-row">
                                    <span>Envío:</span>
                                    <span id="payment-shipping">$0.00</span>
                                </div>
                                <div class="summary-row total">
                                    <span>Total:</span>
                                    <span id="payment-total">$0.00</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" id="cancel-payment">Cancelar</button>
                        <button class="btn btn-primary" id="confirm-payment">Pagar Ahora</button>
                    </div>
                </div>
            `;
            document.body.appendChild(paymentModal);
            
            // Configurar eventos del modal de pago
            setupPaymentEvents();
        }
    }
    
    function setupPaymentEvents() {
        const paymentModal = document.getElementById('payment-modal');
        const closePayment = document.getElementById('close-payment');
        const cancelPayment = document.getElementById('cancel-payment');
        const confirmPayment = document.getElementById('confirm-payment');
        const paymentMethods = document.querySelectorAll('.payment-method');
        
        // Métodos de pago
        paymentMethods.forEach(method => {
            method.addEventListener('click', function() {
                paymentMethods.forEach(m => m.classList.remove('selected'));
                this.classList.add('selected');
                
                // Mostrar/ocultar formulario de tarjeta
                const cardForm = document.getElementById('card-payment-form');
                if (cardForm) {
                    cardForm.style.display = this.dataset.method === 'card' ? 'block' : 'none';
                }
            });
        });
        
        // Formatear número de tarjeta
        const cardNumber = document.getElementById('card-number');
        if (cardNumber) {
            cardNumber.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                let formattedValue = '';
                
                for (let i = 0; i < value.length; i++) {
                    if (i > 0 && i % 4 === 0) {
                        formattedValue += ' ';
                    }
                    formattedValue += value[i];
                }
                
                e.target.value = formattedValue;
            });
        }
        
        // Formatear fecha de expiración
        const cardExpiry = document.getElementById('card-expiry');
        if (cardExpiry) {
            cardExpiry.addEventListener('input', function(e) {
                let value = e.target.value.replace(/[^0-9]/g, '');
                if (value.length >= 2) {
                    value = value.substring(0, 2) + '/' + value.substring(2, 4);
                }
                e.target.value = value;
            });
        }
        
        // Cerrar modal
        if (closePayment) {
            closePayment.addEventListener('click', closePaymentModal);
        }
        
        if (cancelPayment) {
            cancelPayment.addEventListener('click', closePaymentModal);
        }
        
        // Confirmar pago
        if (confirmPayment) {
            confirmPayment.addEventListener('click', processPayment);
        }
        
        // Cerrar al hacer clic fuera
        if (paymentModal) {
            paymentModal.addEventListener('click', function(e) {
                if (e.target === paymentModal) {
                    closePaymentModal();
                }
            });
        }
    }
    
    function openPaymentModal() {
        console.log('💳 Abriendo modal de pago...');
        const paymentModal = document.getElementById('payment-modal');
        if (paymentModal) {
            updatePaymentSummary();
            paymentModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closePaymentModal() {
        console.log('🚪 Cerrando modal de pago...');
        const paymentModal = document.getElementById('payment-modal');
        if (paymentModal) {
            paymentModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    function updatePaymentSummary() {
        const summaryItems = document.getElementById('payment-summary-items');
        const subtotalElement = document.getElementById('payment-subtotal');
        const shippingElement = document.getElementById('payment-shipping');
        const totalElement = document.getElementById('payment-total');
        
        if (!summaryItems) return;
        
        let subtotal = 0;
        summaryItems.innerHTML = '';
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            const itemElement = document.createElement('div');
            itemElement.className = 'summary-item';
            itemElement.innerHTML = `
                <span>${item.name} x${item.quantity}</span>
                <span>$${itemTotal.toFixed(2)}</span>
            `;
            summaryItems.appendChild(itemElement);
        });
        
        const shipping = subtotal >= 500 ? 0 : 50; // Envío gratis sobre $500
        const total = subtotal + shipping;
        
        if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
        if (shippingElement) shippingElement.textContent = shipping === 0 ? 'GRATIS' : `$${shipping.toFixed(2)}`;
        if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
    }
    
    function processPayment() {
        console.log('🔄 Procesando pago...');
        
        const selectedMethod = document.querySelector('.payment-method.selected');
        if (!selectedMethod) {
            alert('❌ Por favor selecciona un método de pago.');
            return;
        }
        
        const method = selectedMethod.dataset.method;
        
        // Validar datos de tarjeta si es necesario
        if (method === 'card') {
            if (!validateCardPayment()) {
                return;
            }
        }
        
        // Mostrar loading
        const confirmBtn = document.getElementById('confirm-payment');
        const originalText = confirmBtn.innerHTML;
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
        confirmBtn.disabled = true;
        
        // Simular procesamiento de pago
        setTimeout(() => {
            confirmBtn.innerHTML = originalText;
            confirmBtn.disabled = false;
            
            // Mostrar confirmación
            showPaymentConfirmation(method);
        }, 2000);
    }
    
    function validateCardPayment() {
        const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
        const cardName = document.getElementById('card-name').value;
        const cardExpiry = document.getElementById('card-expiry').value;
        const cardCvv = document.getElementById('card-cvv').value;
        
        if (!cardNumber || !cardName || !cardExpiry || !cardCvv) {
            alert('❌ Por favor completa todos los campos de la tarjeta.');
            return false;
        }
        
        if (cardNumber.replace(/\s/g, '').length !== 16) {
            alert('❌ El número de tarjeta debe tener 16 dígitos.');
            return false;
        }
        
        if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
            alert('❌ La fecha de expiración debe tener el formato MM/AA.');
            return false;
        }
        
        if (cardCvv.length !== 3) {
            alert('❌ El CVV debe tener 3 dígitos.');
            return false;
        }
        
        return true;
    }
    
    function showPaymentConfirmation(method) {
        const paymentModal = document.getElementById('payment-modal');
        if (!paymentModal) return;
        
        const modalBody = paymentModal.querySelector('.modal-body');
        const modalFooter = paymentModal.querySelector('.modal-footer');
        
        modalBody.innerHTML = `
            <div class="payment-success">
                <div class="success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h3>¡Pago Exitoso!</h3>
                <p>Tu pedido ha sido procesado correctamente.</p>
                <div class="payment-details">
                    <p><strong>Método de pago:</strong> ${getPaymentMethodText(method)}</p>
                    <p><strong>Total:</strong> ${document.getElementById('payment-total').textContent}</p>
                    <p><strong>Número de pedido:</strong> CH${Date.now().toString().slice(-8)}</p>
                </div>
                <p class="success-message">
                    Recibirás un correo de confirmación shortly. Tu pedido será enviado en 24-48 horas.
                </p>
            </div>
        `;
        
        modalFooter.innerHTML = `
            <button class="btn btn-primary" id="finish-payment">Continuar Comprando</button>
        `;
        
        document.getElementById('finish-payment').addEventListener('click', function() {
            closePaymentModal();
            clearCart();
            if (elements.cartSidebar) {
                elements.cartSidebar.classList.remove('active');
            }
        });
    }
    
    function getPaymentMethodText(method) {
        const methods = {
            'card': 'Tarjeta de Crédito/Débito',
            'paypal': 'PayPal',
            'oxxo': 'Pago en OXXO',
            'transfer': 'Transferencia Bancaria'
        };
        return methods[method] || method;
    }
    
    // ========== CARRITO DE COMPRAS ==========
    function updateCart() {
        if (elements.cartItems) {
            elements.cartItems.innerHTML = '';
        }
        
        let total = 0;
        let itemCount = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            itemCount += item.quantity;
            
            if (elements.cartItems) {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                            <input type="text" class="quantity-input" value="${item.quantity}" readonly>
                            <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                            <button class="remove-item" onclick="removeFromCart(${item.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
                elements.cartItems.appendChild(cartItem);
            }
        });
        
        // Actualizar UI
        if (elements.cartTotal) {
            elements.cartTotal.textContent = `$${total.toFixed(2)}`;
        }
        if (elements.cartCount) {
            elements.cartCount.textContent = itemCount;
        }
        
        // Mostrar mensaje si el carrito está vacío
        if (elements.cartItems && cart.length === 0) {
            elements.cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        }
    }
    
    // Funciones globales del carrito
    window.addToCart = function(product) {
        console.log('🛒 Agregando producto al carrito:', product.name);
        
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        updateCart();
        
        // Mostrar sidebar del carrito si existe
        if (elements.cartSidebar) {
            elements.cartSidebar.classList.add('active');
        }
        
        // Mostrar notificación
        showNotification(`${product.name} agregado al carrito`);
    };
    
    window.increaseQuantity = function(productId) {
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity += 1;
            updateCart();
        }
    };
    
    window.decreaseQuantity = function(productId) {
        const item = cart.find(item => item.id === productId);
        if (item && item.quantity > 1) {
            item.quantity -= 1;
            updateCart();
        }
    };
    
    window.removeFromCart = function(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    };
    
    function clearCart() {
        cart = [];
        updateCart();
    }
    
    function showNotification(message) {
        // Crear notificación toast
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerHTML = `
            <div class="toast-content">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            </div>
        `;
        document.body.appendChild(toast);
        
        // Mostrar toast
        setTimeout(() => toast.classList.add('show'), 100);
        
        // Ocultar después de 3 segundos
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    // Eventos del carrito
    if (elements.cartToggle && elements.cartSidebar) {
        elements.cartToggle.addEventListener('click', function() {
            elements.cartSidebar.classList.toggle('active');
        });
    }
    
    if (elements.closeCart && elements.cartSidebar) {
        elements.closeCart.addEventListener('click', function() {
            elements.cartSidebar.classList.remove('active');
        });
    }
    
    // Checkout button
    if (elements.checkoutBtn) {
        elements.checkoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('💰 BOTÓN CHECKOUT CLICKEADO');
            
            if (cart.length === 0) {
                alert('Tu carrito está vacío');
                return;
            }
            
            // Abrir modal de pago en lugar de alerta
            openPaymentModal();
        });
    }
    
    // ========== INICIALIZACIÓN ==========
    console.log('🎯 INICIANDO CONFIGURACIÓN COMPLETA...');
    
    // Inicializar modal de pago
    initPaymentModal();
    
    // Inicializar carrito
    updateCart();
    
    console.log('🎉 CONFIGURACIÓN COMPLETADA CORRECTAMENTE');
});

// Estilos para el modal de pago y notificaciones
const paymentStyles = `
    /* Modal de Pago */
    .modal {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .modal.active {
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 1;
    }
    
    .payment-modal-content {
        background: white;
        border-radius: 15px;
        width: 90%;
        max-width: 500px;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }
    
    .modal-header {
        padding: 20px;
        border-bottom: 1px solid #eee;
        display: flex;
        justify-content: between;
        align-items: center;
    }
    
    .modal-header h3 {
        margin: 0;
        color: #333;
    }
    
    .close-modal {
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #666;
    }
    
    .modal-body {
        padding: 20px;
    }
    
    .modal-footer {
        padding: 20px;
        border-top: 1px solid #eee;
        display: flex;
        gap: 10px;
        justify-content: flex-end;
    }
    
    /* Métodos de Pago */
    .payment-methods {
        margin-bottom: 20px;
    }
    
    .payment-method {
        display: flex;
        align-items: center;
        padding: 15px;
        border: 2px solid #eee;
        border-radius: 10px;
        margin-bottom: 10px;
        cursor: pointer;
        transition: all 0.3s;
    }
    
    .payment-method:hover {
        border-color: #d4af37;
    }
    
    .payment-method.selected {
        border-color: #d4af37;
        background-color: #fffdf5;
    }
    
    .method-icon {
        width: 40px;
        height: 40px;
        background: #f8f9fa;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 15px;
        color: #d4af37;
        font-size: 18px;
    }
    
    .method-info {
        flex: 1;
    }
    
    .method-info h4 {
        margin: 0 0 5px 0;
        color: #333;
    }
    
    .method-info p {
        margin: 0;
        color: #666;
        font-size: 0.9rem;
    }
    
    .method-check {
        color: #d4af37;
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .payment-method.selected .method-check {
        opacity: 1;
    }
    
    /* Formulario de Tarjeta */
    .payment-form {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 10px;
        margin-bottom: 20px;
        display: none;
    }
    
    .payment-form h4 {
        margin-top: 0;
        margin-bottom: 15px;
        color: #333;
    }
    
    .form-group {
        margin-bottom: 15px;
    }
    
    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 10px;
    }
    
    .form-group label {
        display: block;
        margin-bottom: 5px;
        color: #333;
        font-weight: 500;
    }
    
    .form-group input {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 5px;
        font-size: 14px;
    }
    
    .form-group input:focus {
        outline: none;
        border-color: #d4af37;
    }
    
    /* Resumen del Pedido */
    .order-summary {
        background: #f8f9fa;
        padding: 15px;
        border-radius: 10px;
    }
    
    .order-summary h4 {
        margin-top: 0;
        margin-bottom: 15px;
        color: #333;
    }
    
    .summary-items {
        margin-bottom: 15px;
    }
    
    .summary-item {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;
        font-size: 0.9rem;
    }
    
    .summary-totals {
        border-top: 1px solid #ddd;
        padding-top: 15px;
    }
    
    .summary-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;
    }
    
    .summary-row.total {
        font-weight: bold;
        font-size: 1.1rem;
        color: #d4af37;
        border-top: 1px solid #ddd;
        padding-top: 8px;
        margin-top: 8px;
    }
    
    /* Confirmación de Pago */
    .payment-success {
        text-align: center;
        padding: 20px 0;
    }
    
    .success-icon {
        font-size: 60px;
        color: #28a745;
        margin-bottom: 20px;
    }
    
    .payment-success h3 {
        color: #28a745;
        margin-bottom: 10px;
    }
    
    .payment-details {
        background: #f8f9fa;
        padding: 15px;
        border-radius: 8px;
        margin: 20px 0;
        text-align: left;
    }
    
    .success-message {
        color: #666;
        font-size: 0.9rem;
    }
    
    /* Notificaciones Toast */
    .toast-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        transform: translateX(400px);
        transition: transform 0.3s;
        z-index: 1001;
    }
    
    .toast-notification.show {
        transform: translateX(0);
    }
    
    .toast-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    /* Botones */
    .btn {
        padding: 12px 24px;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 500;
        transition: all 0.3s;
    }
    
    .btn-primary {
        background: #d4af37;
        color: white;
    }
    
    .btn-primary:hover {
        background: #b8941f;
    }
    
    .btn-secondary {
        background: #6c757d;
        color: white;
    }
    
    .btn-secondary:hover {
        background: #545b62;
    }
    
    @media (max-width: 768px) {
        .payment-modal-content {
            width: 95%;
            margin: 20px;
        }
        
        .form-row {
            grid-template-columns: 1fr;
        }
        
        .modal-footer {
            flex-direction: column;
        }
        
        .btn {
            width: 100%;
        }
    }
`;

// Agregar estilos al documento
document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('#payment-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'payment-styles';
        styleSheet.textContent = paymentStyles;
        document.head.appendChild(styleSheet);
    }
});