

tailwind.config = {
            darkMode: 'class',
            theme: { 
                extend: { 
                    colors: { 
                        utama: '#f43f5e', 
                        sekunder: '#3b82f6',
                        gelap: '#0f172a', 
                        kartuGelap: '#1e293b',
                        hijau: '#10b981',
                        ungu: '#8b5cf6',
                        kuning: '#f59e0b',
                        cyan: '#06b6d4'
                    },
                    fontFamily: {
                        'inter': ['Inter', 'sans-serif'],
                    },
                    animation: {
                        'float': 'float 6s ease-in-out infinite',
                        'pulse-slow': 'pulse 3s ease-in-out infinite',
                        'slide-up': 'slideUp 0.5s ease-out',
                        'fade-in': 'fadeIn 0.6s ease-out',
                        'bounce-slow': 'bounce 2s infinite',
                    },
                    boxShadow: {
                        'neumorphism': '20px 20px 60px #0d1522, -20px -20px 60px #111b32',
                        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                        'card-hover': '0 20px 40px -15px rgba(244, 63, 94, 0.3)',
                    }
                } 
            }
        };

//AQUI FICA OS PRODUTOS 
        const WA_NUMBER = "6285764735713";
        const TELEGRAM_USER = "rahmad_tenpoles";

        // Carousel Variables
        let currentSlide = 0;
        let slideInterval;

        // Database produk TETAP SAMA
        const database = {
            panel_silver: {
                name: "HOSTINGER",
                icon: "fas fa-code",
                keuntungan: "✨ <b>KEUNTUNGAN PANEL SILVER:</b><br><br>🚀 Intel Xeon Gold Processors<br>⚡ RAM Murni No Throttling<br>💾 NVMe Storage Super Fast<br>🔧 Support All Script Bot<br>🛡️ Uptime 99.9% Guarantee<br>📱 Mobile Friendly Panel",
                inputs: [
                    { id: "user", label: "Username Panel", type: "text", placeholder: "Contoh: Rahmad" },
                        ],
                packages: [
                    { 
                        id: "silver1", 
                        name: "RAM 1GB", 
                        price: 3000, 
                        specs: [
                            { icon: "fa-memory", text: "RAM: 1GB" }, 
                            { icon: "fa-microchip", text: "CPU: 50%" }, 
                            { icon: "fa-server", text: "Intel Xeon Gold" }, 
                            { icon: "fa-hdd", text: "Disk: 5GB NVMe" }
                        ] 
                    },
                    { 
                        id: "silver2", 
                        name: "RAM 2GB", 
                        price: 5000, 
                        specs: [
                            { icon: "fa-memory", text: "RAM: 2GB" }, 
                            { icon: "fa-microchip", text: "CPU: 150%" }, 
                            { icon: "fa-server", text: "Intel Xeon Gold" }, 
                            { icon: "fa-hdd", text: "Disk: 7GB NVMe" }
                        ] 
                    },
                    { 
                        id: "silver3", 
                        name: "RAM 3GB", 
                        price: 6000, 
                        badge: "popular",
                        specs: [
                            { icon: "fa-memory", text: "RAM: 3GB" }, 
                            { icon: "fa-microchip", text: "CPU: 200%" }, 
                            { icon: "fa-server", text: "Intel Xeon Gold" }, 
                            { icon: "fa-hdd", text: "Disk: 10GB NVMe" }
                        ] 
                    },
                    { 
                        id: "silver4", 
                        name: "RAM 5GB", 
                        price: 8000, 
                        specs: [
                            { icon: "fa-memory", text: "RAM: 5GB" }, 
                            { icon: "fa-microchip", text: "CPU: 250%" }, 
                            { icon: "fa-server", text: "Intel Xeon Gold" }, 
                            { icon: "fa-hdd", text: "Disk: 13GB NVMe" }
                        ] 
                    },
                    { 
                        id: "silver5", 
                        name: "RAM 7GB (POPULER)", 
                        price: 10000, 
                        specs: [
                            { icon: "fa-memory", text: "RAM: 7GB" }, 
                            { icon: "fa-microchip", text: "CPU: 300%" }, 
                            { icon: "fa-server", text: "Intel Xeon Gold" }, 
                            { icon: "fa-hdd", text: "Disk: 15GB NVMe" }
                        ] 
                    },
                    { 
                        id: "silver6", 
                        name: "RAM 10GB", 
                        price: 15000, 
                        specs: [
                            { icon: "fa-memory", text: "RAM: 10GB" }, 
                            { icon: "fa-microchip", text: "CPU: 350%" }, 
                            { icon: "fa-server", text: "Intel Xeon Gold" }, 
                            { icon: "fa-hdd", text: "Disk: 20GB NVMe" }
                        ] 
                    },
                    { 
                        id: "silver7", 
                        name: "RAM 15GB", 
                        price: 20000, 
                        specs: [
                            { icon: "fa-memory", text: "RAM: 15GB" }, 
                            { icon: "fa-microchip", text: "CPU: 400%" }, 
                            { icon: "fa-server", text: "Intel Xeon Gold" }, 
                            { icon: "fa-hdd", text: "Disk: 25GB NVMe" }
                        ] 
                    },
                    { 
                        id: "silver7", 
                        name: "RAM 30GB", 
                        price: 40000, 
                        specs: [
                            { icon: "fa-memory", text: "RAM: 30GB" }, 
                            { icon: "fa-microchip", text: "CPU: 600%" }, 
                            { icon: "fa-server", text: "Intel Xeon Gold" }, 
                            { icon: "fa-hdd", text: "Disk: 45GB NVMe" }
                        ] 
                    },
                    { 
                        id: "silver7", 
                        name: "RAM UNLIMITED", 
                        price: 60000, 
                        specs: [
                            { icon: "fa-memory", text: "RAM: UNLIMITED" }, 
                            { icon: "fa-microchip", text: "CPU: 0%" }, 
                            { icon: "fa-server", text: "Intel Xeon Gold" }, 
                            { icon: "fa-hdd", text: "Disk: 0GB NVMe" }
                        ] 
                    }
                ]
            },
            access_panel: {
                name: "MÉTODOS VIPs",
                icon: "fas fa-users-cog",
                keuntungan: "✨ <b>KEUNTUNGAN AKSES PANEL:</b><br><br>🚀 Buka Bisnis Sendiri<br>💎 Dapatkan Keuntungan Besar<br>📊 Management System Lengkap<br>🔧 Tools Reseller Premium<br>🛡️ Support Team 24/7<br>📈 Potensi Cuan Unlimited",
                inputs: [],
                packages: [
                    { 
                        id: "reseller", 
                        name: "RESELLER PANEL", 
                        price: 30000, 
                        specs: [
                            { icon: "fa-bolt", text: "Akses Create Panel (4 Server)" }, 
                            { icon: "fa-check-circle", text: "Bebas Jual ke Buyer" }, 
                            { icon: "fa-check-circle", text: "Aturan Fleksibel" }, 
                            { icon: "fa-check-circle", text: "Support Group" }
                        ] 
                    },
                    { 
                        id: "pt-panel", 
                        name: "PT PANEL", 
                        price: 40000, 
                        specs: [
                            { icon: "fa-bolt", text: "Semua Benefit Panel" }, 
                            { icon: "fa-check-circle", text: "Buka Reseller Panel" }, 
                            { icon: "fa-check-circle", text: "Potensi Cuan Besar" }, 
                            { icon: "fa-check-circle", text: "Manajemen Bawahan" }
                        ] 
                    }
                ]
            },
            script_bot: {
                name: "SCRIPT BOT",
                icon: "fas fa-robot",
                keuntungan: "✨ <b>KEUNTUNGAN SCRIPT BOT:</b><br><br>🤖 Script Premium Quality<br>⚡ Update Berkala Gratis<br>🔧 No Encrypt (Open Source)<br>📱 Support Multi Platform<br️>🛡️ Anti-Ban Protection<br>💎 Lifetime Access",
                inputs: [],
                packages: [

                    { 
                        id: "bug-wa", 
                        name: "BASE BOT", 
                        price: 50000, 
                        specs: [
                            { icon: "fa-bolt", text: "Rapidez" }, 
                            { icon: "fa-check-circle", text: "Customização" }, 
                            { icon: "fa-check-circle", text: "Full botões" }, 
                            { icon: "fa-check-circle", text: "Bugs corrigido" }
                        ] 
                    },
                    { 
                        id: "lorrany-bot", 
                        name: "LORRANY-BOT", 
                        price: 80000, 
                        badge: "best",
                        specs: [
                            { icon: "fa-robot", text: "Versão: 5.6.0" }, 
                            { icon: "fa-th-large", text: "Full Botões" }, 
                            { icon: "fa-shield-alt", text: "Anti-vazamento" }, 
                            { icon: "fa-users-cog", text: "Proteção para Grupo" }
                        ] 
                    }
                ]
            },
            access_script: {
                name: "REST'APIS",
                icon: "fas fa-users-cog",
                keuntungan: "✨ <b>KEUNTUNGAN AKSES SCRIPT:</b><br><br>🚀 Buka Bisnis Sendiri<br>💎 Dapatkan Keuntungan Besar<br>📊 Management System Lengkap<br>🔧 Tools Reseller Premium<br>🛡️ Support Team 24/7<br>📈 Potensi Cuan Unlimited",
                inputs: [],
                packages: [
                    { 
                        id: "reseller", 
                        name: "FUTURE APIS", 
                        price: 0, 
                        hidePrice: true,
                        apiUrl: "https://future-apis.com",
                        specs: [
                            { icon: "fa-bolt", text: "Velocidade da luz" }, 
                            { icon: "fa-check-circle", text: "Várias APIs" }, 
                            { icon: "fa-check-circle", text: "Boa e barata!" }, 
                            { icon: "fa-check-circle", text: "Suporte 24 hrs" }
                        ] 
                    },
                ]
            }
        };

        const sidebarLinks = [
            { name: "Instagram", icon: "fab fa-instagram", link: "https://instagram.com/rahmad_tenpoles", color: "text-utama" },
            { name: "WhatsApp", icon: "fab fa-whatsapp", link: `https://wa.me/${WA_NUMBER}`, color: "text-green-500" },
            { name: "Telegram", icon: "fab fa-telegram", link: `https://t.me/${TELEGRAM_USER}`, color: "text-blue-500" },
            { name: "Suporte 24h", icon: "fas fa-headset", link: `https://wa.me/${WA_NUMBER}`, color: "text-utama", isSupport: true }
        ];

        let selectedProducts = [];
        let activeCategory = 'vps';
        let cart = [];

        // Carousel Functions - Modernized
        function initCarousel() {
            const slides = document.querySelectorAll('.carousel-slide');
            const dots = document.querySelectorAll('.carousel-dot');
            
            // Set initial positions
            slides.forEach((slide, index) => {
                if (index === currentSlide) {
                    slide.classList.add('active');
                    slide.style.opacity = '1';
                    slide.style.transform = 'translateX(0)';
                } else if (index < currentSlide) {
                    slide.classList.remove('active');
                    slide.style.opacity = '0';
                    slide.style.transform = 'translateX(-100%)';
                } else {
                    slide.classList.remove('active');
                    slide.style.opacity = '0';
                    slide.style.transform = 'translateX(100%)';
                }
            });
            
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }

        function nextSlide() {
            const slides = document.querySelectorAll('.carousel-slide');
            const dots = document.querySelectorAll('.carousel-dot');
            
            slides[currentSlide].classList.remove('active');
            slides[currentSlide].style.opacity = '0';
            slides[currentSlide].style.transform = 'translateX(-100%)';
            
            dots[currentSlide].classList.remove('active');
            
            currentSlide = (currentSlide + 1) % slides.length;
            
            slides[currentSlide].classList.add('active');
            slides[currentSlide].style.opacity = '1';
            slides[currentSlide].style.transform = 'translateX(0)';
            
            dots[currentSlide].classList.add('active');
            
            resetCarouselInterval();
        }

        function prevSlide() {
            const slides = document.querySelectorAll('.carousel-slide');
            const dots = document.querySelectorAll('.carousel-dot');
            
            slides[currentSlide].classList.remove('active');
            slides[currentSlide].style.opacity = '0';
            slides[currentSlide].style.transform = 'translateX(100%)';
            
            dots[currentSlide].classList.remove('active');
            
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            
            slides[currentSlide].classList.add('active');
            slides[currentSlide].style.opacity = '1';
            slides[currentSlide].style.transform = 'translateX(0)';
            
            dots[currentSlide].classList.add('active');
            
            resetCarouselInterval();
        }

        function goToSlide(index) {
            const slides = document.querySelectorAll('.carousel-slide');
            const dots = document.querySelectorAll('.carousel-dot');
            
            slides[currentSlide].classList.remove('active');
            slides[currentSlide].style.opacity = '0';
            
            if (index > currentSlide) {
                slides[currentSlide].style.transform = 'translateX(-100%)';
            } else {
                slides[currentSlide].style.transform = 'translateX(100%)';
            }
            
            dots[currentSlide].classList.remove('active');
            
            currentSlide = index;
            
            slides[currentSlide].classList.add('active');
            slides[currentSlide].style.opacity = '1';
            slides[currentSlide].style.transform = 'translateX(0)';
            
            dots[currentSlide].classList.add('active');
            
            resetCarouselInterval();
        }

        function startCarousel() {
            slideInterval = setInterval(nextSlide, 5000);
        }

        function resetCarouselInterval() {
            clearInterval(slideInterval);
            startCarousel();
        }

        // Store Functions - Modernized
        function renderSidebar() {
            document.getElementById('sidebar-menu').innerHTML = sidebarLinks.map(item => {
                if (item.isSupport) {
                    return `
                    <a href="${item.link}" target="_blank" class="flex items-center gap-4 p-4 rounded-2xl font-semibold bg-gradient-to-r from-utama/10 to-sekunder/10 hover:from-utama/20 hover:to-sekunder/20 transition-all duration-300 group mt-2">
                        <div class="w-10 h-10 rounded-xl bg-utama flex items-center justify-center shadow-lg shadow-utama/20 group-hover:scale-110 transition-transform">
                            <i class="${item.icon} text-white"></i>
                        </div>
                        <div class="flex-1">
                            <p class="text-sm font-black uppercase tracking-wider">${item.name}</p>
                            <p class="text-[10px] text-slate-500">Fale conosco agora</p>
                        </div>
                        <i class="fas fa-external-link-alt text-xs text-utama"></i>
                    </a>`;
                }
                return `
                <a href="${item.link}" target="_blank" class="flex items-center gap-4 p-4 rounded-2xl font-semibold hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all duration-300 slide-in group">
                    <div class="w-10 h-10 rounded-xl bg-gradient-to-r from-utama/10 to-sekunder/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <i class="${item.icon} text-lg ${item.color}"></i>
                    </div>
                    <span class="text-sm flex-1">${item.name}</span>
                    <i class="fas fa-arrow-right text-xs text-slate-400 group-hover:text-utama group-hover:translate-x-1 transition-all"></i>
                </a>`;
            }).join('');
        }

        function renderCategories() {
            const container = document.getElementById('category-list');
            container.innerHTML = Object.keys(database).map(key => `
                <button onclick="pilihKategori('${key}')" id="btn-${key}" class="category-btn group flex flex-col items-center justify-center min-w-[90px] p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-kartuGelap hover:border-utama hover:shadow-md transition-all duration-300">
                    <i id="icon-${key}" class="${database[key].icon} text-xl mb-2 text-slate-400 group-hover:text-utama transition-colors"></i>
                    <span id="text-${key}" class="text-[10px] font-bold text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors text-center leading-tight">${database[key].name}</span>
                </button>
            `).join('');
        }


        function pilihKategori(key) {
            activeCategory = key;
            
            // Reset semua kategori ke style default (bersih/clean)
            Object.keys(database).forEach(k => {
                const btn = document.getElementById(`btn-${k}`);
                const icon = document.getElementById(`icon-${k}`);
                const text = document.getElementById(`text-${k}`);

                // Style Default (Tidak Aktif)
                btn.className = "category-btn group flex flex-col items-center justify-center min-w-[90px] h-[90px] p-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-kartuGelap hover:border-utama hover:shadow-lg transition-all duration-300 active:scale-95";
                icon.className = `${database[k].icon} text-2xl mb-2 text-slate-400 group-hover:text-utama transition-colors`;
                text.className = "text-[10px] font-bold text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors text-center leading-tight";
            });

            // Set Style Aktif (Solid Color, High Contrast)
            const activeBtn = document.getElementById(`btn-${key}`);
            const activeIcon = document.getElementById(`icon-${key}`);
            const activeText = document.getElementById(`text-${key}`);

            if(activeBtn) {
                // Style saat aktif: Gradient background, text putih
                activeBtn.className = "category-btn group flex flex-col items-center justify-center min-w-[90px] h-[90px] p-2 rounded-2xl bg-gradient-to-br from-utama to-sekunder shadow-lg shadow-utama/30 transform scale-105 transition-all duration-300";
                activeIcon.className = `${database[key].icon} text-2xl mb-2 text-white transition-colors`;
                activeText.className = "text-[10px] font-black text-white text-center leading-tight";
            }

            // Update judul
            document.getElementById('judul-produk').innerText = database[key].name.toUpperCase();
            
            // Render Inputs
            const inputContainer = document.getElementById('dynamic-inputs');
            inputContainer.innerHTML = database[key].inputs.map(inp => `
                <div class="animate-slide-up">
                    <label class="text-xs font-black uppercase text-slate-400 ml-1 mb-2 block">${inp.label}</label>
                    <input type="${inp.type}" id="input-${inp.id}" placeholder="${inp.placeholder}" class="modern-input w-full p-4 rounded-2xl focus:outline-none text-sm font-medium transition-all duration-300">
                </div>
            `).join('');

            // Render Products
            const grid = document.getElementById('grid-produk');
            grid.innerHTML = database[key].packages.map(item => {
                const isSelected = selectedProducts.includes(item.id);
                const badge = item.badge ? 
                    `<span class="${item.badge === 'popular' ? 'popular-badge' : item.badge === 'recommend' ? 'recommend-badge' : 'best-badge'} text-[9px] text-white px-3 py-1.5 rounded-full font-black absolute -top-2 -right-2 z-10 shadow-lg">${item.badge === 'popular' ? '🔥 POPULAR' : item.badge === 'recommend' ? '👑 RECOMMEND' : '💎 BEST'}</span>` : '';
                
	                const priceDisplay = item.hidePrice ? '' : `<div class="text-utama font-black text-lg">R$ ${item.price.toLocaleString()}</div>`;
	                const apiButton = item.apiUrl ? `
	                    <div class="mt-4">
	                        <a href="${item.apiUrl}" target="_blank" onclick="event.stopPropagation()" class="w-full py-3 rounded-xl bg-gradient-to-r from-utama to-sekunder text-white font-black text-[10px] uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:shadow-utama/30 transition-all active:scale-95">
	                            <i class="fas fa-external-link-alt"></i> Acessar API
	                        </a>
	                    </div>
	                ` : '';
	                const clickAction = item.apiUrl ? '' : `onclick="selectItem('${item.id}', this)"`;
	                const cursorStyle = item.apiUrl ? 'cursor-default' : 'cursor-pointer';

	                return `
	                <div ${clickAction} class="product-card relative bg-white dark:bg-kartuGelap/50 p-5 rounded-3xl border-2 ${isSelected ? 'border-utama product-selected' : 'border-transparent'} transition-all duration-300 ${cursorStyle} shadow-lg hover:shadow-xl">
	                    ${badge}
	                    <div class="flex justify-between items-start mb-4">
	                        <p class="font-black text-xs uppercase flex-1 pr-3">${item.name}</p>
	                        ${priceDisplay}
	                    </div>
	                    <div class="grid grid-cols-2 gap-3">
	                        ${item.specs.map(spec => `
	                            <div class="flex items-center gap-3">
	                                <div class="w-8 h-8 rounded-xl bg-gradient-to-r from-utama/10 to-sekunder/10 flex items-center justify-center shadow-inner">
	                                    <i class="fas ${spec.icon} text-xs text-utama"></i>
	                                </div>
	                                <span class="text-[10px] font-bold text-slate-700 dark:text-slate-300 flex-1">${spec.text}</span>
	                            </div>
	                        `).join('')}
	                    </div>
	                    ${apiButton}
	                    ${isSelected ? 
	                        `<div class="mt-4 text-center">
	                            <span class="text-xs text-utama font-black flex items-center justify-center gap-2"><i class="fas fa-check-circle"></i> produto</span>
	                        </div>` : ''}
	                </div>
	            `}).join('');
            
            updateSelectedCount();
        }

        function selectItem(itemId, element) {
            const index = selectedProducts.indexOf(itemId);
            if (index === -1) {
                selectedProducts.push(itemId);
                element.classList.add('product-selected', 'border-utama');
                element.classList.remove('border-transparent');
            } else {
                selectedProducts.splice(index, 1);
                element.classList.remove('product-selected', 'border-utama');
                element.classList.add('border-transparent');
            }
            
            // Update cart
            cart = selectedProducts.map(id => {
                const category = database[activeCategory];
                const product = category.packages.find(p => p.id === id);
                return {
                    category: category.name,
                    name: product.name,
                    price: product.price,
                    id: product.id
                };
            });
            
            updateCartCount();
            updateSelectedCount();
            updateCartDisplay();
        }

        function updateSelectedCount() {
            document.getElementById('selected-count').textContent = `${selectedProducts.length} produto`;
        }

        function updateCartCount() {
            document.getElementById('cart-count').textContent = cart.length;
        }

        function updateCartDisplay() {
            const cartItems = document.getElementById('cart-items');
            const cartTotal = document.getElementById('cart-total');
            
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="text-center py-10 text-slate-400">
                        <div class="w-20 h-20 rounded-full bg-gradient-to-r from-utama/10 to-sekunder/10 flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-shopping-cart text-3xl text-utama"></i>
                        </div>
                        <p class="text-sm font-bold mb-1">Keranjang kosong</p>
                        <p class="text-xs">Pilih produk terlebih dahulu</p>
                    </div>
                `;
                cartTotal.textContent = '';
                return;
            }
            
            let total = 0;
            cartItems.innerHTML = cart.map(item => {
                total += item.price;
                return `
                    <div class="flex justify-between items-center p-4 bg-slate-50 dark:bg-gelap/50 rounded-2xl slide-in border border-slate-100 dark:border-slate-800">
                        <div class="flex-1">
                            <p class="text-xs font-black uppercase">${item.name}</p>
                            <p class="text-[10px] text-slate-500">${item.category}</p>
                        </div>
                        <div class="text-utama font-black text-base">R$ ${item.price.toLocaleString()}</div>
                    </div>
                `;
            }).join('');
            
            cartTotal.textContent = `Total: R$ ${total.toLocaleString()}`;
        }

        function toggleCart() {
            updateCartDisplay();
            bukaModal('cart');
        }

        function resetSelection() {
            selectedProducts = [];
            cart = [];
            updateCartCount();
            updateSelectedCount();
            pilihKategori(activeCategory);
        }

        function bukaModal(type) {
            const modal = document.getElementById(`modal-${type}`);
            const content = document.getElementById(`modal-content-${type}`) || document.getElementById(`modal-${type}-content`);
            
            if (type === 'benefit') {
                document.getElementById('modal-benefit-title').innerText = "Informações do Site";
                document.getElementById('modal-benefit-subtitle').innerText = "Detalhes sobre nossa plataforma";
                document.getElementById('isi-keuntungan').innerHTML = `
                    <div class="space-y-4">
                        <p><b>Gilliardi Market</b> é uma plataforma digital focada em oferecer os melhores serviços de automação e desenvolvimento.</p>
                        <div class="grid grid-cols-1 gap-2">
                            <div class="flex items-center gap-2 text-xs"><i class="fas fa-check-circle text-utama"></i> Entrega Automática</div>
                            <div class="flex items-center gap-2 text-xs"><i class="fas fa-check-circle text-utama"></i> Suporte 24/7</div>
                            <div class="flex items-center gap-2 text-xs"><i class="fas fa-check-circle text-utama"></i> Segurança Garantida</div>
                        </div>
                        <p class="text-[10px] text-slate-500">Versão 2.0.4 - Desenvolvido com ❤️ por Gilliardi Lopes</p>
                    </div>
                `;
	            } else if (type === 'admin') {
	                const select = document.getElementById('admin-category');
	                select.innerHTML = Object.keys(database)
	                    .filter(key => database[key].name !== "REST'APIS")
	                    .map(key => 
	                        `<option value="${key}">${database[key].name}</option>`
	                    ).join('');
	            }
            
            modal.classList.add('modal-open');
            setTimeout(() => content.classList.add('modal-content-open'), 50);
        }

        function copyPix() {
            const pixKey = document.getElementById('pix-key').innerText;
            navigator.clipboard.writeText(pixKey).then(() => {
                alert("Chave PIX copiada com sucesso!");
            }).catch(err => {
                console.error('Erro ao copiar: ', err);
            });
        }

        function addSpecInput() {
            const container = document.getElementById('admin-specs');
            const div = document.createElement('div');
            div.className = 'flex gap-2 mt-2';
            div.innerHTML = `
                <input type="text" placeholder="Nova especificação" class="spec-input flex-1 p-4 rounded-2xl bg-slate-50 dark:bg-gelap/50 border border-slate-100 dark:border-slate-800 text-sm font-bold outline-none focus:border-utama transition-all">
                <button type="button" onclick="this.parentElement.remove()" class="w-12 h-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"><i class="fas fa-trash"></i></button>
            `;
            container.appendChild(div);
        }

        function addProduct(event) {
            event.preventDefault();
            const category = document.getElementById('admin-category').value;
            const name = document.getElementById('admin-name').value;
            const price = parseInt(document.getElementById('admin-price').value);
            const badge = document.getElementById('admin-badge').value;
            const icon = document.getElementById('admin-icon').value || 'fa-box';
            
            const specInputs = document.querySelectorAll('.spec-input');
            const specs = Array.from(specInputs)
                .map(input => input.value)
                .filter(val => val !== "")
                .map(text => ({ icon: icon, text: text }));

            if (specs.length === 0) {
                alert("Adicione pelo menos uma especificação!");
                return;
            }

            const newProduct = {
                id: name.toLowerCase().replace(/\s+/g, '-'),
                name: name,
                price: price,
                badge: badge || undefined,
                specs: specs
            };

            database[category].packages.push(newProduct);
            
            alert("Produto adicionado com sucesso!");
            document.getElementById('admin-form').reset();
            document.getElementById('admin-specs').innerHTML = `
                <label class="text-[10px] font-black uppercase text-slate-400 ml-2 mb-1 block">Especificações (Mínimo 1)</label>
                <div class="flex gap-2">
                    <input type="text" placeholder="Ex: Versão 5.6.0" class="spec-input flex-1 p-4 rounded-2xl bg-slate-50 dark:bg-gelap/50 border border-slate-100 dark:border-slate-800 text-sm font-bold outline-none focus:border-utama transition-all">
                    <button type="button" onclick="addSpecInput()" class="w-12 h-12 rounded-2xl bg-utama/10 text-utama flex items-center justify-center hover:bg-utama hover:text-white transition-all"><i class="fas fa-plus"></i></button>
                </div>
            `;
            
            tutupModal('admin');
            pilihKategori(activeCategory); // Atualiza a tela se estiver na categoria modificada
        }

        function tutupModal(type) {
            const modal = document.getElementById(`modal-${type}`);
            const content = document.getElementById(`modal-content-${type}`) || document.getElementById(`modal-${type}-content`);
            content.classList.remove('modal-content-open');
            setTimeout(() => modal.classList.remove('modal-open'), 300);
        }

        function openCheckoutModal() {
            if (selectedProducts.length === 0) { 
                alert("Pilih produk dulu!"); 
                return; 
            }
            
            // Validasi input
            let valid = true;
            database[activeCategory].inputs.forEach(inp => {
                const val = document.getElementById(`input-${inp.id}`).value;
                if (!val) valid = false;
            });
            
            if (!valid) { 
                alert("Lengkapi semua data!"); 
                return; 
            }
            
            // Prepare checkout details
            const details = document.getElementById('checkout-details');
            let html = '<div class="font-black text-utama mb-3 text-sm">Seu produto</div>';
            
            cart.forEach(item => {
                html += `<div class="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-700/50 last:border-0">
                    <span class="text-xs">${item.name}</span>
                    <span class="text-xs font-bold text-utama">R$ ${item.price.toLocaleString()}</span>
                </div>`;
            });
            
            // Add total
            const total = cart.reduce((sum, item) => sum + item.price, 0);
            html += `<div class="flex justify-between items-center py-3 mt-2 border-t border-slate-200 dark:border-slate-700">
                <span class="text-sm font-black">Total</span>
                <span class="text-lg font-black text-utama">R$ ${total.toLocaleString()}</span>
            </div>`;
            
            // Add user data
            html += '<div class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">';
            database[activeCategory].inputs.forEach(inp => {
                const val = document.getElementById(`input-${inp.id}`).value;
                html += `<div class="text-xs mb-2"><span class="font-bold">${inp.label}:</span> ${val}</div>`;
            });
            html += '</div>';
            
            details.innerHTML = html;
            bukaModal('checkout');
        }

        function checkoutWA() {
            let message = `Halo Elaina Market, saya ingin membeli:\n\n`;
            
            cart.forEach(item => {
                message += `• ${item.name} - R$ ${item.price.toLocaleString()}\n`;
            });
            
            message += `\nKategori: ${database[activeCategory].name}\n`;
            
            database[activeCategory].inputs.forEach(inp => {
                const val = document.getElementById(`input-${inp.id}`).value;
                message += `${inp.label}: ${val}\n`;
            });
            
            const total = cart.reduce((sum, item) => sum + item.price, 0);
            message += `\nTotal: R$ ${total.toLocaleString()}`;
            
            const encodedMessage = encodeURIComponent(message);
            window.open(`https://wa.me/${WA_NUMBER}?text=${encodedMessage}`, '_blank');
        }

        function checkoutTelegram() {
            let message = `Halo @${TELEGRAM_USER}, saya ingin membeli:\n\n`;
            
            cart.forEach(item => {
                message += `• ${item.name} - R$ ${item.price.toLocaleString()}\n`;
            });
            
            message += `\nKategori: ${database[activeCategory].name}\n`;
            
            database[activeCategory].inputs.forEach(inp => {
                const val = document.getElementById(`input-${inp.id}`).value;
                message += `${inp.label}: ${val}\n`;
            });
            
            const total = cart.reduce((sum, item) => sum + item.price, 0);
            message += `\nTotal: R$ ${total.toLocaleString()}`;
            
            const encodedMessage = encodeURIComponent(message);
            window.open(`https://t.me/${TELEGRAM_USER}?text=${encodedMessage}`, '_blank');
        }

        function changeTheme() {
            const isDark = document.documentElement.classList.toggle('dark');
            document.getElementById('theme-icon').className = isDark ? 'fas fa-sun' : 'fas fa-moon';
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        }

        function toggleMusic() {
            const audio = document.getElementById('bg-music');
            const icon = document.getElementById('music-icon');
            const disk = document.getElementById('music-disk');
            
            if (audio.paused) {
                audio.play();
                icon.className = 'fas fa-pause';
                disk.classList.add('animate-spin');
            } else {
                audio.pause();
                icon.className = 'fas fa-play';
                disk.classList.remove('animate-spin');
            }
        }

        function toggleMenu() { 
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebar-overlay');
            const isOpen = sidebar.classList.contains('-translate-x-full');
            
            if (isOpen) {
                sidebar.classList.remove('-translate-x-full');
                overlay.classList.remove('hidden');
            } else {
                sidebar.classList.add('-translate-x-full');
                overlay.classList.add('hidden');
            }
        }

			        function createParticles() {
			            const container = document.getElementById('particles-container');
			            if (!container) return;
			            
			            const particleCount = 40;
			            
			            for (let i = 0; i < particleCount; i++) {
			                const particle = document.createElement('div');
			                particle.className = 'particle';
			                
			                const size = Math.random() * 5 + 2 + 'px';
			                particle.style.width = size;
			                particle.style.height = size;
			                
			                particle.style.left = Math.random() * 100 + 'vw';
			                particle.style.animationDuration = (Math.random() * 10 + 5) + 's';
			                particle.style.animationDelay = Math.random() * 5 + 's';
			                
			                container.appendChild(particle);
			            }
			        }

	        window.onload = () => {
	            // Load theme
	            if (localStorage.getItem('theme') === 'light') {
	                document.documentElement.classList.remove('dark');
	                document.getElementById('theme-icon').className = 'fas fa-moon';
	            }
	            
	            // Initialize
	            initCarousel();
	            startCarousel();
	            renderSidebar();
	            renderCategories();
	            pilihKategori('vps');
		            updateCartCount();
		            createParticles();
	            
	            // Add overlay for sidebar
	            const overlay = document.createElement('div');
	            overlay.id = 'sidebar-overlay';
	            overlay.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm z-40 hidden';
	            overlay.onclick = toggleMenu;
	            document.body.appendChild(overlay);
	        };
        
        