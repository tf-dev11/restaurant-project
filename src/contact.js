export default function loadContact() {
    const contactDiv = document.createElement('div');
    contactDiv.classList.add('contact-container', 'fade-in');

    const header = document.createElement('div');
    header.classList.add('section-header');
    header.innerHTML = `
        <span class="eyebrow">RESERVATIONS &amp; INQUIRIES</span>
        <h1>Visit Draven</h1>
        <p>Book a table online or reach out directly for private dining and events.</p>
    `;
    contactDiv.appendChild(header);

    const layout = document.createElement('div');
    layout.classList.add('contact-grid');

    // Left: Details
    const infoCard = document.createElement('section');
    infoCard.classList.add('info-card');
    infoCard.innerHTML = `
        <h2>Location &amp; Contact</h2>
        <div class="info-item">
            <span class="info-label">Address</span>
            <p>420 Obsidian Avenue, Downtown District</p>
        </div>
        <div class="info-item">
            <span class="info-label">Phone</span>
            <p>(555) 125-1111</p>
        </div>
        <div class="info-item">
            <span class="info-label">Email</span>
            <p>reservations@dravensteakhouse.com</p>
        </div>
        <div class="info-item">
            <span class="info-label">Private Dining</span>
            <p>Groups of 8 or more can reserve our private cellar room with a custom tasting menu.</p>
        </div>
    `;

    // Right: Reservation Form
    const formCard = document.createElement('section');
    formCard.classList.add('form-card');
    formCard.innerHTML = `
        <h2>Request a Table</h2>
        <form id="reservation-form" class="reservation-form">
            <label>
                Full Name
                <input type="text" name="name" placeholder="Alex Morgan" required />
            </label>
            <div class="form-row">
                <label>
                    Date
                    <input type="date" name="date" required />
                </label>
                <label>
                    Guests
                    <select name="guests">
                        <option value="2">2 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="6">6 Guests</option>
                        <option value="8+">8+ Guests</option>
                    </select>
                </label>
            </div>
            <button type="submit" class="btn-primary full-width">Confirm Request</button>
            <p id="form-feedback" class="form-feedback" aria-live="polite"></p>
        </form>
    `;

    const form = formCard.querySelector('#reservation-form');
    const feedback = formCard.querySelector('#form-feedback');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const guestName = form.elements.name.value.trim();
        feedback.textContent = `Thanks, ${guestName}! Your table request has been received.`;
        form.reset();
    });

    layout.appendChild(infoCard);
    layout.appendChild(formCard);
    contactDiv.appendChild(layout);

    return contactDiv;
}