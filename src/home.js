export default function loadHome(onNavigate) {
    const homeDiv = document.createElement('div');
    homeDiv.classList.add('home-container', 'fade-in');

    // Hero Section
    const hero = document.createElement('section');
    hero.classList.add('hero');
    hero.innerHTML = `
        <span class="eyebrow">WOOD-FIRED PRIME CUTS &bull; EST. 2024</span>
        <h1>Welcome to Draven</h1>
        <p class="hero-copy">
            Dry-aged prime steaks, open-flame cooking, and craft cocktails served in an intimate, modern dining room.
        </p>
        <div class="hero-actions">
            <button class="btn-primary" id="hero-menu-btn">Explore the Menu</button>
            <button class="btn-secondary" id="hero-book-btn">Reserve a Table</button>
        </div>
    `;

    hero.querySelector('#hero-menu-btn').addEventListener('click', () => onNavigate('Menu'));
    hero.querySelector('#hero-book-btn').addEventListener('click', () => onNavigate('Contact'));
    homeDiv.appendChild(hero);

    // Highlights Strip
    const highlights = document.createElement('section');
    highlights.classList.add('highlights-grid');
    const features = [
        {
            title: '45-Day Dry Aged',
            desc: 'Hand-selected prime cuts aged in-house for deep flavor and tenderness.',
        },
        {
            title: 'Open Wood Fire',
            desc: 'Seared over seasoned oak and hickory embers for a signature crust.',
        },
        {
            title: 'Curated Cellar',
            desc: 'Bold reds and house-smoked cocktails paired for every course.',
        },
    ];

    features.forEach((item) => {
        const card = document.createElement('article');
        card.classList.add('feature-card');
        card.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        `;
        highlights.appendChild(card);
    });
    homeDiv.appendChild(highlights);

    // Opening Hours Card
    const hoursSection = document.createElement('section');
    hoursSection.classList.add('hours-card');

    const hoursTitle = document.createElement('h2');
    hoursTitle.textContent = 'Opening Hours';
    hoursSection.appendChild(hoursTitle);

    const schedule = [
        ['Monday – Wednesday', '12:00 PM – 10:00 PM'],
        ['Thursday – Friday', '12:00 PM – 11:30 PM'],
        ['Saturday', '1:00 PM – 11:30 PM'],
        ['Sunday', '1:00 PM – 9:00 PM'],
    ];

    const list = document.createElement('ul');
    list.classList.add('hours-list');
    schedule.forEach(([days, time]) => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="day">${days}</span><span class="time">${time}</span>`;
        list.appendChild(li);
    });

    hoursSection.appendChild(list);
    homeDiv.appendChild(hoursSection);

    return homeDiv;
}