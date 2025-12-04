const stickersData = [
    {
        id: 1,
        category: "client-tasks",
        color: "light-green",
        title: "Задачи",
        content: "Регулярно тренироваться в удобное время"
    },
    {
        id: 2,
        category: "client-tasks",
        color: "light-green",
        title: "Задачи",
        content: "Следить за прогрессом (вес, замеры, силовые показатели)"
    },
    {
        id: 3,
        category: "client-tasks",
        color: "light-green",
        title: "Задачи",
        content: "Правильно питаться и считать калории"
    },
    {
        id: 4,
        category: "client-tasks",
        color: "light-green",
        title: "Задачи",
        content: "Мотивировать себя на продолжение занятий"
    },
    {
        id: 5,
        category: "client-tasks",
        color: "light-green",
        title: "Задачи",
        content: "Найти подходящие тренировки под свой уровень и цели"
    },

    {
        id: 6,
        category: "client-problems",
        color: "pink",
        title: "Проблемы",
        content: "Нет времени на поход в зал"
    },
    {
        id: 7,
        category: "client-problems",
        color: "pink",
        title: "Проблемы",
        content: "Сложно разобраться в технике упражнений"
    },
    {
        id: 8,
        category: "client-problems",
        color: "pink",
        title: "Проблемы",
        content: "Нет понимания, с чего начать тренировки"
    },
    {
        id: 9,
        category: "client-problems",
        color: "pink",
        title: "Проблемы",
        content: "Пропадает мотивация заниматься одному"
    },
    {
        id: 10,
        category: "client-problems",
        color: "pink",
        title: "Проблемы",
        content: "Дорогие абонементы и персональные тренеры"
    },
    {
        id: 11,
        category: "client-problems",
        color: "pink",
        title: "Проблемы",
        content: "Непонятно, как сочетать тренировки и питание"
    },

    {
        id: 12,
        category: "client-benefits",
        color: "yellow",
        title: "Выгоды",
        content: "Видимый результат (похудение, тонус, сила)"
    },
    {
        id: 13,
        category: "client-benefits",
        color: "yellow",
        title: "Выгоды",
        content: "Удобство занятий дома"
    },
    {
        id: 14,
        category: "client-benefits",
        color: "yellow",
        title: "Выгоды",
        content: "Чувство уверенности в себе"
    },
    {
        id: 15,
        category: "client-benefits",
        color: "yellow",
        title: "Выгоды",
        content: "Экономия времени и денег"
    },
    {
        id: 16,
        category: "client-benefits",
        color: "yellow",
        title: "Выгоды",
        content: "Понимание, что делать и как"
    },
    {
        id: 17,
        category: "client-benefits",
        color: "yellow",
        title: "Выгоды",
        content: "Поддержка и обратная связь"
    },

    {
        id: 18,
        category: "value-product",
        color: "light-green",
        title: "Продукт",
        content: "Персональная программа тренировок под цели"
    },
    {
        id: 19,
        category: "value-product",
        color: "light-green",
        title: "Продукт",
        content: "Видео с правильной техникой выполнения упражнений"
    },
    {
        id: 20,
        category: "value-product",
        color: "light-green",
        title: "Продукт",
        content: "Трекер прогресса и статистика"
    },
    {
        id: 21,
        category: "value-product",
        color: "light-green",
        title: "Продукт",
        content: "План питания и дневник калорий"
    },
    {
        id: 22,
        category: "value-product",
        color: "light-green",
        title: "Продукт",
        content: "Ежедневные напоминания и мотивационные уведомления"
    },
    {
        id: 23,
        category: "value-product",
        color: "light-green",
        title: "Продукт",
        content: "Чат с куратором и сообществом"
    },

    {
        id: 24,
        category: "value-help",
        color: "pink",
        title: "Факторы помощи",
        content: "Программа подбирается автоматически — не нужно думать, с чего начать"
    },
    {
        id: 25,
        category: "value-help",
        color: "pink",
        title: "Факторы помощи",
        content: "Упражнения можно выполнять дома без инвентаря"
    },
    {
        id: 26,
        category: "value-help",
        color: "pink",
        title: "Факторы помощи",
        content: "Трекер помогает видеть прогресс даже при небольших изменениях"
    },
    {
        id: 27,
        category: "value-help",
        color: "pink",
        title: "Факторы помощи",
        content: "Дневник питания учит осознанному выбору еды"
    },

    {
        id: 28,
        category: "value-benefits",
        color: "yellow",
        title: "Факторы выгоды",
        content: "Экономия денег (дешевле абонемента в зал)"
    },
    {
        id: 29,
        category: "value-benefits",
        color: "yellow",
        title: "Факторы выгоды",
        content: "Экономия времени (не нужно никуда ехать)"
    },
    {
        id: 30,
        category: "value-benefits",
        color: "yellow",
        title: "Факторы выгоды",
        content: "Постоянная поддержка и чувство 'я не один'"
    },
    {
        id: 31,
        category: "value-benefits",
        color: "yellow",
        title: "Факторы выгоды",
        content: "Видимые результаты через 2–4 недели"
    },
    {
        id: 32,
        category: "value-benefits",
        color: "yellow",
        title: "Факторы выгоды",
        content: "Простота и ясность на каждом этапе"
    }
];

class StickerManager {
    constructor() {
        this.isDragging = false;
        this.currentSticker = null;
        this.originalParent = null;
        this.offsetX = 0;
        this.offsetY = 0;
        this.clone = null;
        
        this.init();
    }
    
    init() {
        this.createStickerPanel();
        this.bindEvents();
    }
    
