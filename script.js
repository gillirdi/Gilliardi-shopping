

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

//PRODUTOS AQUI\\
        const database = {
            panel_silver: {
                name: "HOSPEDAGEM",
                icon: "fas fa-server",
                inputs: [],
                packages: [
                    { 
                        id: "hostinger-main", 
                        name: "NodzHostinger", 
                        price: 0, 
                        hidePrice: true,
                        apiUrl: "https://loja.nodzhostinger.com.br/home",
                        specs: [
                            { icon: "fa-bolt", text: "Alta Performance" }, 
                            { icon: "fa-shield-alt", text: "Segurança Máxima" }, 
                            { icon: "fa-server", text: "Uptime 99.9%" }, 
                            { icon: "fa-headset", text: "Suporte 24 hrs" }
                        ] 
                    },
                    
                    
                    
                    
                ]
            },
            access_panel: {
                name: "MÉTODOS VIPs",
                icon: "fas fa-users-cog",           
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
            { name: "Instagram", icon: "fab fa-instagram", link: "https://instagram.com/gilliardi_lopes", color: "text-pink-500" },
            { name: "WhatsApp", icon: "fab fa-whatsapp", link: `https://wa.me/${WA_NUMBER}`, color: "text-green-500" },
            { name: "Telegram", icon: "fab fa-telegram", link: `https://t.me/${TELEGRAM_USER}`, color: "text-blue-500" },
            { name: "Suporte 24h", icon: "fas fa-headset", link: `https://wa.me/${WA_NUMBER}`, color: "text-utama", isSupport: true }
        ];

        let selectedProducts = [];
        let activeCategory = null;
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
            const categoryLinks = Object.keys(database).map(key => `
                <div onclick="pilihKategori('${key}'); toggleMenu()" class="flex items-center gap-4 p-3 pl-10 rounded-2xl font-medium hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all duration-300 group cursor-pointer">
                    <div class="w-7 h-7 rounded-lg bg-gradient-to-r from-utama/5 to-sekunder/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <i class="${database[key].icon} text-[10px] text-slate-400 group-hover:text-utama"></i>
                    </div>
                    <span class="text-[11px] flex-1 text-slate-500 dark:text-slate-400 group-hover:text-utama">${database[key].name}</span>
                </div>
            `).join('');

            const staticLinks = `
                <div onclick="location.reload()" class="flex items-center gap-4 p-4 rounded-2xl font-semibold bg-utama text-white shadow-lg shadow-utama/30 mb-2 cursor-pointer">
                    <div class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                        <i class="fas fa-home text-lg"></i>
                    </div>
                    <span class="text-sm flex-1">Início</span>
                </div>
                <div class="mb-2">
                    <div onclick="const sub = document.getElementById('submenu-produtos'); sub.classList.toggle('hidden'); this.querySelector('.arrow-icon').classList.toggle('rotate-180')" class="flex items-center gap-4 p-4 rounded-2xl font-semibold hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all duration-300 group cursor-pointer">
                        <div class="w-10 h-10 rounded-xl bg-gradient-to-r from-utama/10 to-sekunder/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <i class="fas fa-shopping-bag text-lg text-slate-400 group-hover:text-utama"></i>
                        </div>
                        <span class="text-sm flex-1">Produtos</span>
                        <i class="fas fa-chevron-down text-[10px] text-slate-400 arrow-icon transition-transform"></i>
                    </div>
                    <div id="submenu-produtos" class="mt-1 space-y-1 hidden">
                        ${categoryLinks}
                    </div>
                </div>
                <div onclick="bukaModal('history')" class="flex items-center gap-4 p-4 rounded-2xl font-semibold hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all duration-300 group cursor-pointer">
                    <div class="w-10 h-10 rounded-xl bg-gradient-to-r from-utama/10 to-sekunder/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <i class="fas fa-history text-lg text-slate-400 group-hover:text-utama"></i>
                    </div>
                    <span class="text-sm flex-1">Histórico</span>
                </div>
                <div onclick="bukaModal('settings')" class="flex items-center gap-4 p-4 rounded-2xl font-semibold hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all duration-300 group cursor-pointer mb-4">
                    <div class="w-10 h-10 rounded-xl bg-gradient-to-r from-utama/10 to-sekunder/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <i class="fas fa-cog text-lg text-slate-400 group-hover:text-utama"></i>
                    </div>
                    <span class="text-sm flex-1">Configurações</span>
                </div>
                <div class="h-px bg-slate-100 dark:bg-slate-800 my-4"></div>
            `;

            const socialLinks = sidebarLinks.map(item => {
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

            document.getElementById('sidebar-menu').innerHTML = staticLinks + socialLinks;
        }

        function renderCategories() {
            const container = document.getElementById('category-list');
            container.innerHTML = Object.keys(database).map(key => `
                <button onclick="pilihKategori('${key}')" id="btn-${key}" class="category-btn group flex flex-col items-center justify-center min-w-[100px] p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-kartuGelap hover:border-utama hover:shadow-md transition-all duration-300">
                    <i id="icon-${key}" class="${database[key].icon} text-xl mb-2 text-slate-400 group-hover:text-utama transition-colors"></i>
                    <span id="text-${key}" class="text-[10px] font-bold text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors text-center leading-tight">${database[key].name}</span>
                </button>
            `).join('');
        }


        function pilihKategori(key) {
            if (!key) return;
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
	                            <i class="fas fa-external-link-alt"></i> Acessar 🔗 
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
            const category = database[activeCategory];
            const product = category.packages.find(p => p.id === itemId);

            if (index === -1) {
                selectedProducts.push(itemId);
                element.classList.add('product-selected', 'border-utama');
                element.classList.remove('border-transparent');
                addHistory('Carrinho', `Adicionou ${product.name} ao carrinho`);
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

        function verificarLogin(event) {
            event.preventDefault();
            const username = document.getElementById('admin-username').value;
            const password = document.getElementById('admin-password').value;
            
            // Credenciais corretas: Gilliardi e 2026
            if (username === 'Gilliardi' && password === '2026') {
                tutupModal('admin-login');
                setTimeout(() => bukaModal('admin'), 300);
            } else {
                alert('Usuário ou senha incorretos!');
                document.getElementById('admin-username').value = '';
                document.getElementById('admin-password').value = '';
            }
        }

        function addHistory(action, detail) {
            const history = JSON.parse(localStorage.getItem('site_history') || '[]');
            history.unshift({
                action,
                detail,
                time: new Date().toLocaleString('pt-BR')
            });
            localStorage.setItem('site_history', JSON.stringify(history.slice(0, 20)));
        }

        function renderHistory() {
            const container = document.getElementById('history-list');
            const history = JSON.parse(localStorage.getItem('site_history') || '[]');
            
            if (history.length === 0) {
                container.innerHTML = '<p class="text-center py-8 text-slate-400 text-xs font-bold">Nenhuma atividade recente</p>';
                return;
            }
            
            container.innerHTML = history.map(item => `
                <div class="p-4 rounded-2xl bg-slate-50 dark:bg-gelap/50 border border-slate-100 dark:border-slate-800 slide-in">
                    <p class="text-[10px] font-black uppercase text-utama mb-1">${item.action}</p>
                    <p class="text-xs font-bold text-slate-700 dark:text-slate-200">${item.detail}</p>
                    <p class="text-[9px] text-slate-400 mt-2 flex items-center gap-1"><i class="far fa-clock"></i> ${item.time}</p>
                </div>
            `).join('');
        }

        function setThemeColor(color) {
            document.documentElement.style.setProperty('--utama', color);
            localStorage.setItem('theme_color', color);
            
            // Atualizar Tailwind config dinamicamente (simulado via injeção de style)
            let styleTag = document.getElementById('dynamic-theme');
            if (!styleTag) {
                styleTag = document.createElement('style');
                styleTag.id = 'dynamic-theme';
                document.head.appendChild(styleTag);
            }
            styleTag.innerHTML = `
                :root { --utama: ${color}; }
                .text-utama { color: ${color} !important; }
                .bg-utama { background-color: ${color} !important; }
                .border-utama { border-color: ${color} !important; }
                .from-utama { --tw-gradient-from: ${color} !important; --tw-gradient-to: rgb(244 63 94 / 0) !important; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to) !important; }
                .shadow-utama\\/30 { --tw-shadow-color: ${color}50 !important; --tw-shadow: var(--tw-shadow-colored) !important; }
            `;
            
            // Feedback visual nos botões de cor
            document.querySelectorAll('#modal-settings button').forEach(btn => {
                if (btn.style.backgroundColor === color || btn.classList.contains('bg-['+color+']')) {
                    btn.classList.add('border-white');
                } else {
                    btn.classList.remove('border-white');
                }
            });
            
            addHistory('Configuração', `Cor do tema alterada para ${color}`);
        }

        function setDesignStyle(style) {
            localStorage.setItem('design_style', style);
            if (style === 'minimal') {
                document.body.classList.add('minimal-design');
                addHistory('Configuração', 'Estilo de design alterado para Minimalista');
            } else {
                document.body.classList.remove('minimal-design');
                addHistory('Configuração', 'Estilo de design alterado para Moderno');
            }
            
            // Atualizar UI dos botões
            const buttons = document.querySelectorAll('[onclick^="setDesignStyle"]');
            buttons.forEach(btn => {
                const isTarget = btn.getAttribute('onclick').includes(style);
                btn.classList.toggle('border-utama', isTarget);
                btn.classList.toggle('border-transparent', !isTarget);
                const icon = btn.querySelector('i');
                icon.className = isTarget ? 'fas fa-check-circle text-utama' : 'fas fa-circle text-slate-200 dark:text-slate-800';
            });
        }

        function resetSettings() {
            if (confirm('Deseja resetar todas as configurações?')) {
                localStorage.removeItem('theme_color');
                localStorage.removeItem('design_style');
                localStorage.removeItem('site_history');
                location.reload();
            }
        }

        function bukaModal(type) {
            const modal = document.getElementById(`modal-${type}`);
            const content = document.getElementById(`modal-content-${type}`) || document.getElementById(`modal-${type}-content`);
            
            if (type === 'history') {
                renderHistory();
            }
            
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
		                    .filter(key => database[key].name !== "REST'APIS" && key !== "panel_silver")
		                    .map(key => 
		                        `<option value="${key}">${database[key].name}</option>`
		                    ).join('');
		            }
            
            if (type === 'music-player') {
                initPlaylist();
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
                alert("Você ainda não tem produtos!"); 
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

        function createMusicNotes() {
            const container = document.getElementById('music-notes-container');
            if (!container) return;
            
            const notes = ['♪', '♫', '♬'];
            const note = document.createElement('div');
            note.className = 'music-note';
            note.textContent = notes[Math.floor(Math.random() * notes.length)];
            note.style.left = Math.random() * 100 + '%';
            note.style.color = ['#f43f5e', '#3b82f6', '#10b981', '#8b5cf6'][Math.floor(Math.random() * 4)];
            
            container.appendChild(note);
            
            setTimeout(() => note.remove(), 3000);
        }

        // Playlist de músicas (carregada via JSON)
        let playlist = [
            { title: 'Coding Vibes', artist: 'Lo-fi Beats', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
            { title: 'Digital Dreams', artist: 'Synthwave', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
            { title: 'Night Code', artist: 'Electronic', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
            { title: 'Dev Mode', artist: 'Ambient', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
            { title: 'Focus Time', artist: 'Chill Beats', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' }
        ];
        let currentSongIndex = 0;

        async function loadPlaylist() {
            // Renderiza a lista padrão imediatamente
            initPlaylist();
            updateSongUI(0, false);

            try {
                const response = await fetch('songs.json');
                if (response.ok) {
                    const data = await response.json();
                    if (Array.isArray(data) && data.length > 0) {
                        playlist = data;
                        // Atualiza a lista com os dados do JSON
                        initPlaylist();
                        updateSongUI(0, false);
                    }
                }
            } catch (error) {
                console.error('Erro ao carregar playlist JSON:', error);
            }
        }
        
        function initPlaylist() {
            const container = document.getElementById('playlist-container');
            if (!container) return;
            container.innerHTML = '';
            
            playlist.forEach((song, index) => {
                const songElement = document.createElement('div');
                songElement.className = `p-3 rounded-2xl cursor-pointer transition-all ${
                    index === currentSongIndex 
                        ? 'bg-utama/20 border border-utama/50' 
                        : 'bg-slate-50 dark:bg-kartuGelap/50 border border-transparent hover:border-utama/20'
                }`;
                songElement.innerHTML = `
                    <div class="flex items-center gap-2">
                        <div class="w-8 h-8 rounded-lg bg-utama/20 flex items-center justify-center text-utama text-xs font-black">${index + 1}</div>
                        <div class="flex-1">
                            <p class="text-xs font-black text-slate-800 dark:text-slate-200">${song.title}</p>
                            <p class="text-[9px] text-slate-500">${song.artist}</p>
                        </div>
                        <i class="fas fa-play text-utama text-xs opacity-0 group-hover:opacity-100"></i>
                    </div>
                `;
                songElement.onclick = () => loadSong(index);
                container.appendChild(songElement);
            });
        }

        function updateSongUI(index, shouldPlay = true) {
            if (!playlist || playlist.length === 0 || !playlist[index]) return;
            currentSongIndex = index;
            const song = playlist[index];
            const audio = document.getElementById('bg-music');
            if (!audio) return;
            
            const source = audio.querySelector('source');
            if (source) {
                source.src = song.url;
                audio.load();
            }
            
            if (shouldPlay) {
                audio.play().catch(e => console.log("Autoplay bloqueado ou erro ao tocar:", e));
                if(document.getElementById('music-icon')) document.getElementById('music-icon').className = 'fas fa-pause';
                if(document.getElementById('player-music-icon')) document.getElementById('player-music-icon').className = 'fas fa-pause';
                if(document.getElementById('music-disk')) document.getElementById('music-disk').classList.add('animate-spin');
                
                // Iniciar efeito de notas caindo
                if (audio.musicNoteInterval) clearInterval(audio.musicNoteInterval);
                const musicNoteInterval = setInterval(() => {
                    if (audio.paused) {
                        clearInterval(musicNoteInterval);
                    } else {
                        createMusicNotes();
                    }
                }, 300);
                audio.musicNoteInterval = musicNoteInterval;
            } else {
                if(document.getElementById('music-icon')) document.getElementById('music-icon').className = 'fas fa-play';
                if(document.getElementById('player-music-icon')) document.getElementById('player-music-icon').className = 'fas fa-play';
                if(document.getElementById('music-disk')) document.getElementById('music-disk').classList.remove('animate-spin');
            }
            
            // Atualizar UI de texto
            if(document.getElementById('current-song-title')) document.getElementById('current-song-title').textContent = song.title;
            if(document.getElementById('current-song-artist')) document.getElementById('current-song-artist').textContent = song.artist;
            if(document.getElementById('player-current-title')) document.getElementById('player-current-title').textContent = song.title;
            if(document.getElementById('player-current-artist')) document.getElementById('player-current-artist').textContent = song.artist;
            
            initPlaylist();
        }
        
        function loadSong(index) {
            updateSongUI(index, true);
        }
        
        function nextSong() {
            currentSongIndex = (currentSongIndex + 1) % playlist.length;
            loadSong(currentSongIndex);
        }
        
        function previousSong() {
            currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
            loadSong(currentSongIndex);
        }
        
        function setVolume(value) {
            const audio = document.getElementById('bg-music');
            audio.volume = value / 100;
            document.getElementById('volume-display').textContent = value + '%';
        }

        function toggleMusic() {
            const audio = document.getElementById('bg-music');
            const icon = document.getElementById('music-icon');
            const playerIcon = document.getElementById('player-music-icon');
            const disk = document.getElementById('music-disk');
            
            if (audio.paused) {
                audio.play();
                icon.className = 'fas fa-pause';
                playerIcon.className = 'fas fa-pause';
                disk.classList.add('animate-spin');
                
                // Iniciar efeito de notas caindo
                const musicNoteInterval = setInterval(() => {
                    if (audio.paused) {
                        clearInterval(musicNoteInterval);
                    } else {
                        createMusicNotes();
                    }
                }, 300);
                
                // Armazenar o intervalo no elemento de áudio para poder parar depois
                audio.musicNoteInterval = musicNoteInterval;
            } else {
                audio.pause();
                icon.className = 'fas fa-play';
                playerIcon.className = 'fas fa-play';
                disk.classList.remove('animate-spin');
                
                // Parar efeito de notas caindo
                if (audio.musicNoteInterval) {
                    clearInterval(audio.musicNoteInterval);
                }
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

        async function loadExternalComponents() {
            try {
                const [loadingRes, termsRes] = await Promise.all([
                    fetch('loading.html'),
                    fetch('terms.html')
                ]);
                
                const loadingHtml = await loadingRes.text();
                const termsHtml = await termsRes.text();
                
                document.getElementById('loading-container').innerHTML = loadingHtml;
                document.getElementById('terms-container').innerHTML = termsHtml;
                
                // Inicializa as funcionalidades após carregar o HTML
                initAdditionalFeatures();
            } catch (error) {
                console.error('Erro ao carregar componentes:', error);
                // Fallback caso falhe o carregamento
                document.body.classList.remove('loading');
            }
        }

        // Inicia o carregamento dos componentes externos imediatamente
        loadExternalComponents();

        window.onload = () => {
            // Load theme
            if (localStorage.getItem('theme') === 'light') {
                document.documentElement.classList.remove('dark');
                const themeIcon = document.getElementById('theme-icon');
                if (themeIcon) themeIcon.className = 'fas fa-moon';
            }

            // Load Custom Settings
            const savedColor = localStorage.getItem('theme_color');
            if (savedColor) setThemeColor(savedColor);

            const savedStyle = localStorage.getItem('design_style');
            if (savedStyle) setDesignStyle(savedStyle);
            
            // Initialize
            initCarousel();
            startCarousel();
            renderSidebar();
            renderCategories();
            updateCartCount();
            createParticles();
            loadPlaylist();
            
            // Add overlay for sidebar if not exists
            if (!document.getElementById('sidebar-overlay')) {
                const overlay = document.createElement('div');
                overlay.id = 'sidebar-overlay';
                overlay.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm z-40 hidden';
                overlay.onclick = toggleMenu;
                document.body.appendChild(overlay);
            }
            
            addHistory('Acesso', 'Bem-vindo de volta ao Gilliardi Market!');
        };

        function initAdditionalFeatures() {
            // 1. Partículas no Loading
            if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js-loader')) {
                particlesJS("particles-js-loader", {
                    "particles": {
                        "number": { "value": 50, "density": { "enable": true, "value_area": 800 } },
                        "color": { "value": ["#f43f5e", "#3b82f6", "#10b981"] },
                        "shape": { "type": "circle" },
                        "opacity": { "value": 0.4, "random": true },
                        "size": { "value": 2, "random": true },
                        "line_linked": { "enable": true, "distance": 150, "color": "#f43f5e", "opacity": 0.1, "width": 1 },
                        "move": { "enable": true, "speed": 1, "direction": "none", "random": false, "straight": false, "out_mode": "out" }
                    },
                    "interactivity": {
                        "detect_on": "canvas",
                        "events": { "onhover": { "enable": true, "mode": "repulse" }, "resize": true },
                        "modes": { "repulse": { "distance": 100, "duration": 0.4 } }
                    },
                    "retina_detect": true
                });
            }

            // 2. Relógio
            const updateClock = () => {
                const clockElement = document.getElementById('digital-clock');
                if (clockElement) {
                    const now = new Date();
                    clockElement.textContent = now.toLocaleTimeString('pt-BR', { hour12: false });
                }
            };
            updateClock();
            setInterval(updateClock, 1000);

            // 3. Bateria
            const updateBattery = async () => {
                const batteryLevel = document.getElementById('battery-level');
                const batteryIcon = document.getElementById('battery-icon');
                if (!batteryLevel || !batteryIcon) return;
                try {
                    if (navigator.getBattery) {
                        const battery = await navigator.getBattery();
                        const updateUI = () => {
                            const level = Math.round(battery.level * 100);
                            batteryLevel.textContent = `${level}%`;
                            if (battery.charging) {
                                batteryIcon.className = 'fas fa-battery-charging text-green-500';
                            } else if (level <= 20) {
                                batteryIcon.className = 'fas fa-battery-quarter text-red-500';
                            } else if (level <= 50) {
                                batteryIcon.className = 'fas fa-battery-half text-yellow-500';
                            } else {
                                batteryIcon.className = 'fas fa-battery-full text-green-500';
                            }
                        };
                        updateUI();
                        battery.addEventListener('levelchange', updateUI);
                        battery.addEventListener('chargingchange', updateUI);
                    } else {
                        batteryLevel.textContent = '100%';
                    }
                } catch (e) { batteryLevel.textContent = '100%'; }
            };
            updateBattery();

            // 4. Finalizar Loading e Mostrar Termos
            setTimeout(() => {
                const loadingScreen = document.getElementById('loading-screen');
                const loadingContainer = document.getElementById('loading-container');
                
                if (loadingScreen) {
                    loadingScreen.style.opacity = '0';
                    setTimeout(() => {
                        loadingScreen.style.display = 'none';
                        if (loadingContainer) loadingContainer.style.display = 'none'; // Esconde o container fixo
                        document.body.classList.remove('loading');
                        
                        const modal = document.getElementById('modal-terms');
                        if (modal) {
                            modal.classList.remove('pointer-events-none');
                            modal.style.opacity = '1';
                            const content = modal.querySelector('.glass-card');
                            if (content) content.style.transform = 'scale(1)';
                        }
                    }, 500);
                }
            }, 2500);
        }

        function acceptTerms() {
            const modal = document.getElementById('modal-terms');
            if (modal) {
                const content = modal.querySelector('.glass-card');
                if (content) content.style.transform = 'scale(0.9)';
                modal.style.opacity = '0';
                setTimeout(() => {
                    modal.classList.add('pointer-events-none');
                }, 500);
            }
        }
        
        