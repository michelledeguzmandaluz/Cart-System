const cartGrid = document.getElementById('cart-grid');
const totalEl = document.getElementById('cart-total');
const emptyMsg = document.getElementById('empty-cart-msg');
let total = 0;

document.querySelectorAll('.item img').forEach(img => {
  img.addEventListener('click', (e) => {
    const parent = e.target.closest('.item');
    const name = parent.dataset.name;
    const price = parseInt(parent.dataset.price);

    // Add animation effect
    img.classList.add('added-effect');
    setTimeout(() => img.classList.remove('added-effect'), 500); // remove after 0.5s

    // Create a card-like item in the cart with remove button
    const div = document.createElement('div');
    div.className = "bg-white shadow rounded-xl p-3 flex flex-col items-center";
    div.innerHTML = `
      <h2 class="font-semibold text-center">${name}</h2>
      <p class="text-gray-600">₱${price.toLocaleString()}</p>
      <button class="mt-2 bg-red-400 hover:bg-red-500 text-white px-3 py-1 rounded-md text-sm remove-btn">🗑️ Remove</button>
    `;
    cartGrid.appendChild(div);

    // Update total
    total += price;
    totalEl.textContent = `Total: ₱${total.toLocaleString()}`;

    // Hide empty message
    emptyMsg.style.display = 'none';

    // Add functionality for the remove button
    const removeBtn = div.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
      div.remove(); // remove the item from the cart
      total -= price; // subtract price from total
      totalEl.textContent = `Total: ₱${total.toLocaleString()}`;

      // Show empty cart message again if all items are removed
      if (cartGrid.children.length === 0) {
        emptyMsg.style.display = 'block';
      }
    });
  });
});
