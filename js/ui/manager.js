// 🎨 Gestionnaire d'interface utilisateur
const UIManager = {
    /**
     * Met à jour les statistiques globales
     */
    updateGlobalStats: function() {
        const stats = AppState.getStats();
        
        const elements = {
            'generated-count': stats.generatedCount,
            'unicorn-count': stats.unicornCount,
            'total-valuation': `${Math.round(stats.totalValuation)}M€`
        };
        
        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        });
    },

    /**
     * Applique un thème de couleurs à la page
     * @param {Object} palette - Palette de couleurs
     */
    applyColorTheme: function(palette) {
        const root = document.documentElement;
        root.style.setProperty('--startup-primary', palette.primary);
        root.style.setProperty('--startup-secondary', palette.secondary);
        root.style.setProperty('--startup-accent', palette.accent);
        root.style.setProperty('--startup-gradient', 
            `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`);
        
        // Animation de transition
        document.body.classList.add('theme-changing');
        setTimeout(() => {
            document.body.classList.remove('theme-changing');
        }, 1000);
    },

    /**
     * Affiche une startup générée dans l'interface
     * @param {Object} startup - Startup à afficher
     */
    displayStartup: function(startup) {
        const container = document.getElementById("startup-result");
        const isUnicorn = startup.valuation > 1000;
        
        container.innerHTML = `
            <div class="startup-card">
                ${this.createValuationBadge(startup, isUnicorn)}
                <div class="startup-logo">${startup.logo}</div>
                <h2 class="startup-name typing">${startup.name}</h2>
                ${this.createThemeInfo(startup)}
                ${this.createStartupInfo(startup)}
            </div>
        `;
        
        // Animation de typing pour le nom
        setTimeout(() => {
            const nameElement = container.querySelector('.startup-name');
            if (nameElement) {
                nameElement.classList.add('typing');
            }
        }, 100);
    },

    /**
     * Crée le badge de valuation
     * @param {Object} startup - Startup
     * @param {boolean} isUnicorn - Est une licorne
     * @returns {string} HTML du badge
     */
    createValuationBadge: function(startup, isUnicorn) {
        if (isUnicorn) {
            return `<div class="valuation-badge">🦄 Licorne - ${startup.valuation}B€</div>`;
        }
        return `<div class="valuation-badge">${startup.valuation}M€</div>`;
    },

    /**
     * Crée les informations de thème
     * @param {Object} startup - Startup
     * @returns {string} HTML des infos de thème
     */
    createThemeInfo: function(startup) {
        return `
            <p style="text-align: center; color: ${startup.palette.primary}; font-weight: 600; margin-bottom: 1rem;">
                Thème: ${startup.palette.name}
            </p>
        `;
    },

    /**
     * Crée les informations de la startup
     * @param {Object} startup - Startup
     * @returns {string} HTML des informations
     */
    createStartupInfo: function(startup) {
        return `
            <div class="startup-info">
                <div class="info-item">
                    <div class="info-label">💡 Slogan</div>
                    <div class="info-content">${startup.slogan}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">📈 Business Model</div>
                    <div class="info-content">${startup.businessModel}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">🛠️ Produit Phare</div>
                    <div class="info-content">${startup.product}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">💰 Financement</div>
                    <div class="info-content">${startup.funding.amount}${startup.funding.currency} en ${startup.funding.round}</div>
                </div>
                ${this.createPerformanceSection(startup)}
            </div>
        `;
    },

    /**
     * Crée la section de performance
     * @param {Object} startup - Startup
     * @returns {string} HTML de la performance
     */
    createPerformanceSection: function(startup) {
        return `
            <div class="info-item">
                <div class="info-label">📊 Performance KPIs</div>
                <div class="info-content">
                    ${this.createPerformanceChart(startup.performance)}
                    Croissance: +${startup.performance.growth}% | Utilisateurs: ${Utils.formatNumber(startup.performance.users)}
                </div>
            </div>
        `;
    },

    /**
     * Crée le graphique de performance
     * @param {Object} performance - Données de performance
     * @returns {string} HTML du graphique
     */
    createPerformanceChart: function(performance) {
        return `
            <div class="performance-chart">
                <div class="chart-bar" style="height: ${performance.growth/10}px;" title="Croissance: +${performance.growth}%"></div>
                <div class="chart-bar" style="height: ${performance.users/50000}px;" title="Utilisateurs: ${Utils.formatNumber(performance.users)}"></div>
                <div class="chart-bar" style="height: ${performance.retention/3}px;" title="Rétention: ${performance.retention}%"></div>
                <div class="chart-bar" style="height: ${performance.satisfaction/3}px;" title="Satisfaction: ${performance.satisfaction}%"></div>
            </div>
        `;
    },

    /**
     * Met à jour l'affichage après une crise
     * @param {Object} startup - Startup en crise
     * @param {Object} crisisData - Données de crise
     */
    updateStartupDisplayWithCrisis: function(startup, crisisData) {
        const card = document.querySelector('.startup-card');
        if (!card) return;
        
        // Ajouter indicateur de crise
        this.addCrisisBadge(card);
        
        // Mettre à jour la valuation badge
        this.updateValuationBadge(crisisData.finalValuation, true);
        
        // Appliquer styles de crise
        this.applyCrisisStyles(card);
        
        // Mettre à jour les KPIs
        this.updatePerformanceDisplay(startup.performance, true);
    },

    /**
     * Met à jour l'affichage après un sauvetage
     * @param {Object} startup - Startup sauvée
     */
    updateStartupDisplayWithRescue: function(startup) {
        const card = document.querySelector('.startup-card');
        if (!card) return;
        
        // Supprimer badge de crise
        Utils.safeRemove('.crisis-badge');
        
        // Ajouter badge de sauvetage
        this.addRescueBadge(card);
        
        // Restaurer styles normaux
        this.applyNormalStyles(card, startup.palette);
        
        // Mettre à jour valuation
        this.updateValuationBadge(startup.valuation, false, true);
        
        // Mettre à jour KPIs
        this.updatePerformanceDisplay(startup.performance, false);
    },

    /**
     * Ajoute un badge de crise
     * @param {HTMLElement} card - Carte de la startup
     */
    addCrisisBadge: function(card) {
        if (card.querySelector('.crisis-badge')) return;
        
        const badge = document.createElement('div');
        badge.className = 'crisis-badge';
        badge.textContent = '🚨 EN CRISE';
        card.appendChild(badge);
    },

    /**
     * Ajoute un badge de sauvetage
     * @param {HTMLElement} card - Carte de la startup
     */
    addRescueBadge: function(card) {
        const badge = document.createElement('div');
        badge.className = 'rescue-badge';
        badge.textContent = '🦸‍♂️ SAUVÉE';
        card.appendChild(badge);
    },

    /**
     * Met à jour le badge de valuation
     * @param {number} valuation - Nouvelle valuation
     * @param {boolean} isCrisis - En crise
     * @param {boolean} isRescued - Sauvée
     */
    updateValuationBadge: function(valuation, isCrisis = false, isRescued = false) {
        const badge = document.querySelector('.valuation-badge');
        if (!badge) return;
        
        let displayValue = valuation > 1000 ? 
            `🦄 ${(valuation/1000).toFixed(1)}B€` : 
            `${valuation.toFixed(0)}M€`;
            
        let suffix = '';
        let bgClass = '';
        
        if (isCrisis) {
            suffix = ' <small>(post-crise)</small>';
            bgClass = 'crisis';
        } else if (isRescued) {
            suffix = ' <small>(sauvée!)</small>';
            bgClass = 'success';
        }
        
        badge.innerHTML = `${displayValue}${suffix}`;
        badge.className = `valuation-badge ${bgClass}`;
    },

    /**
     * Applique les styles de crise
     * @param {HTMLElement} card - Carte de la startup
     */
    applyCrisisStyles: function(card) {
        card.style.borderColor = '#ef4444';
        card.style.boxShadow = '0 0 20px rgba(239, 68, 68, 0.3)';
        card.classList.add('crisis-mode');
    },

    /**
     * Applique les styles normaux
     * @param {HTMLElement} card - Carte de la startup
     * @param {Object} palette - Palette de couleurs
     */
    applyNormalStyles: function(card, palette) {
        card.style.borderColor = palette.primary;
        card.style.boxShadow = '0 10px 25px rgba(16, 185, 129, 0.2)';
        card.classList.remove('crisis-mode');
    },

    /**
     * Met à jour l'affichage des performances
     * @param {Object} performance - Données de performance
     * @param {boolean} isCrisis - En mode crise
     */
    updatePerformanceDisplay: function(performance, isCrisis = false) {
        const performanceSection = document.querySelector('.info-item:last-child .info-content');
        if (!performanceSection) return;
        
        const chartClass = isCrisis ? 'declining' : '';
        const textClass = isCrisis ? 'crisis-text' : 'normal-text';
        
        performanceSection.innerHTML = `
            ${this.createPerformanceChart(performance)}
            <span class="${textClass}">
                📉 Croissance: ${performance.growth}% | 👥 Utilisateurs: ${Utils.formatNumber(performance.users)}
            </span>
        `;
    },

    /**
     * Crée une modal générique
     * @param {Object} options - Options de la modal
     * @returns {HTMLElement} Élément modal
     */
    createModal: function(options) {
        const modal = document.createElement('div');
        modal.className = `modal modal-${options.type}`;
        
        modal.innerHTML = `
            <div class="modal-content">
                <h2 class="modal-title">${options.title}</h2>
                <div class="modal-body">${options.content}</div>
                <div class="modal-actions">
                    ${this.createModalButtons(options.buttons)}
                </div>
            </div>
        `;
        
        // Attacher les événements aux boutons
        modal.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-btn')) {
                const buttonIndex = parseInt(e.target.dataset.buttonIndex);
                const button = options.buttons[buttonIndex];
                if (button && button.onclick) {
                    button.onclick();
                }
            }
        });
        
        return modal;
    },

    /**
     * Crée les boutons de modal
     * @param {Array} buttons - Liste des boutons
     * @returns {string} HTML des boutons
     */
    createModalButtons: function(buttons) {
        return buttons.map((button, index) => 
            `<button class="modal-btn ${button.class}" data-button-index="${index}">
                ${button.text}
            </button>`
        ).join('');
    },

    /**
     * Ferme la modal active
     */
    closeModal: function() {
        const modal = document.querySelector('.modal');
        if (modal) {
            Utils.safeRemove(modal);
        }
    },

    /**
     * Affiche/cache les boutons d'action
     * @param {boolean} show - Afficher ou cacher
     */
    toggleActionButtons: function(show = true) {
        const actions = document.getElementById("actions");
        if (actions) {
            actions.style.display = show ? "flex" : "none";
        }
    }
};
