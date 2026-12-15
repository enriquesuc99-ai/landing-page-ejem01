// --- 1. CONFIGURACIÓN DE PRODUCTOS ---
const products = [
    {
        id: 1,
        name: "Saco Negro (80Kg)",
        description: "Arroz con cáscara. Excelente rendimiento.",
        price: 120.00,
        image: "arroz saco negro.png", // Actualizado a .png
        tag: "Cosecha"
    },
    {
        id: 2,
        name: "Saco Blanco (50Kg)",
        description: "Arroz pelado premium. Listo para cocinar.",
        price: 165.00, 
        image: "arroz saco blanco.jpg", // Actualizado a .jpg
        tag: "Premium"
    }
];

// --- 2. CONFIGURACIÓN DE TESTIMONIOS ---
const testimonials = [
    {
        name: "María G.",
        text: "Increíble la calidad. El arroz granea perfecto y rinde un montón en mi cocina. ¡Recomendadísimo!",
        img: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        name: "Carlos R.",
        text: "Llevo el saco blanco para mi restaurante y a mis clientes les encanta la textura. Muy buen producto.",
        img: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        name: "Lucía P.",
        text: "El precio por 50kg está súper a cuenta y te lo llevan rápido. Totalmente satisfechos en casa.",
        img: "https://randomuser.me/api/portraits/women/68.jpg"
    }
];

let cart = [];

// --- 3. RENDERIZADO DE PRODUCTOS ---
const productGrid = document.getElementById('product-grid');

if (productGrid) {
    products.forEach(product => {
        const hasDiscount = product.oldPrice ? true : false;
        
        const cardHTML = `
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 flex flex-col h-full">
                <div class="relative h-48 overflow-hidden group">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover transition duration-500 group-hover:scale-110">
                    ${product.tag ? `<span class="absolute top-3 left-3 bg-palta-dark text-white text-xs font-bold px-3 py-1 rounded-full shadow">${product.tag}</span>` : ''}
                </div>
                
                <div class="p-6 flex flex-col flex-1">
                    <h3 class="text-xl font-bold text-gray-800 mb-1">${product.name}</h3>
                    <p class="text-sm text-gray-500 mb-4 flex-1">${product.description}</p>
                    
                    <div class="flex items-end justify-between mb-4">
                        <div>
                            <span class="text-2xl font-bold text-palta-dark">S/ ${product.price.toFixed(2)}</span>
                        </div>
                        <div class="flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                            <i class="fas fa-check"></i> Stock
                        </div>
                    </div>

                    <div class="flex items-center gap-3">
                        <div class="flex items-center border border-gray-300 rounded-lg">
                            <button onclick="adjustTempQty(${product.id}, -1)" class="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-l-lg">-</button>
                            <input type="number" id="qty-${product.id}" value="1" min="1" class="w-10 text-center text-sm font-bold focus:outline-none" readonly>
                            <button onclick="adjustTempQty(${product.id}, 1)" class="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-r-lg">+</button>
                        </div>
                        <button onclick="addToCart(${product.id})" class="flex-1 bg-palta-light text-white py-2 rounded-lg font-bold hover:bg-palta-dark transition shadow-md flex justify-center items-center gap-2">
                            Agregar <i class="fas fa-cart-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        productGrid.innerHTML += cardHTML;
    });
}

// --- 4. LÓGICA DE TESTIMONIOS ---
const testimonialContainer = document.getElementById('testimonial-container');
let currentTestimonial = 0;

function renderTestimonial() {
    if (!testimonialContainer) return;
    const t = testimonials[currentTestimonial];
    testimonialContainer.innerHTML = `
        <div class="flex items-center gap-4 animate-fade-in w-full">
            <img src="${t.img}" class="w-12 h-12 rounded-full border-2 border-palta-light shadow-sm">
            <div>
                <div class="flex justify-between items-center mb-1">
                    <p class="font-bold text-white text-sm">${t.name}</p>
                    <div class="text-yellow-400 text-xs">⭐⭐⭐⭐⭐</div>
                </div>
                <p class="text-gray-200 text-xs italic leading-snug">"${t.text}"</p>
            </div>
        </div>
    `;
}

function rotateTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    renderTestimonial();
}

if (testimonialContainer) {
    renderTestimonial();
    setInterval(rotateTestimonial, 6000);
}

// --- 5. LÓGICA DEL CARRITO ---
function adjustTempQty(id, change) {
    const input = document.getElementById(`qty-${id}`);
    let val = parseInt(input.value);
    val += change;
    if (val < 1) val = 1;
    input.value = val;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const qtyInput = document.getElementById(`qty-${productId}`);
    const quantity = parseInt(qtyInput.value);

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity: quantity });
    }

    qtyInput.value = 1; 
    updateCartUI();
    toggleCart('open');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    cartCount.innerText = cart.reduce((acc, item) => acc + item.quantity, 0);

    let total = 0;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center text-gray-400 mt-10 animate-fade-in">
                <i class="fas fa-bowl-rice text-4xl mb-3 opacity-30"></i>
                <p>Tu canasta está vacía.</p>
                <button onclick="toggleCart('close'); location.href='#productos'" class="mt-4 text-palta-light font-bold hover:underline">Ir a comprar</button>
            </div>
        `;
    } else {
        cartItemsContainer.innerHTML = '';
        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            cartItemsContainer.innerHTML += `
                <div class="flex items-center gap-4 bg-gray-50 p-3 rounded-lg border border-gray-100 animate-fade-in">
                    <img src="${item.image}" class="w-16 h-16 object-cover rounded-md">
                    <div class="flex-1">
                        <h4 class="text-sm font-bold text-gray-800 line-clamp-1">${item.name}</h4>
                        <p class="text-xs text-gray-500">S/ ${item.price.toFixed(2)} x ${item.quantity}</p>
                        <p class="text-sm font-bold text-palta-dark">S/ ${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <button onclick="removeFromCart(${index})" class="text-red-400 hover:text-red-600 p-2">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            `;
        });
    }

    cartTotal.innerText = `S/ ${total.toFixed(2)}`;
}

function toggleCart(action) {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    if (action === 'open') {
        sidebar.classList.add('open');
        overlay.classList.remove('hidden');
    } else if (action === 'close') {
        sidebar.classList.remove('open');
        overlay.classList.add('hidden');
    } else {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('hidden');
    }
}

function checkoutWhatsApp() {
    if (cart.length === 0) return alert("Agrega productos primero");

    let message = "Hola Mercadoclick, deseo hacer un pedido de arroz:%0A%0A";
    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        message += `▪ ${item.quantity} x ${item.name} (S/ ${subtotal.toFixed(2)})%0A`;
    });

    message += `%0A*Total a Pagar: S/ ${total.toFixed(2)}*`;
    message += `%0A%0APago con Yape/Plin. ¿Cómo procedemos?`;

    const phoneNumber = "51935966284"; 
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// --- 6. BACKGROUND SLIDER LOGIC ---
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function nextSlide() {
    if (slides.length > 0) {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
}

setInterval(nextSlide, 5000);