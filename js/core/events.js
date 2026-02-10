// 🎮 Initialisation et gestion des événements
const EventManager = {
    /**
     * Initialise tous les événements de l'application
     */
    initializeAllEvents: function() {
        Utils.log("Initialisation des événements", "🎮");
        
        // Charger les préférences
        AppState.loadSavedPreferences();
        
        // Événements principaux
        this.initializeMainButtons();
        this.initializeActionButtons();
        this.initializeUtilityButtons();
        this.initializeKeyboardShortcuts();
        this.initializeEasterEggs();
        
        // Initialiser les stats
        UIManager.updateGlobalStats();
        
        Utils.log("Tous les événements initialisés avec succès", "✅");
    },

    /**
     * Initialise les boutons principaux
     */
    initializeMainButtons: function() {
        // Bouton de génération principal
        const generateBtn = document.getElementById("generate-btn");
        if (generateBtn) {
            generateBtn.addEventListener("click", () => {
                AppController.generateNewStartup();
                if (Math.random() < 0.3) {
                    VisualEffects.createConfetti();
                }
            });
        }
    },

    /**
     * Initialise les boutons d'action
     */
    initializeActionButtons: function() {
        // Boutons avec vérification d'existence
        const actionButtons = [
            { id: "copy-btn", handler: () => AppController.copyCurrentStartup() },
            { id: "share-btn", handler: () => AppController.shareCurrentStartup() },
            { id: "download-btn", handler: () => AppController.downloadCurrentStartup() },
            { id: "generate-logo", handler: () => AppController.generateSVGLogo() },
            { id: "generate-pitch", handler: () => AppController.showElevatorPitch() },
            { 
                id: "rescue-startup", 
                handler: () => {
                    Utils.log("Bouton de sauvetage cliqué", "🦸‍♂️");
                    RescueSystem.attemptRescue();
                }
            }
        ];

        actionButtons.forEach(({ id, handler }) => {
            const btn = document.getElementById(id);
            if (btn) {
                btn.addEventListener("click", handler);
                Utils.log(`Bouton ${id} initialisé`, "✅");
            } else {
                Utils.log(`Bouton ${id} non trouvé`, "❌");
            }
        });
    },

    /**
     * Initialise les boutons utilitaires
     */
    initializeUtilityButtons: function() {
        // Bouton de changement de thème
        const themeBtn = document.getElementById("theme-toggle");
        if (themeBtn) {
            themeBtn.addEventListener("click", () => {
                AppState.toggleDarkMode();
            });
            Utils.log("Bouton de thème initialisé", "🌓");
        }

        // Bouton mode présentation
        const presentationBtn = document.getElementById("presentation-mode");
        if (presentationBtn) {
            presentationBtn.addEventListener("click", () => {
                AppState.togglePresentationMode();
            });
        }
    },

    /**
     * Initialise les raccourcis clavier
     */
    initializeKeyboardShortcuts: function() {
        document.addEventListener('keydown', (e) => {
            // Éviter les conflits avec les champs de saisie
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }

            switch(true) {
                case e.key === ' ':
                    e.preventDefault();
                    AppController.generateNewStartup();
                    break;
                    
                case e.key === 't' && e.ctrlKey:
                    e.preventDefault();
                    AppState.toggleDarkMode();
                    break;
                    
                case e.key === 'p' && e.ctrlKey:
                    e.preventDefault();
                    AppState.togglePresentationMode();
                    break;
                    
                case e.key === 'c' && e.ctrlKey && e.shiftKey:
                    e.preventDefault();
                    AppController.copyCurrentStartup();
                    break;
                    
                case e.key === 'r' && e.ctrlKey && e.shiftKey:
                    e.preventDefault();
                    if (CrisisManager.isActive) {
                        RescueSystem.attemptRescue();
                    }
                    break;
            }
        });

        Utils.log("Raccourcis clavier initialisés", "⌨️");
    },

    /**
     * Initialise les easter eggs
     */
    initializeEasterEggs: function() {
        // Double-clic sur le titre
        const title = document.querySelector('header h1');
        if (title) {
            title.addEventListener('dblclick', () => {
                VisualEffects.createConfetti();
                VisualEffects.addShakeEffect(title, 1000);
            });
        }

        // Triple-clic sur les stats pour debug
        const statsPanel = document.getElementById('stats-panel');
        if (statsPanel) {
            let clickCount = 0;
            statsPanel.addEventListener('click', () => {
                clickCount++;
                setTimeout(() => { clickCount = 0; }, 400);
                
                if (clickCount === 3) {
                    this.showDebugInfo();
                }
            });
        }
    },

    /**
     * Affiche les informations de debug
     */
    showDebugInfo: function() {
        const debugInfo = {
            "État actuel": AppState.currentStartup ? AppState.currentStartup.name : "Aucune startup",
            "Crise active": CrisisManager.isActive,
            "Mode sombre": AppState.isDarkTheme,
            "Mode présentation": AppState.isPresentationMode,
            "Statistiques": AppState.getStats()
        };
        
        console.table(debugInfo);
        alert("Informations de debug affichées dans la console (F12)");
    },

    /**
     * Gère les événements de modal
     * @param {HTMLElement} modal - Élément modal
     */
    handleModalEvents: function(modal) {
        // Fermeture par clic extérieur
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                UIManager.closeModal();
            }
        });

        // Fermeture par Échap
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                UIManager.closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);

        // Gestion des boutons de modal
        const buttons = modal.querySelectorAll('.modal-btn');
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                const action = button.dataset.action;
                if (typeof window[action] === 'function') {
                    window[action]();
                }
            });
        });
    }
};

// 🚀 Initialisation automatique quand le DOM est prêt
document.addEventListener('DOMContentLoaded', function() {
    EventManager.initializeAllEvents();
    
    Utils.log("🚀 Générateur de Startup Absurde v2.0 chargé avec succès !", "🎉");
    Utils.log("⌨️ Raccourcis: Espace=Générer, Ctrl+T=Thème, Ctrl+P=Présentation", "💡");
    Utils.log("🎭 Easter eggs: Double-clic titre, Triple-clic stats", "🥚");
    
    // Exposer les fonctions principales pour le debug
    window.AppController = AppController;
    window.CrisisManager = CrisisManager;
    window.RescueSystem = RescueSystem;
    window.AppState = AppState;
});
