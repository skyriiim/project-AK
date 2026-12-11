const tourList = document.getElementById("tourList");
const tourSelect = document.getElementById("tourSelect");

function renderTours(list) {
  if (list.length === 0) {
    tourList.innerHTML = "<p>No tours match. Try another city or a higher price.</p>";
    return;
  }
  tourList.innerHTML = list.map((t) => `
    <article class="ticket">
      <div>
        <p class="route">${t.from} ✈ ${t.to}</p>
        <h3>${t.city}</h3>
        <p>${t.nights} nights, flight and hotel</p>
      </div>
      <div class="stub">
        <strong>$${t.price}</strong>
        <button data-id="${t.id}">Book</button>
      </div>
    </article>`).join("");
}

// Search and filter
document.getElementById("search").addEventListener("submit", (event) => {
  event.preventDefault();
  const query = document.getElementById("query").value.trim().toLowerCase();
  const max = Number(document.getElementById("maxPrice").value) || Infinity;
  renderTours(tours.filter((t) => t.city.toLowerCase().includes(query) && t.price <= max));
  document.getElementById("tours").scrollIntoView();
});

// "Book" button selects the tour in the form
tourList.addEventListener("click", (event) => {
  const id = event.target.dataset.id;
  if (!id) return;
  tourSelect.value = id;
  document.getElementById("booking").scrollIntoView();
});

// Booking form (demo only: nothing is sent to a server)
document.getElementById("bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(event.target).get("name");
  document.getElementById("formMessage").textContent =
    `Thanks ${name}! This is a demo, so no request was actually sent.`;
  event.target.reset();
});

tourSelect.innerHTML = tours.map((t) => `<option value="${t.id}">${t.city} - $${t.price}</option>`).join("");
renderTours(tours);
