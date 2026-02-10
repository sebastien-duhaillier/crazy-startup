// 🎮 État global de l'application
const AppState = {
    currentStartup: null,
    generatedCount: 0,
    unicornCount: 0,
    totalValuation: 0,
    isDarkTheme: false,
    isPresentationMode: false,

    /**
     * Réinitialise l'état pour une nouvelle startup
     */
    resetForNewStartup: function() {
        this.currentStartup = null;
        CrisisManager.resetCrisis();
        RescueSystem.hideRescueButton();
    },

    /**
     * Met à jour les statistiques après génération
     * @param {Object} startup - Startup générée
     */
    updateStatsAfterGeneration: function(startup) {
        this.generatedCount++;
        this.currentStartup = startup;
        
        if (startup.isUnicorn) {
            this.unicornCount++;
        }
        
        this.totalValuation += startup.valuation;
        UIManager.updateGlobalStats();
    },

    /**
     * Met à jour les statistiques après une crise
     * @param {Object} crisisData - Données de la crise
     */
    updateStatsAfterCrisis: function(crisisData) {
        const difference = crisisData.originalValuation - crisisData.finalValuation;
        this.totalValuation = Math.max(this.totalValuation - difference, 0);
        
        // Si une licorne perd son statut
        if (crisisData.finalValuation < 1000 && crisisData.originalValuation >= 1000) {
            this.unicornCount = Math.max(this.unicornCount - 1, 0);
        }
        
        UIManager.updateGlobalStats();
    },

    /**
     * Met à jour les statistiques après un sauvetage
     * @param {number} rescueAmount - Montant du sauvetage
     * @param {number} newValuation - Nouvelle valuation
     */
    updateStatsAfterRescue: function(rescueAmount, newValuation) {
        this.totalValuation += rescueAmount;
        
        // Si devient une licorne après sauvetage
        if (newValuation > 1000 && this.currentStartup.valuation <= 1000) {
            this.unicornCount++;
        }
        
        UIManager.updateGlobalStats();
    },

    /**
     * Bascule le mode sombre
     */
    toggleDarkMode: function() {
        this.isDarkTheme = !this.isDarkTheme;
        document.body.classList.toggle('dark-theme', this.isDarkTheme);
        
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            themeBtn.textContent = this.isDarkTheme ? '☀️' : '🌓';
            themeBtn.title = this.isDarkTheme ? 'Mode lumineux' : 'Mode sombre';
        }
        
        // Sauvegarder la préférence
        localStorage.setItem('darkTheme', this.isDarkTheme);
        Utils.log(`Thème changé: ${this.isDarkTheme ? 'Sombre' : 'Lumineux'}`, "🎨");
    },

    /**
     * Bascule le mode présentation
     */
    togglePresentationMode: function() {
        this.isPresentationMode = !this.isPresentationMode;
        document.body.classList.toggle('presentation-mode', this.isPresentationMode);
        
        const btn = document.getElementById('presentation-mode');
        if (btn) {
            btn.textContent = this.isPresentationMode ? '🏠 Mode Normal' : '🎪 Mode Présentation';
        }
    },

    /**
     * Charge les préférences sauvegardées
     */
    loadSavedPreferences: function() {
        const savedTheme = localStorage.getItem('darkTheme');
        if (savedTheme === 'true') {
            this.isDarkTheme = true;
            document.body.classList.add('dark-theme');
            
            const themeBtn = document.getElementById('theme-toggle');
            if (themeBtn) {
                themeBtn.textContent = '☀️';
                themeBtn.title = 'Mode lumineux';
            }
        }
    },

    /**
     * Retourne les statistiques actuelles
     * @returns {Object} Statistiques
     */
    getStats: function() {
        return {
            generatedCount: this.generatedCount,
            unicornCount: this.unicornCount,
            totalValuation: this.totalValuation
        };
    }
};
