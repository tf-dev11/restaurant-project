const MENU_SECTIONS = [
    {
        category: 'Signature Cuts',
        items: [
            {
                name: 'The Crimson Ribeye — 450g',
                price: '$54',
                desc: '45-day dry-aged bone-in ribeye, roasted bone marrow butter, flaky sea salt.',
            },
            {
                name: 'Prime Filet Mignon — 280g',
                price: '$48',
                desc: 'Center-cut tenderloin seared over oak embers with black truffle jus.',
            },
            {
                name: 'Chargrilled Porterhouse — 650g',
                price: '$72',
                desc: 'Dry-aged strip and tenderloin cut for sharing, served with chimichurri.',
            },
            {
                name: 'Smoked Short Rib',
                price: '$42',
                desc: '12-hour braised beef rib, red wine glaze, and charred shallots.',
            },
        ],
    },
    {
        category: 'Starters & Sides',
        items: [
            {
                name: 'Seared Scallops',
                price: '$22',
                desc: 'Pan-seared sea scallops, cauliflower purée, crispy pancetta.',
            },
            {
                name: 'Truffle Parmesan Fries',
                price: '$14',
                desc: 'Hand-cut potatoes, white truffle oil, aged Parmigiano-Reggiano.',
            },
            {
                name: 'Charred Broccolini',
                price: '$13',
                desc: 'Wood-fired broccolini, roasted garlic oil, toasted almonds, lemon zest.',
            },
            {
                name: 'Wedge Salad',
                price: '$15',
                desc: 'Crisp iceberg, smoked bacon, heirloom tomatoes, blue cheese dressing.',
            },
        ],
    },
];

export default function loadMenu() {
    const menuDiv = document.createElement('div');
    menuDiv.classList.add('menu-container', 'fade-in');

    const header = document.createElement('div');
    header.classList.add('section-header');
    header.innerHTML = `
        <span class="eyebrow">SEASONAL SELECTION</span>
        <h1>Our Menu</h1>
        <p>Every cut is seasoned simply and finished over live oak embers.</p>
    `;
    menuDiv.appendChild(header);

    MENU_SECTIONS.forEach((section) => {
        const block = document.createElement('section');
        block.classList.add('menu-section');

        const title = document.createElement('h2');
        title.classList.add('menu-category');
        title.textContent = section.category;
        block.appendChild(title);

        const grid = document.createElement('div');
        grid.classList.add('menu-grid');

        section.items.forEach((item) => {
            const card = document.createElement('article');
            card.classList.add('menu-card');
            card.innerHTML = `
                <div class="menu-card-top">
                    <h3>${item.name}</h3>
                    <span class="price">${item.price}</span>
                </div>
                <p>${item.desc}</p>
            `;
            grid.appendChild(card);
        });

        block.appendChild(grid);
        menuDiv.appendChild(block);
    });

    return menuDiv;
}