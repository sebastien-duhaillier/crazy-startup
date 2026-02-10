// 🦸‍♂️ Système de sauvetage des startups
const RescueSystem = {
    SUCCESS_RATE: 0.4, // 40% de chance de réussite

    /**
     * Active le bouton de sauvetage
     */
    enableRescueButton: function() {
        const rescueBtn = document.getElementById("rescue-startup");
        if (rescueBtn) {
            rescueBtn.style.display = "inline-block";
            rescueBtn.style.animation = "bounce 1s ease infinite";
            Utils.log("Bouton de sauvetage activé", "🦸‍♂️");
        }
    },

    /**
     * Cache le bouton de sauvetage
     */
    hideRescueButton: function() {
        const rescueBtn = document.getElementById("rescue-startup");
        if (rescueBtn) {
            rescueBtn.style.display = "none";
            rescueBtn.style.animation = "";
        }
    },

    /**
     * Tente un sauvetage de startup
     */
    attemptRescue: function() {
        Utils.log("Tentative de sauvetage de startup", "🚀");
        
        if (!AppState.currentStartup) {
            Utils.log("Aucune startup à sauver", "❌");
            alert("Aucune startup à sauver !");
            return;
        }
        
        if (!CrisisManager.isActive) {
            Utils.log("Startup pas en crise", "❌");
            alert("Cette startup n'est pas en crise !");
            return;
        }
        
        const startup = AppState.currentStartup;
        const rescueChance = Math.random();
        
        Utils.log(`Chance de sauvetage: ${rescueChance.toFixed(2)}`, "🎲");
        
        if (rescueChance < this.SUCCESS_RATE) {
            this.executeSuccessfulRescue(startup);
        } else {
            this.executeFailedRescue();
        }
    },

    /**
     * Exécute un sauvetage réussi
     * @param {Object} startup - Startup sauvée
     */
    executeSuccessfulRescue: function(startup) {
        Utils.log("Sauvetage réussi !", "✅");
        
        const rescuer = Utils.getRandomItem(STARTUP_DATA.investors);
        const rescueAmount = Utils.getRandomNumber(200, 600);
        
        Utils.log(`${rescuer} investit ${rescueAmount.toFixed(0)}M€`, "💰");
        
        this.showSuccessModal(rescuer, rescueAmount, startup);
    },

    /**
     * Exécute un sauvetage échoué
     */
    executeFailedRescue: function() {
        Utils.log("Sauvetage échoué", "❌");
        this.showFailureModal();
    },

    /**
     * Affiche la modal de sauvetage réussi
     * @param {string} investor - Nom de l'investisseur
     * @param {number} amount - Montant investi
     * @param {Object} startup - Startup sauvée
     */
    showSuccessModal: function(investor, amount, startup) {
        const modal = UIManager.createModal({
            type: 'success',
            title: '🦸‍♂️ SAUVETAGE MIRACULEUX ! 💚',
            content: this.buildSuccessModalContent(investor, amount, startup),
            buttons: [
                {
                    text: '🎊 Célébrer le miracle !',
                    class: 'success-btn',
                    onclick: () => {
                        UIManager.closeModal();
                        this.applySucessfulRescue(startup, amount);
                        VisualEffects.celebrateRescue();
                    }
                }
            ]
        });

        document.body.appendChild(modal);
    },

    /**
     * Affiche la modal d'échec de sauvetage
     */
    showFailureModal: function() {
        const modal = UIManager.createModal({
            type: 'failure',
            title: '😔 SAUVETAGE ÉCHOUÉ 💔',
            content: this.buildFailureModalContent(),
            buttons: [
                {
                    text: '😭 Accepter le destin',
                    class: 'crisis-btn',
                    onclick: () => {
                        UIManager.closeModal();
                    }
                },
                {
                    text: '🔄 Nouvelle startup',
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
     * Construit le contenu de la modal de succès
     * @param {string} investor - Investisseur
     * @param {number} amount - Montant
     * @param {Object} startup - Startup
     * @returns {string} HTML du contenu
     */
    buildSuccessModalContent: function(investor, amount, startup) {
        const newValuation = startup.valuation + amount;
        
        return `
            <div class="rescue-success-content">
                <h3>💰 ${investor} à la rescousse !</h3>
                <div class="rescue-details">
                    <div class="rescue-item">
                        💸 <strong>Investissement:</strong> 
                        <span class="highlight">${amount.toFixed(0)}M€</span>
                    </div>
                    <div class="rescue-item">
                        🚀 <strong>Nouvelle valuation:</strong> 
                        <span class="positive">${newValuation.toFixed(0)}M€</span>
                    </div>
                    <div class="rescue-item">
                        📈 <strong>Statut:</strong> 
                        <span class="success">SAUVÉE !</span>
                    </div>
                </div>
                <p class="rescue-message">
                    🎉 Votre startup a évité la faillite !<br>
                    Les KPIs sont en cours de restauration...
                </p>
            </div>
        `;
    },

    /**
     * Construit le contenu de la modal d'échec
     * @returns {string} HTML du contenu
     */
    buildFailureModalContent: function() {
        return `
            <div class="rescue-failure-content">
                <p>Malheureusement, aucun investisseur n'a voulu prendre le risque...</p>
                <div class="failure-details">
                    🚪 <strong>Les portes se ferment</strong><br>
                    💸 <strong>Les fonds s'épuisent</strong><br>
                    😢 <strong>C'est la fin de cette aventure</strong>
                </div>
            </div>
        `;
    },

    /**
     * Applique les effets d'un sauvetage réussi
     * @param {Object} startup - Startup sauvée
     * @param {number} rescueAmount - Montant du sauvetage
     */
    applySucessfulRescue: function(startup, rescueAmount) {
        Utils.log(`Application du sauvetage: +${rescueAmount}M€`, "💰");
        
        // Mettre à jour la valuation
        const newValuation = startup.valuation + rescueAmount;
        startup.valuation = newValuation;
        
        // Restaurer partiellement les KPIs
        startup.performance.growth = Math.min(startup.performance.growth + 150, 300);
        startup.performance.users = Math.floor(startup.performance.users * 2);
        startup.performance.retention = Math.min(startup.performance.retention + 25, 95);
        startup.performance.satisfaction = Math.min(startup.performance.satisfaction + 30, 98);
        
        // Mettre à jour l'affichage
        UIManager.updateStartupDisplayWithRescue(startup);
        
        // Cacher le bouton de sauvetage
        this.hideRescueButton();
        
        // Mettre à jour les stats globales
        AppState.updateStatsAfterRescue(rescueAmount, newValuation);
        
        // Désactiver la crise
        CrisisManager.isActive = false;
        
        Utils.log(`Startup sauvée! Nouvelle valuation: ${newValuation}M€`, "✅");
    }
};
