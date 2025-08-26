// Получаем элементы DOM
const magicButton = document.getElementById('magicButton');
const clickCount = document.getElementById('clickCount');
const currentColor = document.getElementById('currentColor');

// Переменные для отслеживания состояния
let clicks = 0;
let currentColorValue = '#4CAF50';

// Массив цветов для случайного выбора
const colors = [
    '#4CAF50', '#2196F3', '#FF9800', '#E91E63', 
    '#9C27B0', '#00BCD4', '#FF5722', '#795548',
    '#607D8B', '#3F51B5', '#FFC107', '#8BC34A'
];

// Функция для генерации случайного цвета
function getRandomColor() {
    return colors[Math.floor(Math.random() * colors.length)];
}

// Функция для обновления цвета кнопки
function updateButtonColor() {
    const newColor = getRandomColor();
    currentColorValue = newColor;
    
    // Создаем градиент с новым цветом
    const gradient = `linear-gradient(45deg, ${newColor}, ${adjustBrightness(newColor, -20)})`;
    magicButton.style.background = gradient;
    
    // Обновляем отображение текущего цвета
    currentColor.textContent = newColor;
    currentColor.style.color = newColor;
}

// Функция для настройки яркости цвета
function adjustBrightness(hex, percent) {
    const num = parseInt(hex.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
}

// Функция для анимации кнопки
function animateButton() {
    magicButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        magicButton.style.transform = 'scale(1)';
    }, 150);
}

// Обработчик клика по кнопке
magicButton.addEventListener('click', function() {
    // Увеличиваем счетчик кликов
    clicks++;
    clickCount.textContent = clicks;
    
    // Обновляем цвет кнопки
    updateButtonColor();
    
    // Запускаем анимацию
    animateButton();
    
    // Добавляем эффект частиц (опционально)
    createParticleEffect();
});

// Функция для создания эффекта частиц
function createParticleEffect() {
    const rect = magicButton.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.backgroundColor = currentColorValue;
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        
        document.body.appendChild(particle);
        
        // Анимация частицы
        const angle = (Math.PI * 2 * i) / 5;
        const velocity = 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let opacity = 1;
        const animate = () => {
            const currentLeft = parseFloat(particle.style.left);
            const currentTop = parseFloat(particle.style.top);
            
            particle.style.left = (currentLeft + vx * 0.02) + 'px';
            particle.style.top = (currentTop + vy * 0.02) + 'px';
            opacity -= 0.02;
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                document.body.removeChild(particle);
            }
        };
        
        requestAnimationFrame(animate);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('Тестовый репозиторий загружен! 🎉');
    
    // Добавляем приветственное сообщение
    setTimeout(() => {
        const welcomeMessage = document.createElement('div');
        welcomeMessage.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 1001;
            animation: slideIn 0.5s ease-out;
        `;
        welcomeMessage.textContent = '✨ Добро пожаловать!';
        document.body.appendChild(welcomeMessage);
        
        // Удаляем сообщение через 3 секунды
        setTimeout(() => {
            welcomeMessage.style.animation = 'slideOut 0.5s ease-out';
            setTimeout(() => {
                if (welcomeMessage.parentNode) {
                    document.body.removeChild(welcomeMessage);
                }
            }, 500);
        }, 3000);
    }, 1000);
});

// Добавляем CSS анимации для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
