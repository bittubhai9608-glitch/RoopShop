// Product Database
        const products = [
            {
                id: 1,
                title: "Samsung Galaxy S24 Ultra 256GB",
                category: "Mobiles",
                price: 129999,
                oldPrice: 159999,
                rating: 4.8,
                reviews: 2543,
                image: "📱",
                affiliateLink: "https://amazon.in/s?k=Samsung+Galaxy+S24",
                filename: "Mobiles/samsung_galaxy_s24_ultra_256gb/index.html"
            },
            {
                id: 2,
                title: "MacBook Air M3 13-inch",
                category: "Laptops",
                price: 129999,
                oldPrice: 159999,
                rating: 4.9,
                reviews: 1892,
                image: "💻",
                affiliateLink: "https://amazon.in/s?k=MacBook+Air+M3",
                filename: "Laptops/macbook_air_m3_13-inch/index.html"
            },
            {
                id: 3,
                title: "Sony WH-1000XM5 Headphones",
                category: "Electronics",
                price: 29999,
                oldPrice: 39999,
                rating: 4.7,
                reviews: 5421,
                image: "🎧",
                affiliateLink: "https://flipkart.com/search?q=Sony+WH-1000XM5",
                filename: "Electronics/sony_wh-1000xm5_headphones/index.html"
            },
            {
                id: 4,
                title: "Nike Air Max 90 Running Shoes",
                category: "Fashion",
                price: 8999,
                oldPrice: 12999,
                rating: 4.6,
                reviews: 3214,
                image: "👟",
                affiliateLink: "https://flipkart.com/search?q=Nike+Air+Max+90",
                filename: "Fashion/nike_air_max_90_running_shoes/index.html"
            },
            {
                id: 5,
                title: "iPhone 15 Pro 256GB",
                category: "Mobiles",
                price: 139999,
                oldPrice: 169999,
                rating: 4.9,
                reviews: 4156,
                image: "📱",
                affiliateLink: "https://amazon.in/s?k=iPhone+15+Pro",
                filename: "Mobiles/iphone_15_pro_256gb/index.html"
            },
            {
                id: 6,
                title: "ASUS TUF Gaming Laptop RTX 4060",
                category: "Gaming",
                price: 89999,
                oldPrice: 119999,
                rating: 4.8,
                reviews: 2890,
                image: "🎮",
                affiliateLink: "https://flipkart.com/search?q=ASUS+TUF+Gaming+Laptop",
                filename: "Gaming/asus_tuf_gaming_laptop_rtx_4060/index.html"
            },
            {
                id: 7,
                title: "Dyson V15 Vacuum Cleaner",
                category: "Home",
                price: 59999,
                oldPrice: 79999,
                rating: 4.7,
                reviews: 1456,
                image: "🏠",
                affiliateLink: "https://amazon.in/s?k=Dyson+V15+Vacuum",
                filename: "Home/dyson_v15_vacuum_cleaner/index.html"
            },
            {
                id: 8,
                title: "Philips Sonicare Electric Toothbrush",
                category: "Health",
                price: 4499,
                oldPrice: 6999,
                rating: 4.5,
                reviews: 2187,
                image: "💊",
                affiliateLink: "https://amazon.in/s?k=Philips+Sonicare+Toothbrush",
                filename: "Health/philips_sonicare_electric_toothbrush/index.html"
            },
            {
                id: 9,
                title: "Loreal Paris Face Serum",
                category: "Beauty",
                price: 1299,
                oldPrice: 1899,
                rating: 4.4,
                reviews: 1623,
                image: "💄",
                affiliateLink: "https://meesho.com/search?q=Loreal+Paris+Serum",
                filename: "Beauty/loreal_paris_face_serum/index.html"
            },
            {
                id: 10,
                title: "Oneplus 12 5G 256GB",
                category: "Mobiles",
                price: 49999,
                oldPrice: 64999,
                rating: 4.7,
                reviews: 3245,
                image: "📱",
                affiliateLink: "https://flipkart.com/search?q=Oneplus+12",
                filename: "Mobiles/oneplus_12_5g_256gb/index.html"
            },
            {
                id: 11,
                title: "HP Pavilion x360 Convertible",
                category: "Laptops",
                price: 54999,
                oldPrice: 79999,
                rating: 4.6,
                reviews: 1834,
                image: "💻",
                affiliateLink: "https://flipkart.com/search?q=HP+Pavilion+x360",
                filename: "Laptops/hp_pavilion_x360_convertible/index.html"
            },
            {
                id: 12,
                title: "Puma Essential Track Suit",
                category: "Fashion",
                price: 2499,
                oldPrice: 4999,
                rating: 4.5,
                reviews: 2456,
                image: "👕",
                affiliateLink: "https://meesho.com/search?q=Puma+Track+Suit",
                filename: "Fashion/puma_essential_track_suit/index.html"
            },
            {
                id: 13,
                title: "Canon EOS R6 Mirrorless Camera",
                category: "Electronics",
                price: 199999,
                oldPrice: 249999,
                rating: 4.9,
                reviews: 892,
                image: "📷",
                affiliateLink: "https://amazon.in/s?k=Canon+EOS+R6",
                filename: "Electronics/canon_eos_r6_mirrorless_camera/index.html"
            },
            {
                id: 14,
                title: "Lenovo Gaming Legion Laptop",
                category: "Gaming",
                price: 99999,
                oldPrice: 139999,
                rating: 4.8,
                reviews: 3467,
                image: "🎮",
                affiliateLink: "https://flipkart.com/search?q=Lenovo+Legion+Gaming",
                filename: "Gaming/lenovo_gaming_legion_laptop/index.html"
            },
            {
                id: 15,
                title: "Xiaomi Mi Air Purifier",
                category: "Home",
                price: 12999,
                oldPrice: 19999,
                rating: 4.6,
                reviews: 1245,
                image: "🏠",
                affiliateLink: "https://amazon.in/s?k=Xiaomi+Air+Purifier",
                filename: "Home/xiaomi_mi_air_purifier/index.html"
            },
            {
                id: 16,
                title: "Fitbit Charge 6 Smart Watch",
                category: "Health",
                price: 14999,
                oldPrice: 19999,
                rating: 4.5,
                reviews: 2134,
                image: "⌚",
                affiliateLink: "https://flipkart.com/search?q=Fitbit+Charge+6",
                filename: "Health/fitbit_charge_6_smart_watch/index.html"
            }
        ];

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            initializeBannerSlider();
            initializeSearch();
            loadProductGrid('trendingProducts', products.sort((a, b) => b.reviews - a.reviews).slice(0, 8));
            loadFlashSaleProducts();
            loadProductGrid('bestSellers', products.filter(p => p.rating >= 4.7).slice(0, 8));
            loadProductGrid('recommended', products.slice(0, 8));
            startCountdown();
            initializeScrollToTop();
        });

        // Banner Slider
        function initializeBannerSlider() {
            const slides = document.querySelectorAll('.banner-slide');
            const controlsContainer = document.getElementById('bannerControls');
            let currentSlide = 0;

            // Create dots
            slides.forEach((_, index) => {
                const dot = document.createElement('div');
                dot.className = 'dot';
                if (index === 0) dot.classList.add('active');
                dot.onclick = () => goToSlide(index);
                controlsContainer.appendChild(dot);
            });

            function showSlide(n) {
                slides[currentSlide].classList.remove('active');
                document.querySelectorAll('.dot')[currentSlide].classList.remove('active');
                currentSlide = (n + slides.length) % slides.length;
                slides[currentSlide].classList.add('active');
                document.querySelectorAll('.dot')[currentSlide].classList.add('active');
            }

            function goToSlide(n) {
                showSlide(n);
            }

            setInterval(() => {
                showSlide(currentSlide + 1);
            }, 5000);
        }

        // Search Functionality
        function initializeSearch() {
            const searchInput = document.getElementById('searchInput');
            const searchSuggestions = document.getElementById('searchSuggestions');

            searchInput.addEventListener('input', function() {
                const query = this.value.toLowerCase();
                
                if (query.length === 0) {
                    searchSuggestions.classList.remove('active');
                    return;
                }

                const matches = products.filter(p => 
                    p.title.toLowerCase().includes(query) ||
                    p.category.toLowerCase().includes(query)
                );

                searchSuggestions.innerHTML = matches.map(product => `
                    <div class="suggestion-item" onclick="filterBySearch('${product.title}')">
                        ${product.image} ${product.title}
                    </div>
                `).join('');

                if (matches.length > 0) {
                    searchSuggestions.classList.add('active');
                } else {
                    searchSuggestions.classList.remove('active');
                }
            });

            document.addEventListener('click', function(e) {
                if (!e.target.closest('.search-wrapper')) {
                    searchSuggestions.classList.remove('active');
                }
            });
        }

        // Load Product Grid
        function loadProductGrid(elementId, productsToShow) {
            const container = document.getElementById(elementId);
            container.innerHTML = productsToShow.map(product => `
                <div class="product-card">
                    <div class="product-image">
                        ${product.image}
                        <div class="discount-badge">${Math.round((1 - product.price/product.oldPrice) * 100)}% OFF</div>
                    </div>
                    <div class="product-info">
                        <div class="product-title">${product.title}</div>
                        <div class="product-rating">
                            <span class="stars">⭐ ${product.rating}</span>
                            <span class="rating-count">(${product.reviews})</span>
                        </div>
                        <div class="product-price">
                            <span class="price-new">₹${product.price.toLocaleString()}</span>
                            <span class="price-old">₹${product.oldPrice.toLocaleString()}</span>
                        </div>
                        <a href="${product.filename}" class="product-button" onclick="addToCart(event)">
                            🔗 View Product
                        </a>
                    </div>
                </div>
            `).join('');
        }

        // Flash Sale Products
        function loadFlashSaleProducts() {
            const container = document.getElementById('flashSaleProducts');
            const saleProducts = products.filter(p => p.rating >= 4.6).slice(0, 6);
            container.innerHTML = saleProducts.map(product => `
                <div class="flash-sale-card">
                    <div class="flash-sale-image">${product.image}</div>
                    <div class="flash-sale-title">${product.title}</div>
                    <div class="flash-sale-price">₹${product.price.toLocaleString()}</div>
                    <a href="${product.filename}" class="product-button" style="margin-top: 8px;" onclick="addToCart(event)">
                        🔗 View
                    </a>
                </div>
            `).join('');
        }

        // Filter Functions
        function filterByCategory(category) {
            const filtered = products.filter(p => p.category === category);
            loadProductGrid('trendingProducts', filtered);
            document.querySelector('.section-header').innerHTML = `<div class="section-title" style="margin: 0;">${category} Products</div>`;
            smoothScroll('#trending');
        }

        function filterBySearch(searchTerm) {
            const filtered = products.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
            loadProductGrid('trendingProducts', filtered);
            document.querySelector('.section-header').innerHTML = `<div class="section-title" style="margin: 0;">Search Results for "${searchTerm}"</div>`;
            document.getElementById('searchSuggestions').classList.remove('active');
            smoothScroll('#trending');
        }

        // Countdown Timer
        function startCountdown() {
            function updateCountdown() {
                const endTime = new Date().getTime() + (24 * 60 * 60 * 1000);
                
                function calculate() {
                    const now = new Date().getTime();
                    const distance = endTime - now;

                    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

                    document.getElementById('days').textContent = String(days).padStart(2, '0');
                    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
                    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
                    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
                }

                calculate();
                setInterval(calculate, 1000);
            }

            updateCountdown();
        }

        // Cart Management
        function addToCart(event) {
            const count = document.getElementById('cartCount');
            let currentCount = parseInt(count.textContent);
            count.textContent = currentCount + 1;
        }

        function showCartNotification() {
            const count = document.getElementById('cartCount').textContent;
            if (count > 0) {
                alert(`You have ${count} products added!\n\nClick on product buttons to shop from our affiliate partners.`);
            } else {
                alert('Your browsing list is empty.\n\nClick "View Product" to add items!');
            }
        }

        // Utility Functions
        function smoothScroll(selector) {
            document.querySelector(selector).scrollIntoView({ behavior: 'smooth' });
        }

        function scrollToTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function initializeScrollToTop() {
            const scrollBtn = document.getElementById('scrollToTop');
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 300) {
                    scrollBtn.classList.add('active');
                } else {
                    scrollBtn.classList.remove('active');
                }
            });
        }

        function showModal(title) {
            let content = '';
            switch(title) {
                case 'Privacy Policy':
                    content = 'Your privacy is important to us. ROOPSHOP does not collect any personal data from users. We only display affiliate product links.';
                    break;
                case 'Terms & Conditions':
                    content = 'By using ROOPSHOP, you agree to shop through our affiliate links. All purchases are made directly with the marketplace partners.';
                    break;
                case 'Affiliate Disclaimer':
                    content = 'ROOPSHOP is an affiliate marketing platform. We earn commissions from purchases made through our links at no extra cost to you.';
                    break;
                case 'Contact':
                    content = 'Contact: support@roopshop.com\nPhone: +91-XXXX-XXXX-XX\nAddress: Digital Platform, India';
                    break;
            }
            alert(`${title}\n\n${content}`);
        }
