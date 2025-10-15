const menuItems = [
            {
                id: 1,
                name: "Italian Meat Platter",
                price: "Rs. 3500",
                description: "A selection of premium Italian meats including prosciutto, salami, and coppa, served with artisan bread and olives.",
                category: "savory",
                image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            },
            {
                id: 2,
                name: "Sweet Delight Platter",
                price: "Rs. 2800",
                description: "An assortment of our finest cakes, pastries, and desserts that will satisfy any sweet tooth.",
                category: "sweet",
                image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1089&q=80"
            },
            {
                id: 3,
                name: "Mediterranean Mix",
                price: "Rs. 4200",
                description: "A flavorful combination of grilled meats, fresh vegetables, and Mediterranean dips.",
                category: "savory",
                image: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            },
            {
                id: 4,
                name: "Chocolate Fantasy",
                price: "Rs. 3200",
                description: "A chocolate lover's dream with various chocolate cakes, brownies, and truffles.",
                category: "sweet",
                image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            },
            {
                id: 5,
                name: "Spicy Savory Shorties",
                price: "Rs. 2500",
                description: "Our signature spicy shorties with a perfect blend of herbs and spices.",
                category: "savory",
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1081&q=80"
            },
            {
                id: 6,
                name: "Fruit Cake Collection",
                price: "Rs. 2900",
                description: "A variety of fruit cakes with fresh seasonal fruits and light cream.",
                category: "sweet",
                image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1080&q=80"
            }
        ];

        // Testimonials Data
        const testimonials = [
            {
                id: 1,
                text: "The Italian Meat Platter was absolutely incredible! The flavors were authentic and the presentation was stunning. Will definitely order again for our next gathering.",
                author: "Samantha Perera",
                role: "Food Blogger",
                image: "https://randomuser.me/api/portraits/women/32.jpg"
            },
            {
                id: 2,
                text: "Flevora's Sweet Delight Platter made my daughter's birthday extra special. The cakes were moist, flavorful, and beautifully decorated. Highly recommended!",
                author: "Rajitha Silva",
                role: "Satisfied Customer",
                image: "https://randomuser.me/api/portraits/men/54.jpg"
            },
            {
                id: 3,
                text: "As an Italian food enthusiast, I was impressed by the authenticity of Flevora's platters. The Mediterranean Mix transported me straight to Italy!",
                author: "Giovanni Rossi",
                role: "Italian Cuisine Lover",
                image: "https://randomuser.me/api/portraits/men/22.jpg"
            }
        ];

        // Gallery Images
        const galleryImages = [
            "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1065&q=80",
            "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80",
            "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
            "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80",
            "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1080&q=80",
            "https://images.unsplash.com/photo-1565299585323-38174c13fae8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80",
            "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80",
            "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1065&q=80"
        ];

        // DOM Elements
        const menuContainer = document.querySelector('.menu-items');
        const filterButtons = document.querySelectorAll('.filter-btn');
        const testimonialsContainer = document.querySelector('.testimonials-container');
        const galleryContainer = document.querySelector('.gallery-grid');
        const navLinks = document.querySelector('.nav-links');
        const hamburger = document.querySelector('.hamburger');
        const header = document.getElementById('header');
        const contactForm = document.getElementById('contactForm');
        const successModal = document.getElementById('successModal');
        const closeModal = document.querySelector('.close-modal');

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            // Load menu items
            displayMenuItems(menuItems);
            
            // Load testimonials
            displayTestimonials(testimonials);
            
            // Load gallery
            displayGallery(galleryImages);
            
            // Add event listeners
            setupEventListeners();
        });

        // Display menu items
        function displayMenuItems(items) {
            menuContainer.innerHTML = '';
            
            items.forEach(item => {
                const menuItemElement = document.createElement('div');
                menuItemElement.className = `menu-item ${item.category}`;
                menuItemElement.innerHTML = `
                    <div class="menu-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="menu-item-content">
                        <div class="menu-item-title">
                            <h3>${item.name}</h3>
                            <span class="menu-item-price">${item.price}</span>
                        </div>
                        <p class="menu-item-desc">${item.description}</p>
                    </div>
                `;
                menuContainer.appendChild(menuItemElement);
            });
        }

        // Display testimonials
        function displayTestimonials(testimonials) {
            testimonialsContainer.innerHTML = '';
            
            testimonials.forEach(testimonial => {
                const testimonialElement = document.createElement('div');
                testimonialElement.className = 'testimonial';
                testimonialElement.innerHTML = `
                    <div class="testimonial-text">
                        <p>${testimonial.text}</p>
                    </div>
                    <div class="testimonial-author">
                        <img src="${testimonial.image}" alt="${testimonial.author}">
                        <div>
                            <h4>${testimonial.author}</h4>
                            <p>${testimonial.role}</p>
                        </div>
                    </div>
                `;
                testimonialsContainer.appendChild(testimonialElement);
            });
        }

        // Display gallery
        function displayGallery(images) {
            galleryContainer.innerHTML = '';
            
            images.forEach(image => {
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item';
                galleryItem.innerHTML = `
                    <img src="${image}" alt="Gallery Image">
                    <div class="gallery-overlay">
                        <i class="fas fa-search-plus"></i>
                    </div>
                `;
                galleryContainer.appendChild(galleryItem);
            });
        }

        // Setup event listeners
        function setupEventListeners() {
            // Filter menu items
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Remove active class from all buttons
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    const filter = this.getAttribute('data-filter');
                    
                    if (filter === 'all') {
                        displayMenuItems(menuItems);
                    } else {
                        const filteredItems = menuItems.filter(item => item.category === filter);
                        displayMenuItems(filteredItems);
                    }
                });
            });
            
            // Mobile menu toggle
            hamburger.addEventListener('click', function() {
                navLinks.classList.toggle('active');
                this.querySelector('i').classList.toggle('fa-bars');
                this.querySelector('i').classList.toggle('fa-times');
            });
            
            // Close mobile menu when clicking on a link
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', function() {
                    navLinks.classList.remove('active');
                    hamburger.querySelector('i').classList.add('fa-bars');
                    hamburger.querySelector('i').classList.remove('fa-times');
                });
            });
            
            // Header scroll effect
            window.addEventListener('scroll', function() {
                if (window.scrollY > 100) {
                    header.classList.add('header-scrolled');
                } else {
                    header.classList.remove('header-scrolled');
                }
            });
            
            // Contact form validation and submission
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (validateForm()) {
                    // In a real implementation, you would send the form data to a server
                    // For this example, we'll just show the success modal
                    successModal.style.display = 'flex';
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Remove error classes
                    document.querySelectorAll('.form-group').forEach(group => {
                        group.classList.remove('error');
                    });
                }
            });
            
            // Close modal
            closeModal.addEventListener('click', function() {
                successModal.style.display = 'none';
            });
            
            // Close modal when clicking outside
            window.addEventListener('click', function(e) {
                if (e.target === successModal) {
                    successModal.style.display = 'none';
                }
            });
        }

        // Form validation
        function validateForm() {
            let isValid = true;
            
            // First name validation
            const firstName = document.getElementById('firstName');
            if (!firstName.value.trim()) {
                firstName.parentElement.classList.add('error');
                isValid = false;
            } else {
                firstName.parentElement.classList.remove('error');
            }
            
            // Last name validation
            const lastName = document.getElementById('lastName');
            if (!lastName.value.trim()) {
                lastName.parentElement.classList.add('error');
                isValid = false;
            } else {
                lastName.parentElement.classList.remove('error');
            }
            
            // Email validation
            const email = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailRegex.test(email.value)) {
                email.parentElement.classList.add('error');
                isValid = false;
            } else {
                email.parentElement.classList.remove('error');
            }
            
            // Message validation
            const message = document.getElementById('message');
            if (!message.value.trim()) {
                message.parentElement.classList.add('error');
                isValid = false;
            } else {
                message.parentElement.classList.remove('error');
            }
            
            return isValid;
        }