// Cart Interaction
const cartIcon = document.querySelector('.nav-cart');
const cartCountElement = document.getElementById('cart-count');
let cartCount = 0;

// Add event listener to all "See more" or product boxes to simulate adding to cart
// Ideally, there would be an "Add to Cart" button, but we'll use the box click for this demo or just the cart icon itself
const products = document.querySelectorAll('.box');

products.forEach(product => {
    product.addEventListener('click', () => {
        cartCount++;
        updateCartDisplay();
        alert('Item added to cart!');
    });
});

function updateCartDisplay() {
    cartCountElement.innerText = cartCount;
    cartCountElement.style.display = 'inline-block';
}


// Search Functionality (Mock)
const searchBtn = document.getElementById('search-btn');
const searchInput = document.querySelector('.search-input');

searchBtn.addEventListener('click', () => {
    const query = searchInput.value;
    if (query) {
        alert(`Searching for: ${query}`);
    } else {
        alert('Please enter a search term');
    }
});

// Back to Top Functionality
const backToTopBtn = document.getElementById('back-to-top');

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hero Carousel
const heroSection = document.getElementById('hero-section');
const images = [
    `url("${document.querySelector('link[href$="style.css"]').href.replace('style.css', 'resources/hero_image.jpg')}")`, // Original
    'url("https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_Computers_1x._CB432469755_.jpg")',
    'url("https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_Toys_en_US_1x._CB431858161_.jpg")',
    'url("https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_Home_v2_en_US_1x._CB429090084_.jpg")'
];

let currentImageIndex = 0;

function changeHeroImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    heroSection.style.backgroundImage = images[currentImageIndex];
}

// Change image every 5 seconds
setInterval(changeHeroImage, 5000);
