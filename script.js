let cart = JSON.parse(localStorage.getItem('NAWARAJ_CART')) || [];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Listen for Add to Cart clicks
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const button = e.target;
            const name = button.getAttribute('data-name');
            const price = parseInt(button.getAttribute('data-price'));
            const card = button.closest('.card');
            const image = card.querySelector('img').src;

            // 2. Add item to cart array
            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, image, quantity: 1 });
            }

            // 3. Save and update badge
            localStorage.setItem('NAWARAJ_CART', JSON.stringify(cart));
            updateBadge();

            // 4. Show the "Go to Cart" option popup
            showCartPopup(name);
        }
    });
});

function updateBadge() {
    const badge = document.getElementById('cartCount');
    if (badge) {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        badge.innerText = totalItems;
    }
}

function showCartPopup(productName) {
    const oldPopup = document.querySelector('.cart-popup');
    if (oldPopup) oldPopup.remove();

    const popup = document.createElement('div');
    popup.className = 'cart-popup';
    popup.innerHTML = `
        <div class="popup-content">
            <p><strong>${productName}</strong> added to cart!</p>
            <div class="popup-btns">
                <button onclick="this.closest('.cart-popup').remove()">Keep Shopping</button>
                <a href="cart.html" class="view-cart-btn">Go to Cart</a>
            </div>
        </div>
    `;
    document.body.appendChild(popup);

    setTimeout(() => { if (popup) popup.remove(); }, 5000);
}


