// Функция для инициализации кнопки "Наверх"
function initScrollToTop() {
    const toTopButton = document.querySelector('.to-top');
    
    if (!toTopButton) return; // Если кнопки нет на странице, выходим
    
    // Показываем/скрываем кнопку при прокрутке
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            toTopButton.classList.add('visible');
        } else {
            toTopButton.classList.remove('visible');
        }
    });
    
    // Обработчик клика для плавной прокрутки наверх
    toTopButton.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Плавная прокрутка для якорных ссылок
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            // Пропускаем кнопку "Наверх" - она обрабатывается отдельно
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Эффект появления элементов при прокрутке
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Прекращаем наблюдение после появления
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Наблюдаем за элементами с классом fade-in
    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });

    // Наблюдаем за карточками персонажей
    document.querySelectorAll('.character-card').forEach(card => {
        if (!card.classList.contains('fade-in')) {
            card.classList.add('fade-in');
            observer.observe(card);
        }
    });

    // Наблюдаем за элементами мира
    document.querySelectorAll('.world-item').forEach(item => {
        if (!item.classList.contains('fade-in')) {
            item.classList.add('fade-in');
            observer.observe(item);
        }
    });

    // Наблюдаем за карточками локаций
    document.querySelectorAll('.location-card').forEach(card => {
        if (!card.classList.contains('fade-in')) {
            card.classList.add('fade-in');
            observer.observe(card);
        }
    });

    // Наблюдаем за карточками существ
    document.querySelectorAll('.creature-item').forEach(item => {
        if (!item.classList.contains('fade-in')) {
            item.classList.add('fade-in');
            observer.observe(item);
        }
    });

    // Наблюдаем за секцией "Об игре"
    const aboutContent = document.querySelector('.about-content');
    if (aboutContent && !aboutContent.classList.contains('fade-in')) {
        aboutContent.classList.add('fade-in');
        observer.observe(aboutContent);
    }
}

// Добавляем эффект при наведении на карточки персонажей
function initCharacterCardHover() {
    document.querySelectorAll('.character-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
}

// Добавляем эффект при наведении на карточки локаций
function initLocationCardHover() {
    document.querySelectorAll('.location-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
}

// Эффект появления карточек при загрузке с задержкой
function initStaggeredAppearance() {
    // Для карточек персонажей
    const characterCards = document.querySelectorAll('.character-card');
    characterCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });
    
    // Для карточек локаций
    const locationCards = document.querySelectorAll('.location-card');
    locationCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 150 * index);
    });
    
    // Для карточек существ
    const creatureItems = document.querySelectorAll('.creature-item');
    creatureItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 200 * index);
    });
    
    // Эффект для карты мира
    const worldMap = document.querySelector('.world-map');
    if (worldMap) {
        worldMap.style.opacity = '0';
        worldMap.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            worldMap.style.transition = 'opacity 1s ease, transform 1s ease';
            worldMap.style.opacity = '1';
            worldMap.style.transform = 'scale(1)';
        }, 300);
    }
}

// Функция для работы с каруселью на странице мира
function initKingdomCarousel() {
    const carouselTrack = document.querySelector('.carousel-track');
    if (!carouselTrack) return; // Если карусели нет на странице, выходим
    
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const timerProgress = document.querySelector('.timer-progress');
    
    if (!slides.length) return;
    
    let currentSlide = 0;
    let slideInterval;
    const slideCount = slides.length;
    const slideDuration = 3000;
    
    // Функция для переключения слайда
    function goToSlide(index) {
        if (index < 0) index = slideCount - 1;
        if (index >= slideCount) index = 0;
        
        currentSlide = index;
        carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Обновляем индикаторы
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === currentSlide);
        });
        
        // Сбрасываем и запускаем таймер
        resetTimer();
    }
    
    // Функция для следующего слайда
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    // Функция для предыдущего слайда
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }
    
    // Сброс и запуск таймера
    function resetTimer() {
        if (timerProgress) {
            timerProgress.classList.remove('active');
            // Небольшая задержка для сброса анимации
            setTimeout(() => {
                timerProgress.classList.add('active');
            }, 10);
        }
        
        // Сбрасываем интервал
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, slideDuration);
    }
    
    // Обработчики кнопок
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            prevSlide();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            nextSlide();
        });
    }
    
    // Обработчики индикаторов
    indicators.forEach(indicator => {
        indicator.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            goToSlide(index);
        });
    });
    
    // Автоматическое перелистывание
    slideInterval = setInterval(nextSlide, slideDuration);
    
    // Останавливаем автопрокрутку при наведении на карусель
    const carousel = document.querySelector('.kingdoms-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', function() {
            clearInterval(slideInterval);
            if (timerProgress) {
                timerProgress.classList.remove('active');
            }
        });
        
        carousel.addEventListener('mouseleave', function() {
            resetTimer();
        });
        
        // Останавливаем автопрокрутку при касании на мобильных устройствах
        carousel.addEventListener('touchstart', function() {
            clearInterval(slideInterval);
            if (timerProgress) {
                timerProgress.classList.remove('active');
            }
        });
        
        carousel.addEventListener('touchend', function() {
            resetTimer();
        });
    }
    
    // Инициализация первого слайда
    goToSlide(0);
}

// Основная функция инициализации
function initPage() {
    initScrollToTop();
    initSmoothScroll();
    initScrollAnimations();
    initStaggeredAppearance();
    initCharacterCardHover();
    initLocationCardHover();
    initKingdomCarousel();
}

// Запуск при полной загрузке DOM
document.addEventListener('DOMContentLoaded', initPage);

// Запуск при полной загрузке страницы (включая все ресурсы)
window.addEventListener('load', function() {
    // Дополнительные инициализации после полной загрузки
    console.log('Сайт "Ведьмак 3" полностью загружен!');
});

// Обработчик для изменения размера окна
window.addEventListener('resize', function() {
    // Можно добавить адаптивные изменения при ресайзе
});