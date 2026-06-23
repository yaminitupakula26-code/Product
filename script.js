const products = [
    {
        id: 1,
        title: "Solar Power Array",
        category: "power",
        price: "$120,000",
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
        description: "High-efficiency solar panels for space missions."
    },
    {
        id: 2,
        title: "Star Tracker System",
        category: "navigation",
        price: "$85,000",
        image: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=800&q=80",
        description: "Precise spacecraft navigation system."
    },
    {
        id: 3,
        title: "Deep Space Antenna",
        category: "communication",
        price: "$150,000",
        image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80",
        description: "Long-distance communication system."
    },
    {
        id: 4,
        title: "Ion Engine",
        category: "propulsion",
        price: "$500,000",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80",
        description: "Efficient propulsion for deep space travel."
    },
    {
        id: 5,
        title: "Battery Module",
        category: "power",
        price: "$60,000",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80",
        description: "Energy storage system for spacecraft."
    },
    {
        id: 6,
        title: "Orbital Computer",
        category: "navigation",
        price: "$95,000",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
        description: "Autonomous navigation control system."
    },
    
    
];

// DOM
const productsContainer = document.getElementById("products");
const template = document.getElementById("product-template");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// popup
const popupOverlay = document.getElementById("popupOverlay");
const popupImage = document.getElementById("popupImage");
const popupTitle = document.getElementById("popupTitle");
const popupCategory = document.getElementById("popupCategory");
const popupPrice = document.getElementById("popupPrice");
const popupDescription = document.getElementById("popupDescription");
const closePopup = document.getElementById("closePopup");

// render
function renderProducts(list) {
    productsContainer.innerHTML = "";

    list.forEach(product => {
        const clone = template.content.cloneNode(true);

        const card = clone.querySelector(".product");

        clone.querySelector(".product-image").src = product.image;
        clone.querySelector(".product-title").textContent = product.title;
        clone.querySelector(".product-category").textContent = product.category;
        clone.querySelector(".product-price").textContent = product.price;

        card.addEventListener("click", () => {
            popupImage.src = product.image;
            popupTitle.textContent = product.title;
            popupCategory.textContent = product.category;
            popupPrice.textContent = product.price;
            popupDescription.textContent = product.description;

            popupOverlay.style.display = "flex";
        });

        productsContainer.appendChild(clone);
    });
}

// close popup
closePopup.onclick = () => popupOverlay.style.display = "none";
popupOverlay.onclick = (e) => {
    if (e.target === popupOverlay) popupOverlay.style.display = "none";
};

// filter
function applyFilters() {
    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    const filtered = products.filter(p =>
        p.title.toLowerCase().includes(search) &&
        (category === "all" || p.category === category)
    );

    renderProducts(filtered);
}

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

// init
renderProducts(products);