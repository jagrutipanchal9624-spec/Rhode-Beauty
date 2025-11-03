document.addEventListener('DOMContentLoaded', () => {

    const cartItemsContainer = document.querySelector('.cart-items');
    const subtotalElement = document.getElementById('subtotal-price');
    const shippingElement = document.getElementById('shipping-price');
    const totalElement = document.getElementById('total-price');
    const taxRate = 0.05; // 5% tax

    // Function to update the cart summary
    function updateCartSummary() {
        let subtotal = 0;
        document.querySelectorAll('.cart-item').forEach(item => {
            const price = parseFloat(item.dataset.price);
            const quantity = parseInt(item.querySelector('.quantity-value').textContent);
            subtotal += price * quantity;
        });

        const shipping = parseFloat(shippingElement.textContent.replace('$', ''));
        const tax = subtotal * taxRate;
        const total = subtotal + shipping + tax;

        subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
        document.getElementById('tax-price').textContent = `$${tax.toFixed(2)}`;
        totalElement.textContent = `$${total.toFixed(2)}`;
    }

    // Initial calculation when the page loads
    updateCartSummary();

    // Event listener for all button clicks within the cart
    cartItemsContainer.addEventListener('click', (event) => {
        const target = event.target;
        
        // Handle quantity changes
        if (target.classList.contains('quantity-btn')) {
            const item = target.closest('.cart-item');
            const quantityElement = item.querySelector('.quantity-value');
            let quantity = parseInt(quantityElement.textContent);

            if (target.classList.contains('plus')) {
                quantity++;
            } else if (target.classList.contains('minus') && quantity > 1) {
                quantity--;
            }

            quantityElement.textContent = quantity;
            updateCartSummary();
        }

        // Handle item removal
        if (target.classList.contains('remove-item')) {
            const item = target.closest('.cart-item');
            item.remove();
            updateCartSummary();
        }
    });

    // Handle promo code application (basic example)
    const applyPromoBtn = document.getElementById('apply-promo');
    applyPromoBtn.addEventListener('click', () => {
        const promoCodeInput = document.getElementById('promo-code');
        const code = promoCodeInput.value.trim().toLowerCase();
        
        // This is a simple mock-up. In a real scenario, you'd
        // validate this with a backend service.
        if (code === 'rhode10') {
            alert('Promo code "Rhode10" applied! You would now see a discount.');
            // You would add logic here to deduct a percentage or fixed amount from the total
        } else {
            alert('Invalid promo code.');
        }
    });

});