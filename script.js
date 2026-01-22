function showCartPopup(productName) {
    const oldPopup = document.querySelector('.cart-popup');
    if (oldPopup) oldPopup.remove();

    const popup = document.createElement('div');
    popup.className = 'cart-popup';

    popup.innerHTML =
        '<div class="popup-content">' +
            '<p><strong>' + productName + '</strong> added to cart!</p>' +
            '<div class="popup-btns">' +
                '<button class="keep-shopping">Keep Shopping</button>' +
                '<a href="cart.html" class="view-cart-btn">Go to Cart</a>' +
            '</div>' +
        '</div>';

    document.body.appendChild(popup);

    // Handle button click properly
    popup.querySelector('.keep-shopping').addEventListener('click', function () {
        popup.remove();
    });

    setTimeout(function () {
        if (popup) popup.remove();
    }, 5000);
}
