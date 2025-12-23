let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    document.getElementById('cart-count').textContent = cart.length;
    updateCart();
    alert(name + ' დაემატა კალათაში!');
}

function updateCart() {
    const items = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    items.innerHTML = '';
    cart.forEach((item, index) => {
        items.innerHTML += `
            <p>
                ${item.name} - ${item.price} ₾ 
                <button onclick="removeFromCart(${index})" style="background:red; color:white; border:none; padding:10px 20px; border-radius:10px; margin-left:20px; cursor:pointer;">წაშლა</button>
            </p>
        `;
    });
    totalPrice.textContent = total + ' ₾';
}

function removeFromCart(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    document.getElementById('cart-count').textContent = cart.length;
    updateCart();
}

function order() {
    if (cart.length === 0) {
        alert('კალათა ცარიელია!');
    } else {
        alert('შეკვეთა წარმატებით გაიგზავნა! სულ: ' + total + ' ₾');
        cart = [];
        total = 0;
        document.getElementById('cart-count').textContent = '0';
        updateCart();
    }
}