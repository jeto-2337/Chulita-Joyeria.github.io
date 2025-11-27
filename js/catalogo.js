// Funcionalidad específica para la página de catálogo
document.addEventListener('DOMContentLoaded', function() {
    console.log('🛍️ Inicializando página de catálogo...');
    
    const productsGrid = document.getElementById('products-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Verificar que los elementos existen
    if (!productsGrid) {
        console.log('❌ productsGrid no encontrado');
        return;
    }
    
    // Base de datos de productos (en caso de que no esté en main.js)
    if (!window.products) {
        window.products = [
            {
                id: 1,
                name: "Collar Elegance Dorado",
                price: 299.99,
                image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                category: "collares"
            },
            {
                id: 2,
                name: "Pulsera Brillante Plata",
                price: 159.99,
                image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                category: "pulseras"
            },
            {
                id: 3,
                name: "Anillo Diamante Clásico",
                price: 399.99,
                image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                category: "anillos"
            },
            {
                id: 4,
                name: "Aretes Perlas Elegantes",
                price: 199.99,
                image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                category: "aretes"
            },
            {
                id: 5,
                name: "Set Completo Oro Rosa",
                price: 699.99,
                image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                category: "sets"
            },
            {
                id: 6,
                name: "Collar Corazón Plata",
                price: 229.99,
                image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                category: "collares"
            },
            {
                id: 7,
                name: "Pulsera Charm Dorada",
                price: 179.99,
                image: "https://images.unsplash.com/photo-1588444650700-6c7f0c89d36b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                category: "pulseras"
            },
            {
                id: 8,
                name: "Anillo Solitario Brillante",
                price: 459.99,
                image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                category: "anillos"
            }
        ];
    }
    
    // Cargar productos
    function loadProducts(filter = 'all') {
        console.log('📦 Cargando productos con filtro:', filter);
        productsGrid.innerHTML = '';
        
        // Verificar que window.products existe
        if (!window.products || !Array.isArray(window.products)) {
            console.error('❌ No se encontraron productos');
            productsGrid.innerHTML = '<p class="no-products">No hay productos disponibles en este momento.</p>';
            return;
        }
        
        const filteredProducts = filter === 'all' 
            ? window.products 
            : window.products.filter(product => product.category === filter);
        
        if (filteredProducts.length === 0) {
            productsGrid.innerHTML = '<p class="no-products">No hay productos en esta categoría.</p>';
            return;
        }
        
        filteredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <div class="product-overlay">
                        <button class="btn btn-primary add-to-cart-btn" 
                                data-product='${JSON.stringify(product).replace(/'/g, "&apos;")}'>
                            Agregar al Carrito
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <p>${getProductDescription(product.category)}</p>
                </div>
            `;
            
            productsGrid.appendChild(productCard);
        });
        
        // Agregar event listeners a los botones de carrito
        setTimeout(() => {
            document.querySelectorAll('.add-to-cart-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const productData = JSON.parse(this.getAttribute('data-product').replace(/&apos;/g, "'"));
                    addToCart(productData);
                });
            });
        }, 100);
        
        console.log('✅ Productos cargados:', filteredProducts.length);
    }
    
    // Función segura para agregar al carrito
    function addToCart(product) {
        console.log('🛒 Intentando agregar producto:', product.name);
        
        // Verificar si la función global addToCart existe
        if (typeof window.addToCart === 'function') {
            window.addToCart(product);
        } else {
            console.error('❌ Función addToCart no disponible');
            // Mostrar mensaje alternativo
            alert(`✅ ${product.name} agregado al carrito\nPrecio: $${product.price.toFixed(2)}`);
        }
    }
    
    // Obtener descripción según categoría
    function getProductDescription(category) {
        const descriptions = {
            'collares': 'Collar elegante que realza tu belleza natural. Perfecto para ocasiones especiales.',
            'pulseras': 'Pulsera delicada que complementa cualquier outfit. Ideal para uso diario.',
            'anillos': 'Anillo con diseño único que destaca la belleza de tus manos.',
            'aretes': 'Aretes que iluminan tu rostro. Ligeros y cómodos de usar.',
            'sets': 'Set completo que combina perfectamente. Elegancia en cada pieza.'
        };
        
        return descriptions[category] || 'Pieza única de alta calidad. Diseño exclusivo de Chulita Joyería.';
    }
    
    // Filtros
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remover clase active de todos los botones
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Agregar clase active al botón clickeado
                this.classList.add('active');
                
                // Filtrar productos
                const filter = this.getAttribute('data-filter');
                loadProducts(filter);
                
                // Actualizar URL sin recargar
                const url = new URL(window.location);
                if (filter === 'all') {
                    url.searchParams.delete('category');
                } else {
                    url.searchParams.set('category', filter);
                }
                window.history.pushState({}, '', url);
            });
        });
        console.log('✅ Filtros configurados');
    }
    
    // Cargar todos los productos al inicio
    loadProducts();
    
    // Verificar si hay un filtro en la URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    
    if (categoryParam && filterButtons.length > 0) {
        const correspondingButton = document.querySelector(`.filter-btn[data-filter="${categoryParam}"]`);
        if (correspondingButton) {
            correspondingButton.click();
        }
    }
    
    console.log('🎉 Catálogo inicializado correctamente');
});

// Estilos adicionales para la página de catálogo
const catalogStyles = `
    .catalog-hero {
        background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
                    url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');
        background-size: cover;
        background-position: center;
        height: 60vh;
        display: flex;
        align-items: center;
    }
    
    .filters {
        padding: 30px 0;
        background-color: #f8f9fa;
    }
    
    .filter-buttons {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 10px;
    }
    
    .filter-btn {
        padding: 10px 20px;
        background-color: white;
        border: 2px solid #d4af37;
        color: #d4af37;
        border-radius: 30px;
        cursor: pointer;
        transition: all 0.3s;
        font-weight: 500;
    }
    
    .filter-btn.active,
    .filter-btn:hover {
        background-color: #d4af37;
        color: white;
    }
    
    .products {
        padding: 50px 0;
    }
    
    .products-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 30px;
    }
    
    .product-card {
        background-color: white;
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        transition: transform 0.3s;
    }
    
    .product-card:hover {
        transform: translateY(-5px);
    }
    
    .product-image {
        position: relative;
        height: 250px;
        overflow: hidden;
    }
    
    .product-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s;
    }
    
    .product-card:hover .product-image img {
        transform: scale(1.1);
    }
    
    .product-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .product-card:hover .product-overlay {
        opacity: 1;
    }
    
    .product-info {
        padding: 20px;
    }
    
    .product-info h3 {
        margin-bottom: 10px;
        font-size: 1.2rem;
        color: #333;
    }
    
    .product-price {
        color: #d4af37;
        font-weight: 600;
        font-size: 1.1rem;
        margin-bottom: 10px;
    }
    
    .product-info p {
        color: #666;
        font-size: 0.9rem;
        line-height: 1.4;
    }
    
    .no-products {
        text-align: center;
        grid-column: 1 / -1;
        padding: 40px;
        color: #666;
        font-size: 1.1rem;
    }
    
    .add-to-cart-btn {
        background: #d4af37;
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 500;
        transition: background 0.3s;
    }
    
    .add-to-cart-btn:hover {
        background: #b8941f;
    }
    
    @media (max-width: 768px) {
        .filter-buttons {
            justify-content: flex-start;
            overflow-x: auto;
            padding-bottom: 10px;
        }
        
        .products-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 20px;
        }
        
        .catalog-hero {
            height: 50vh;
        }
        
        .product-image {
            height: 200px;
        }
    }
    
    @media (max-width: 480px) {
        .products-grid {
            grid-template-columns: 1fr;
        }
        
        .filter-btn {
            padding: 8px 16px;
            font-size: 0.9rem;
        }
    }
`;

// Agregar estilos al documento
document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('#catalog-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'catalog-styles';
        styleSheet.textContent = catalogStyles;
        document.head.appendChild(styleSheet);
    }
});