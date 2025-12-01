// Навигация и плавная прокрутка
class Navigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('.section');
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateActiveLink();
    }

    bindEvents() {
        // Обработчики кликов по навигации
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.scrollToSection(targetId);
            });
        });

        // Обновление активной ссылки при прокрутке
        window.addEventListener('scroll', () => {
            this.updateActiveLink();
        });
    }

    scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const offsetTop = section.offsetTop - 80; // Учитываем высоту навбара
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    updateActiveLink() {
        const scrollPos = window.scrollY + 100;
        
        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// Система табов для серверов
class TabSystem {
    constructor() {
        this.tabButtons = document.querySelectorAll('.tab-button');
        this.tabContents = document.querySelectorAll('.tab-content');
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        this.tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabName = button.getAttribute('data-tab');
                this.switchTab(tabName);
            });
        });
    }

    switchTab(tabName) {
        // Убираем активные классы
        this.tabButtons.forEach(btn => btn.classList.remove('active'));
        this.tabContents.forEach(content => content.classList.remove('active'));
        
        // Добавляем активные классы
        const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
        const activeContent = document.getElementById(tabName);
        
        if (activeButton && activeContent) {
            activeButton.classList.add('active');
            activeContent.classList.add('active');
        }
    }
}

// Система фильтрации игр
class GameFilter {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-button');
        this.gameCards = document.querySelectorAll('.game-card');
        this.playButtons = document.querySelectorAll('.play-button');
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        // Фильтр по жанрам
        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const genre = button.getAttribute('data-genre');
                this.filterGames(genre);
                this.setActiveFilter(button);
            });
        });

        // Обработчики кнопок "Играть"
        this.playButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const gameCard = e.target.closest('.game-card');
                const gameTitle = gameCard.querySelector('.game-title').textContent;
                this.showGameInfo(gameTitle);
            });
        });
    }

    filterGames(selectedGenre) {
        this.gameCards.forEach(card => {
            const cardGenre = card.getAttribute('data-genre');
            
            if (selectedGenre === 'all') {
                card.classList.remove('hidden');
                this.animateCardIn(card);
            } else {
                // Проверяем совпадение жанров
                const genreMap = {
                    'simulator': ['simulator'],
                    'roleplay': ['roleplay'],
                    'action': ['action'],
                    'strategy': ['strategy'],
                    'horror': ['horror']
                };
                
                if (genreMap[selectedGenre] && genreMap[selectedGenre].includes(cardGenre)) {
                    card.classList.remove('hidden');
                    this.animateCardIn(card);
                } else {
                    card.classList.add('hidden');
                }
            }
        });
    }

    setActiveFilter(activeButton) {
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        activeButton.classList.add('active');
    }

    animateCardIn(card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 50);
    }

    showGameInfo(gameTitle) {
        // Создаем модальное окно с информацией об игре
        const modal = this.createModal(gameTitle);
        document.body.appendChild(modal);
        
        // Анимация появления
        setTimeout(() => {
            modal.style.opacity = '1';
            modal.querySelector('.modal-content').style.transform = 'scale(1)';
        }, 10);
        
        // Закрытие через 3 секунды
        setTimeout(() => {
            this.closeModal(modal);
        }, 3000);
    }

    createModal(gameTitle) {
        const modal = document.createElement('div');
        modal.className = 'game-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        const content = document.createElement('div');
        content.className = 'modal-content';
        content.style.cssText = `
            background: linear-gradient(135deg, var(--card-bg), var(--dark-bg-2));
            padding: 30px;
            border-radius: 15px;
            text-align: center;
            max-width: 400px;
            margin: 20px;
            border: 2px solid var(--accent-cyan);
            box-shadow: 0 20px 40px rgba(0, 217, 255, 0.3);
            transform: scale(0.8);
            transition: transform 0.3s ease;
        `;
        
        content.innerHTML = `
            <div style="font-size: 48px; margin-bottom: 20px;">🎮</div>
            <h3 style="color: var(--accent-cyan); margin-bottom: 15px; font-size: 24px;">${gameTitle}</h3>
            <p style="color: var(--text-light); margin-bottom: 20px; line-height: 1.5;">
                Чтобы играть в эту игру, найдите её в каталоге Roblox:
            </p>
            <div style="background: rgba(0, 217, 255, 0.1); padding: 15px; border-radius: 10px; margin-bottom: 20px;">
                <p style="color: var(--text-white); margin: 0; font-weight: 500;">
                    1. Откройте roblox.com<br>
                    2. Введите "${gameTitle}" в поиске<br>
                    3. Нажмите "Играть"!
                </p>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: linear-gradient(45deg, var(--primary-blue), var(--accent-cyan));
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 20px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 5px 15px rgba(0,217,255,0.4)';" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                Понятно!
            </button>
        `;
        
        modal.appendChild(content);
        
        // Закрытие по клику вне модала
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
        
        return modal;
    }

    closeModal(modal) {
        modal.style.opacity = '0';
        modal.querySelector('.modal-content').style.transform = 'scale(0.8)';
        setTimeout(() => {
            if (modal.parentElement) {
                modal.remove();
            }
        }, 300);
    }
}

