// Handle Order Form
const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");

if (orderForm) {
  orderForm.addEventListener("submit", function(e) {
    e.preventDefault(); // Stop page reload

    // Get values
    const name = document.getElementById("name").value;
    const food = document.getElementById("food").value;
    const quantity = document.getElementById("quantity").value;

    // Show message
    orderMessage.style.display = "block";
    orderMessage.textContent = `✅ Thank you ${name}! Your order for ${quantity} ${food}(s) has been placed.`;

    // Reset form
    orderForm.reset();
  });
}
