// Product Data
const products = [{
        id: 'robusta',
        category: 'coffee',
        title: 'West Lampung Robusta Green Coffee Beans',
        subtitle: 'Grade 1 / EK-1 • Volcanic Highland Origin',
        origin: 'West Lampung, Indonesia',
        image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=1000&q=80',
        fallback: 'https://placehold.co/800x600/1B3B2B/F9F7F2?text=Robusta+Green+Beans',
        description: 'Sourced from smallholder farms in the volcanic highlands of West Lampung. Clean, bold body with dark chocolate and nutty notes, ideal for espresso blends and commercial roasting.',
        badges: ['Moisture: Max 12.5%', 'Grade 1 / EK-1'],
        specs: {
            'HS Code': '0901.11.10',
            'Origin': 'West Lampung, Lampung, Indonesia',
            'Elevation': '800 – 1,200 MASL',
            'Moisture Content': 'Max 12.5%',
            'Defect / Purity': 'Max 11 Defects (EK-1 Standard)',
            'Packaging': '60kg Jute Bag / GrainPro Liner',
            'MOQ': '1 Metric Ton (Trial) / 18 MT (1x20ft FCL)'
        }
    },
    {
        id: 'cinnamon',
        category: 'spices',
        title: 'Cassia Vera Cinnamon (West Lampung)',
        subtitle: 'KB / KA Grade • High Essential Oil',
        origin: 'West Lampung, Indonesia',
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=80',
        fallback: 'https://placehold.co/800x600/4A3525/F9F7F2?text=Cassia+Vera+Cinnamon',
        description: 'Aromatic Cassia Vera bark harvested from mature trees in West Lampung. Sun-dried to preserve its sweet, spicy profile and high volatile essential oil content.',
        badges: ['Moisture: Max 13%', 'KB / KA Grade'],
        specs: {
            'HS Code': '0906.11.00',
            'Origin': 'West Lampung, Lampung, Indonesia',
            'Elevation': '700 – 1,100 MASL',
            'Moisture Content': 'Max 13.0%',
            'Volatile Oil': '2.5% – 3.5%',
            'Packaging': '25kg Carton Box or 50kg PP Bag',
            'MOQ': '500 kg / 1x20ft FCL (7–10 MT)'
        }
    },
    {
        id: 'cloves',
        category: 'spices',
        title: 'Whole Dried Cloves (West Lampung)',
        subtitle: 'AB6 / Lal Pari Grade • Hand-Picked',
        origin: 'West Lampung, Indonesia',
        image: 'https://images.unsplash.com/photo-1599909533681-7404682b272c?auto=format&fit=crop&w=1000&q=80',
        fallback: 'https://placehold.co/800x600/C89B3C/1F2421?text=Whole+Dried+Cloves',
        description: 'Hand-picked whole dried clove buds with rich reddish-brown color and intense eugenol aroma. Carefully cleaned and sorted for food, spice, and essential oil industries.',
        badges: ['Moisture: Max 12%', 'AB6 / Lal Pari'],
        specs: {
            'HS Code': '0907.10.00',
            'Origin': 'West Lampung, Lampung, Indonesia',
            'Elevation': '500 – 900 MASL',
            'Moisture Content': 'Max 12.0%',
            'Foreign Matter': 'Max 0.5% – 1.0%',
            'Packaging': '50kg Jute / PP Bag',
            'MOQ': '500 kg / 1x20ft FCL (10–12 MT)'
        }
    }
];

// Render Product Cards
function renderProducts(filter = 'all') {
    const grid = document.getElementById('product-grid');
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

    grid.innerHTML = filtered.map(product => `
        <article class="group bg-white rounded-3xl overflow-hidden border border-forest/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
            <div class="relative aspect-[4/3] overflow-hidden bg-forest/5">
                <img src="${product.image}" 
                     alt="${product.title}" 
                     onerror="this.src='${product.fallback}'"
                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-cream/95 backdrop-blur-sm text-forest text-xs font-semibold shadow-sm">
                    ${product.origin}
                </span>
            </div>
            
            <div class="p-6 sm:p-7 flex-1 flex flex-col">
                <div class="text-xs font-semibold text-brass uppercase tracking-wider mb-1.5">${product.subtitle}</div>
                <h3 class="font-serif text-xl font-semibold text-forest mb-3">${product.title}</h3>
                <p class="text-sm text-charcoal/75 leading-relaxed mb-5 flex-1">${product.description}</p>
                
                <div class="flex flex-wrap gap-2 mb-6">
                    ${product.badges.map(b => `<span class="px-2.5 py-1 rounded-lg bg-forest/5 text-forest text-xs font-medium">${b}</span>`).join('')}
                </div>

                <div class="grid grid-cols-2 gap-3 pt-4 border-t border-forest/10">
                    <button onclick="openModal('${product.id}')" class="py-2.5 px-4 rounded-xl border border-forest/20 text-forest text-sm font-semibold hover:bg-forest/5 transition-colors">
                        View Specs
                    </button>
                    <button onclick="inquireProduct('${product.title}')" class="py-2.5 px-4 rounded-xl bg-forest text-cream text-sm font-semibold hover:bg-forest-dark transition-colors">
                        Inquire
                    </button>
                </div>
            </div>
        </article>
    `).join('');
}

// Filter Handler
function filterProducts(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.filter === category) {
            btn.classList.add('bg-forest', 'text-cream', 'shadow-sm');
            btn.classList.remove('text-charcoal/70');
        } else {
            btn.classList.remove('bg-forest', 'text-cream', 'shadow-sm');
            btn.classList.add('text-charcoal/70');
        }
    });
    renderProducts(category);
}

// Modal Logic
function openModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('modal-origin').textContent = product.origin;
    document.getElementById('modal-title').textContent = product.title;
    document.getElementById('modal-subtitle').textContent = product.subtitle;
    const img = document.getElementById('modal-img');
    img.src = product.image;
    img.onerror = () => { img.src = product.fallback; };
    document.getElementById('modal-desc').textContent = product.description;

    const specsContainer = document.getElementById('modal-specs');
    specsContainer.innerHTML = Object.entries(product.specs).map(([key, val]) => `
        <div class="flex justify-between items-center px-5 py-3 gap-4">
            <span class="font-medium text-charcoal/70">${key}</span>
            <span class="font-semibold text-forest text-right">${val}</span>
        </div>
    `).join('');

    document.getElementById('modal-inquire-btn').onclick = () => {
        closeModal();
        inquireProduct(product.title);
    };

    const modal = document.getElementById('spec-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeModal() {
    const modal = document.getElementById('spec-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Scroll to Contact & Pre-select Commodity
function inquireProduct(title) {
    const select = document.getElementById('commodity');
    select.value = title;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Mobile Menu Toggle
document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.toggle('hidden');
});

// Form Submission Feedback (No alert())
document.getElementById('inquiry-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const feedback = document.getElementById('form-feedback');
    feedback.classList.remove('hidden');
    this.reset();
    setTimeout(() => {
        feedback.classList.add('hidden');
    }, 6000);
});

// Close modal on outside click
document.getElementById('spec-modal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});

// Initialize Catalog on Load
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
});