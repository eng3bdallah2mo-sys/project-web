let cart = JSON.parse(localStorage.getItem('cart')) || [];

const box = document.createElement('div');
box.style.cssText = 'position:fixed; top:10px; right:20px; background:white; color:black; border-radius:10px; box-shadow:0 0 10px gray; text-align:left; z-index:1000;';

const title = document.createElement('div');
title.style.cssText = 'padding:8px 14px; font-weight:bold; cursor:move; user-select:none; touch-action:none;';

const details = document.createElement('div');
details.style.cssText = 'display:none; width:250px; max-height:250px; overflow-y:auto; padding:0 14px 12px;';

box.appendChild(title);
box.appendChild(details);
document.body.appendChild(box);

function showCart() {
    title.textContent = '🛒 Cart (' + cart.length + ')';
    details.innerHTML = '';
    let total = 0;

    cart.forEach(function (item) {
        const line = document.createElement('p');
        line.textContent = item.name + ' - ' + item.price + ' EGP';
        details.appendChild(line);
        total = total + item.price;
    });

    const totalLine = document.createElement('p');
    totalLine.style.fontWeight = 'bold';
    totalLine.textContent = 'Total: ' + total + ' EGP';
    details.appendChild(totalLine);

    const clearButton = document.createElement('button');
    clearButton.textContent = 'Clear cart';
    clearButton.addEventListener('click', function () {
        cart = [];
        saveCart();
    });
    details.appendChild(clearButton);
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    showCart();
}

let dragging = false;
let moved = false;
let startX, startY, offsetX, offsetY;

function moveBox(x, y) {
    const maxX = document.documentElement.clientWidth - box.offsetWidth;
    const maxY = window.innerHeight - box.offsetHeight;
    box.style.left = Math.max(0, Math.min(x, maxX)) + 'px';
    box.style.top = Math.max(0, Math.min(y, maxY)) + 'px';
    box.style.right = 'auto';
}

title.addEventListener('pointerdown', function (event) {
    dragging = true;
    moved = false;
    startX = event.clientX;
    startY = event.clientY;
    offsetX = event.clientX - box.offsetLeft;
    offsetY = event.clientY - box.offsetTop;
    title.setPointerCapture(event.pointerId);
});

title.addEventListener('pointermove', function (event) {
    if (!dragging) return;

    if (Math.abs(event.clientX - startX) > 5 || Math.abs(event.clientY - startY) > 5) {
        moved = true;
    }
    if (moved) {
        moveBox(event.clientX - offsetX, event.clientY - offsetY);
    }
});

title.addEventListener('pointerup', function () {
    dragging = false;

    if (!moved) {
        details.style.display = details.style.display === 'none' ? 'block' : 'none';
        moveBox(box.offsetLeft, box.offsetTop);
    }
});

document.querySelectorAll('.s').forEach(function (product, index) {
    product.querySelector('button').addEventListener('click', function () {
        const name = product.querySelector('h2').textContent.trim() || 'Shoes ' + (index + 1);
        const price = parseInt(product.querySelector('h3').textContent);

        cart.push({ name: name, price: price });
        saveCart();
    });
});

showCart();