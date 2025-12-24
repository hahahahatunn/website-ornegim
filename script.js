/* ===================================
   SADECE SEPET KODU KALDI (HTML/CSS ile çalışır)
   =================================== */

let cart = [];

const cartModal = document.getElementById('cart-modal');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');

// Sepet kutusunu açıp kapatır
function toggleCart() {
    if (cartModal.style.display === 'block') {
        cartModal.style.display = 'none';
    } else {
        cartModal.style.display = 'block';
        updateCartDisplay();
    }
}

// Sepete ürün ekler
function addToCart(buttonElement) {
    const itemElement = buttonElement.closest('.menu-item');
    const name = itemElement.dataset.name;
    const price = parseFloat(itemElement.dataset.price);

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name: name, price: price, quantity: 1 });
    }
    updateCartCount();
}

// Sepet simgesindeki toplam ürün sayısını günceller
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Sepet içeriğini HTML'de gösterir ve toplam fiyatı hesaplar
function updateCartDisplay() {
    cartItemsContainer.innerHTML = ''; 
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<li class="empty-message" style="text-align: center; color: #aaa;">Sepetiniz şuan boş.</li>';
    } else {
        cart.forEach((item, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${item.name} (${item.quantity} adet)</span>
                <span>${(item.price * item.quantity).toFixed(2)} TL</span>
                <button class="remove-item-btn" onclick="removeFromCart(${index})">Kaldır</button>
            `;
            cartItemsContainer.appendChild(li);
            total += item.price * item.quantity;
        });
    }

    cartTotalElement.textContent = total.toFixed(2);
}

// Sepetten ürün kaldırır
function removeFromCart(index) {
    cart.splice(index, 1); 
    updateCartCount();
    updateCartDisplay();
}

// Sayfa yüklendiğinde sepeti başlat
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateCartDisplay(); 
});


// Sepet dışına tıklayınca kapatma özelliği
window.onclick = function(event) {
    if (event.target === cartModal) {
        cartModal.style.display = 'none';
    }
}