    createStickerPanel() {
        const stickersContainer = document.getElementById('stickersContainer');
        
        stickersData.forEach(stickerData => {
            const sticker = this.createStickerElement(stickerData);
            stickersContainer.appendChild(sticker);
            this.makeStickerDraggable(sticker);
        });
    }
    
    createStickerElement(stickerData, isOnMap = false) {
        const sticker = document.createElement('div');
        sticker.className = `sticker ${stickerData.color} ${isOnMap ? 'on-map' : ''}`;
        sticker.id = `sticker-${stickerData.id}`;
        sticker.dataset.category = stickerData.category;
        sticker.dataset.originalId = stickerData.id;
        
        sticker.innerHTML = `
            <div class="sticker-title">${stickerData.title}</div>
            <div class="sticker-content">${stickerData.content}</div>
        `;
        
        return sticker;
    }
    
    makeStickerDraggable(sticker) {
        sticker.addEventListener('mousedown', (e) => {
            this.startDrag(e, sticker);
        });
        
        sticker.addEventListener('touchstart', (e) => {
            this.startDrag(e, sticker);
        });
    }
    
    startDrag(e, sticker) {
        e.preventDefault();
        e.stopPropagation();
        
        this.isDragging = true;
        this.currentSticker = sticker;
        this.originalParent = sticker.parentElement;
        
        const clientX = e.clientX || e.touches[0].clientX;
        const clientY = e.clientY || e.touches[0].clientY;
        
        const rect = sticker.getBoundingClientRect();
        this.offsetX = clientX - rect.left;
        this.offsetY = clientY - rect.top;
        
        this.clone = sticker.cloneNode(true);
        this.clone.classList.add('dragging');
        this.clone.style.position = 'fixed';
        this.clone.style.zIndex = '10000';
        this.clone.style.pointerEvents = 'none';
        this.clone.style.transform = 'rotate(3deg)';
        this.clone.style.opacity = '0.9';
        
        document.body.appendChild(this.clone);
        this.updateClonePosition(clientX, clientY);
        
        sticker.style.opacity = '0.3';
        sticker.style.pointerEvents = 'none';
        
        const valueMap = document.getElementById('valueMap');
        valueMap.classList.add('drag-over');
        
        document.addEventListener('mousemove', this.handleDrag.bind(this));
        document.addEventListener('touchmove', this.handleDrag.bind(this));
        document.addEventListener('mouseup', this.stopDrag.bind(this));
        document.addEventListener('touchend', this.stopDrag.bind(this));
        
        document.body.style.userSelect = 'none';
    }
    
    handleDrag(e) {
        if (!this.isDragging) return;
        
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        
        if (clientX && clientY) {
            this.updateClonePosition(clientX, clientY);
        }
    }
    
    updateClonePosition(clientX, clientY) {
        if (!this.clone) return;
        
        this.clone.style.left = (clientX - this.offsetX) + 'px';
        this.clone.style.top = (clientY - this.offsetY) + 'px';
    }
    
    stopDrag(e) {
        if (!this.isDragging) return;
        
        const clientX = e.clientX || (e.changedTouches && e.changedTouches[0].clientX);
        const clientY = e.clientY || (e.changedTouches && e.changedTouches[0].clientY);
        
        if (clientX && clientY) {
            this.handleDrop(clientX, clientY);
        } else {
            this.returnToOriginal();
        }
        
        this.cleanup();
    }
    
    handleDrop(clientX, clientY) {
        const valueMap = document.getElementById('valueMap');
        const mapRect = valueMap.getBoundingClientRect();
        
        if (clientX >= mapRect.left && clientX <= mapRect.right &&
            clientY >= mapRect.top && clientY <= mapRect.bottom) {
            
            const x = clientX - mapRect.left - this.offsetX;
            const y = clientY - mapRect.top - this.offsetY;
            
            this.currentSticker.classList.add('on-map');
            this.currentSticker.style.position = 'absolute';
            this.currentSticker.style.left = Math.max(10, Math.min(x, mapRect.width - this.currentSticker.offsetWidth - 10)) + 'px';
            this.currentSticker.style.top = Math.max(10, Math.min(y, mapRect.height - this.currentSticker.offsetHeight - 10)) + 'px';
            this.currentSticker.style.opacity = '1';
            this.currentSticker.style.pointerEvents = 'auto';
            
            valueMap.appendChild(this.currentSticker);
            
            this.currentSticker.style.animation = 'stickerDrop 0.4s ease-out';
            
        } else {
            this.returnToOriginal();
        }
    }
    
    returnToOriginal() {
        this.currentSticker.style.opacity = '1';
        this.currentSticker.style.pointerEvents = 'auto';
        this.currentSticker.classList.remove('on-map');
        this.currentSticker.style.position = '';
        this.currentSticker.style.left = '';
        this.currentSticker.style.top = '';
    }
    
    cleanup() {
        const valueMap = document.getElementById('valueMap');
        valueMap.classList.remove('drag-over');
        
        if (this.clone) {
            this.clone.remove();
            this.clone = null;
        }
        
        document.removeEventListener('mousemove', this.handleDrag);
        document.removeEventListener('touchmove', this.handleDrag);
        document.removeEventListener('mouseup', this.stopDrag);
        document.removeEventListener('touchend', this.stopDrag);
        
        document.body.style.userSelect = '';
        
        this.isDragging = false;
        this.currentSticker = null;
        this.originalParent = null;
    }
    
    bindEvents() {
        document.getElementById('ctaButton').addEventListener('click', () => {
            alert('Отличный выбор! Регистрируйтесь и начинайте свой путь к идеальной форме!');
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new StickerManager();
});