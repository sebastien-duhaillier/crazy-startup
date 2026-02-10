// 🎪 Effets visuels et animations
const VisualEffects = {
    /**
     * Crée des confettis de célébration
     */
    createConfetti: function() {
        const confettiCount = 50;
        const confetti = ['🎉', '🎊', '✨', '🎆', '🎈'];
        
        for (let i = 0; i < confettiCount; i++) {
            const emoji = document.createElement('div');
            emoji.innerHTML = Utils.getRandomItem(confetti);
            emoji.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}vw;
                animation: fall linear forwards;
                animation-duration: ${Math.random() * 3 + 2}s;
                opacity: ${Math.random()};
                font-size: ${Math.random() * 20 + 10}px;
                pointer-events: none;
                z-index: 1000;
            `;
            
            document.body.appendChild(emoji);
            
            setTimeout(() => {
                Utils.safeRemove(emoji);
            }, 5000);
        }
    },

    /**
     * Crée des particules de crise
     */
    createCrisisParticles: function() {
        const particleCount = 20;
        const crisisEmojis = ['📉', '💸', '🚨', '😭', '💔'];
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.innerHTML = Utils.getRandomItem(crisisEmojis);
            particle.className = 'crisis-particle';
            particle.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}vw;
                top: -50px;
                font-size: ${Math.random() * 20 + 15}px;
                animation: fallDown 3s ease-in forwards;
                pointer-events: none;
                z-index: 1000;
            `;
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                Utils.safeRemove(particle);
            }, 3000);
        }
    },

    /**
     * Crée des particules flottantes normales
     */
    createFloatingParticles: function() {
        const particleCount = 10;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 2}s;
                animation-duration: ${Math.random() * 4 + 3}s;
            `;
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                Utils.safeRemove(particle);
            }, 7000);
        }
    },

    /**
     * Célèbre un sauvetage avec des effets multiples
     */
    celebrateRescue: function() {
        // Triple confettis
        this.createConfetti();
        setTimeout(() => this.createConfetti(), 500);
        setTimeout(() => this.createConfetti(), 1000);
        
        // Animation du header
        const header = document.querySelector('header h1');
        if (header) {
            header.style.animation = 'bounce 1s ease';
            setTimeout(() => {
                header.style.animation = '';
            }, 1000);
        }
    },

    /**
     * Ajoute un effet de secousse temporaire
     * @param {HTMLElement} element - Élément à secouer
     * @param {number} duration - Durée en millisecondes
     */
    addShakeEffect: function(element = document.body, duration = 500) {
        element.classList.add('shake');
        setTimeout(() => {
            element.classList.remove('shake');
        }, duration);
    },

    /**
     * Ajoute un effet de pulsation
     * @param {HTMLElement} element - Élément à faire pulser
     * @param {number} duration - Durée en millisecondes
     */
    addPulseEffect: function(element, duration = 2000) {
        element.style.animation = 'pulse 1s infinite';
        setTimeout(() => {
            element.style.animation = '';
        }, duration);
    },

    /**
     * Change temporairement la couleur d'un élément
     * @param {HTMLElement} element - Élément à colorer
     * @param {string} color - Couleur temporaire
     * @param {number} duration - Durée en millisecondes
     */
    flashColor: function(element, color, duration = 2000) {
        const originalColor = element.style.backgroundColor;
        element.style.backgroundColor = color;
        setTimeout(() => {
            element.style.backgroundColor = originalColor;
        }, duration);
    },

    /**
     * Crée un effet de typing sur un élément de texte
     * @param {HTMLElement} element - Élément de texte
     * @param {string} text - Texte à taper
     * @param {number} speed - Vitesse de frappe
     */
    typeWriter: function(element, text, speed = 50) {
        element.innerHTML = '';
        let i = 0;
        
        const timer = setInterval(() => {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
            }
        }, speed);
    }
};