// Кнопка "Наверх"
class BackToTop {
    constructor() {
        this.button = document.getElementById('back-to-top');
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        // Показать/скрыть кнопку при прокрутке
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                this.button.classList.add('visible');
            } else {
                this.button.classList.remove('visible');
            }
        });

        // Прокрутка наверх при клике
        this.button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Анимации при появлении элементов в области видимости
class ScrollAnimations {
    constructor() {
        this.animatedElements = document.querySelectorAll('.step-card, .feature-card, .style-card, .setting-card');
        this.init();
    }

    init() {
        this.createObserver();
    }

    createObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, options);

        // Изначально скрываем элементы
        this.animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    }
}

// Эффекты при наведении на карточки стилей
class StyleCardEffects {
    constructor() {
        this.styleCards = document.querySelectorAll('.style-card');
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        this.styleCards.forEach(card => {
            const colorDots = card.querySelectorAll('.color-dot');
            
            card.addEventListener('mouseenter', () => {
                colorDots.forEach((dot, index) => {
                    setTimeout(() => {
                        dot.style.transform = 'scale(1.2)';
                        dot.style.transition = 'transform 0.2s ease';
                    }, index * 50);
                });
            });
            
            card.addEventListener('mouseleave', () => {
                colorDots.forEach(dot => {
                    dot.style.transform = 'scale(1)';
                });
            });
        });
    }
}

// Система расширяемых секций
class ExpandableSections {
    constructor() {
        this.createExpandButtons();
    }

    createExpandButtons() {
        // Добавляем кнопки раскрытия для больших секций
        const sections = document.querySelectorAll('.steps-container, .popular-styles');
        
        sections.forEach(section => {
            const header = section.querySelector('h3');
            if (header) {
                const expandButton = document.createElement('button');
                expandButton.innerHTML = '▼';
                expandButton.className = 'expand-button';
                expandButton.style.cssText = `
                    background: none;
                    border: none;
                    color: var(--accent-cyan);
                    font-size: 20px;
                    margin-left: 15px;
                    cursor: pointer;
                    transition: transform 0.3s ease;
                `;
                
                header.appendChild(expandButton);
                
                const content = section.querySelector('.steps-grid, .styles-grid');
                if (content) {
                    // Изначально показываем только первые 3 элемента
                    this.limitVisibleItems(content, 3);
                    
                    expandButton.addEventListener('click', () => {
                        this.toggleSection(content, expandButton);
                    });
                }
            }
        });
    }

    limitVisibleItems(container, limit) {
        const items = container.children;
        for (let i = limit; i < items.length; i++) {
            items[i].style.display = 'none';
        }
        container.dataset.expanded = 'false';
    }

    toggleSection(content, button) {
        const isExpanded = content.dataset.expanded === 'true';
        const items = content.children;
        
        if (isExpanded) {
            // Свернуть
            for (let i = 3; i < items.length; i++) {
                items[i].style.display = 'none';
            }
            button.style.transform = 'rotate(0deg)';
            button.innerHTML = '▼';
            content.dataset.expanded = 'false';
        } else {
            // Развернуть
            for (let i = 3; i < items.length; i++) {
                items[i].style.display = 'block';
            }
            button.style.transform = 'rotate(180deg)';
            button.innerHTML = '▲';
            content.dataset.expanded = 'true';
        }
    }
}

// Эффекты частиц для фона
class ParticleBackground {
    constructor() {
        this.createParticles();
    }

    createParticles() {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'particles-container';
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
            overflow: hidden;
        `;
        
        document.body.appendChild(particleContainer);
        
        // Создаем частицы
        for (let i = 0; i < 50; i++) {
            this.createParticle(particleContainer);
        }
    }

    createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 3 + 1;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 20;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(0, 217, 255, 0.3);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            animation: float ${duration}s linear ${delay}s infinite;
            opacity: ${Math.random() * 0.5 + 0.1};
        `;
        
        container.appendChild(particle);
    }
}

// CSS для анимации частиц
function addParticleStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-10vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Инициализация всех модулов при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // Основные функции
    new Navigation();
    new TabSystem();
    new BackToTop();
    new ScrollAnimations();
    new StyleCardEffects();
    new ExpandableSections();
    new GameFilter(); // Добавляем фильтр игр
    
    // Декоративные эффекты
    addParticleStyles();
    new ParticleBackground();
    
    // Плавное появление страницы
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Обработка изменения размера окна
window.addEventListener('resize', () => {
    // Пересчитываем позиции для навигации
    const navigation = new Navigation();
    navigation.updateActiveLink();
});

// Предотвращение нежелательного поведения при прокрутке на мобильных устройствах
let isScrolling = false;
window.addEventListener('scroll', () => {
    if (!isScrolling) {
        window.requestAnimationFrame(() => {
            // Обновляем позиции элементов
            isScrolling = false;
        });
        isScrolling = true;
    }
});