// Get all necessary elements
const cartItems = document.querySelectorAll('.cart-item');
const totalElement = document.getElementById('total');

// Function to update the total price
function updateTotal() {
    let total = 0;
    document.querySelectorAll('.cart-item').forEach(item => {
        const price = parseFloat(item.querySelector('.item-price').textContent);
        const quantity = parseInt(item.querySelector('.quantity').textContent);
        total += price * quantity;
    });
    totalElement.textContent = total;
}

// Loop through each cart item to add event listeners
cartItems.forEach(item => {
    const minusBtn = item.querySelector('.minus');
    const plusBtn = item.querySelector('.plus');
    const deleteBtn = item.querySelector('.delete');
    const likeBtn = item.querySelector('.like');
    const quantitySpan = item.querySelector('.quantity');

    // Increase quantity
    plusBtn.addEventListener('click', () => {
        quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
        updateTotal();
    });

    // Decrease quantity (minimum 1)
    minusBtn.addEventListener('click', () => {
        let qty = parseInt(quantitySpan.textContent);
        if (qty > 1) {
            quantitySpan.textContent = qty - 1;
            updateTotal();
        }
    });

    // Delete item
    deleteBtn.addEventListener('click', () => {
        item.remove();
        updateTotal();
    });

    // Like button (toggle heart color)
    likeBtn.addEventListener('click', () => {
        if (likeBtn.style.color === 'red') {
            likeBtn.style.color = 'black';
        } else {
            likeBtn.style.color = 'red';
        }
    });
});

// Initialize total on page load
updateTotal();
