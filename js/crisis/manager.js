// 🚨 Système de crise économique
const CrisisManager = {
    timer: null,
    isActive: false,
    CRISIS_DELAY: 7000, // 7 secondes

    /**
     * Démarre le timer de crise économique
     */
    startCrisisTimer: function() {
        Utils.log("Timer de crise économique démarré", "🚨");
        
        this.resetCrisis();
        
        // Afficher l'alerte de compte à rebours
        setTimeout(() => {
            this.showCountdownAlert();
        }, 100);
        
        // Déclencher la crise après 7 secondes
        this.timer = setTimeout(() => {
            this.triggerEconomicCrisis();
        }, this.CRISIS_DELAY);
    },

    /**
     * Affiche l'alerte de compte à rebours
     */
    showCountdownAlert: function() {
        Utils.log("Affichage de l'alerte de crise", "📢");
        
        // Supprimer une éventuelle alerte existante
        Utils.safeRemove('#crisis-countdown');
        
        const alertDiv = document.createElement('div');
        alertDiv.id = 'crisis-countdown';
        alertDiv.className = 'economic-alert';
        alertDiv.innerHTML = `
            🚨 CRISE DANS <span id="timer-display" style="font-size: 1.2rem; color: #fecaca;">7</span>s
        `;
        
        document.body.appendChild(alertDiv);
        
        this.startCountdown();
    },

    /**
     * Gère le compte à rebours visuel
     */
    startCountdown: function() {
        let timeLeft = 7;
        const timerDisplay = document.getElementById('timer-display');
        
        const countdownInterval = setInterval(() => {
            timeLeft--;
            Utils.log(`Temps restant: ${timeLeft}s`, "⏳");
            
            if (timerDisplay) {
                timerDisplay.textContent = timeLeft;
                
                // Effet d'urgence pour les dernières secondes
                if (timeLeft <= 3) {
                    timerDisplay.style.color = '#fca5a5';
                    const alert = document.getElementById('crisis-countdown');
                    if (alert) alert.style.animation = 'pulse 0.5s infinite';
                }
            }
            
            if (timeLeft <= 0) {
                clearInterval(countdownInterval);
                Utils.safeRemove('#crisis-countdown');
            }
        }, 1000);
    },

    /**
     * Déclenche la crise économique
     */
    triggerEconomicCrisis: function() {
        if (!AppState.currentStartup) {
            Utils.log("Aucune startup pour déclencher la crise", "❌");
            return;
        }

        Utils.log("CRISE ÉCONOMIQUE DÉCLENCHÉE !", "💥");
        this.isActive = true;
        
        const startup = AppState.currentStartup;
        const crisisData = this.calculateCrisisImpact(startup);
        
        this.showCrisisModal(startup, crisisData);
    },

    /**
     * Calcule l'impact de la crise sur la startup
     * @param {Object} startup - Startup affectée
     * @returns {Object} Données d'impact
     */
    calculateCrisisImpact: function(startup) {
        const originalValuation = startup.valuation;
        const taxRate = Utils.getRandomNumber(30, 70);
        const afterCrisis = Utils.roundToDecimals(originalValuation * 0.5);
        const taxes = Utils.roundToDecimals(originalValuation * (taxRate / 100));
        const finalValuation = Utils.roundToDecimals(afterCrisis - taxes);
        
        return {
            originalValuation,
            taxRate: Utils.roundToDecimals(taxRate),
            afterCrisis,
            taxes,
            finalValuation: Math.max(finalValuation, 0)
        };
    },

    /**
     * Affiche la modal de crise
     * @param {Object} startup - Startup en crise
     * @param {Object} crisisData - Données de la crise
     */
    showCrisisModal: function(startup, crisisData) {
        const modal = UIManager.createModal({
            type: 'crisis',
            title: '🚨 CRISE ÉCONOMIQUE ! 📉',
            content: this.buildCrisisModalContent(startup, crisisData),
            buttons: [
                {
                    text: '😭 Accepter la réalité',
                    class: 'crisis-btn',
                    onclick: () => {
                        UIManager.closeModal();
                        this.applyCrisisEffects(startup, crisisData);
                    }
                },
                {
                    text: '🔄 Pivoter (Nouvelle startup)',
                    class: 'success-btn',
                    onclick: () => {
                        UIManager.closeModal();
                        AppController.generateNewStartup();
                    }
                }
            ]
        });

        document.body.appendChild(modal);
    },

    /**
     * Construit le contenu de la modal de crise
     * @param {Object} startup - Startup
     * @param {Object} crisisData - Données de crise
     * @returns {string} HTML du contenu
     */
    buildCrisisModalContent: function(startup, crisisData) {
        return `
            <div class="crisis-content">
                <h3>💸 Impact sur ${startup.name}</h3>
                <div class="crisis-breakdown">
                    <div class="crisis-item">
                        📈 <strong>Valuation initiale:</strong> 
                        <span class="positive">${crisisData.originalValuation}M€</span>
                    </div>
                    <div class="crisis-item">
                        📉 <strong>Après crise (-50%):</strong> 
                        <span class="warning">${crisisData.afterCrisis}M€</span>
                    </div>
                    <div class="crisis-item">
                        🏛️ <strong>Prélèvements (${crisisData.taxRate}%):</strong> 
                        <span class="negative">-${crisisData.taxes}M€</span>
                    </div>
                    <div class="crisis-item total">
                        💰 <strong>Valuation finale:</strong> 
                        <span class="${crisisData.finalValuation > 0 ? 'warning' : 'negative'}">
                            ${crisisData.finalValuation}M€
                        </span>
                    </div>
                </div>
                <div class="crisis-warning">
                    📊 <strong>KPIs catastrophiques à venir</strong><br>
                    👥 Fuite des utilisateurs | 📉 Croissance négative | 😞 Satisfaction en berne
                </div>
            </div>
        `;
    },

    /**
     * Applique les effets visuels et statistiques de la crise
     * @param {Object} startup - Startup affectée
     * @param {Object} crisisData - Données de crise
     */
    applyCrisisEffects: function(startup, crisisData) {
        Utils.log("Application des effets de crise", "🔄");
        
        // Mettre à jour la startup
        startup.valuation = crisisData.finalValuation;
        startup.performance.growth = Math.max(startup.performance.growth - 200, -50);
        startup.performance.users = Math.floor(startup.performance.users * 0.3);
        startup.performance.retention = Math.max(startup.performance.retention - 30, 20);
        startup.performance.satisfaction = Math.max(startup.performance.satisfaction - 40, 10);
        
        // Effets visuels
        this.addCrisisVisualEffects();
        UIManager.updateStartupDisplayWithCrisis(startup, crisisData);
        
        // Activer le bouton de sauvetage
        RescueSystem.enableRescueButton();
        
        // Mettre à jour les statistiques globales
        AppState.updateStatsAfterCrisis(crisisData);
    },

    /**
     * Ajoute les effets visuels de crise
     */
    addCrisisVisualEffects: function() {
        // Effet de secousse
        document.body.classList.add('shake');
        setTimeout(() => {
            document.body.classList.remove('shake');
        }, 500);
        
        // Particules de crise
        VisualEffects.createCrisisParticles();
    },

    /**
     * Remet à zéro l'état de crise
     */
    resetCrisis: function() {
        if (this.timer) {
            clearTimeout(this.timer);
            this.timer = null;
        }
        
        this.isActive = false;
        Utils.safeRemove('#crisis-countdown');
        RescueSystem.hideRescueButton();
    }
};
