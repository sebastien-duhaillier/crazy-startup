// 🎲 Fonctions utilitaires générales
const Utils = {
    /**
     * Sélectionne un élément aléatoire dans un tableau
     * @param {Array} array - Tableau d'éléments
     * @returns {*} Élément aléatoire
     */
    getRandomItem: function(array) {
        return array[Math.floor(Math.random() * array.length)];
    },

    /**
     * Génère un nombre aléatoire entre min et max
     * @param {number} min - Valeur minimum
     * @param {number} max - Valeur maximum
     * @returns {number} Nombre aléatoire
     */
    getRandomNumber: function(min, max) {
        return Math.random() * (max - min) + min;
    },

    /**
     * Formate un nombre avec des séparateurs de milliers
     * @param {number} number - Nombre à formater
     * @returns {string} Nombre formaté
     */
    formatNumber: function(number) {
        return number.toLocaleString();
    },

    /**
     * Arrondit un nombre à n décimales
     * @param {number} number - Nombre à arrondir
     * @param {number} decimals - Nombre de décimales
     * @returns {number} Nombre arrondi
     */
    roundToDecimals: function(number, decimals = 1) {
        return Math.round(number * Math.pow(10, decimals)) / Math.pow(10, decimals);
    },

    /**
     * Créer un délai asynchrone
     * @param {number} ms - Millisecondes d'attente
     * @returns {Promise} Promise qui se résout après le délai
     */
    delay: function(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    /**
     * Log avec timestamp et emoji
     * @param {string} message - Message à logger
     * @param {string} emoji - Emoji pour le log
     */
    log: function(message, emoji = "📝") {
        console.log(`${emoji} [${new Date().toLocaleTimeString()}] ${message}`);
    },

    /**
     * Supprime un élément du DOM en toute sécurité
     * @param {HTMLElement|string} element - Élément ou sélecteur
     */
    safeRemove: function(element) {
        const el = typeof element === 'string' ? document.querySelector(element) : element;
        if (el && el.parentNode) {
            el.parentNode.removeChild(el);
        }
    },

    /**
     * Copie du texte dans le presse-papiers
     * @param {string} text - Texte à copier
     * @returns {Promise<boolean>} Succès de l'opération
     */
    copyToClipboard: async function(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            console.error('Erreur lors de la copie:', err);
            return false;
        }
    }
};

// 🔧 Fonctions de diagnostic pour déboguer les problèmes
window.debugApp = function() {
    console.log("=== DIAGNOSTIC DE L'APPLICATION ===");
    
    // Test des boutons
    console.log("1. Test des boutons:");
    const generateBtn = document.getElementById("generate-btn");
    const themeBtn = document.getElementById("theme-toggle");
    
    console.log("- Bouton génération:", generateBtn ? "✅ OK" : "❌ MANQUANT");
    console.log("- Bouton thème:", themeBtn ? "✅ OK" : "❌ MANQUANT");
    
    // Test des modules
    console.log("\n2. Test des modules:");
    console.log("- AppController:", typeof AppController !== 'undefined' ? "✅ OK" : "❌ MANQUANT");
    console.log("- CrisisManager:", typeof CrisisManager !== 'undefined' ? "✅ OK" : "❌ MANQUANT");
    console.log("- UIManager:", typeof UIManager !== 'undefined' ? "✅ OK" : "❌ MANQUANT");
    console.log("- EventManager:", typeof EventManager !== 'undefined' ? "✅ OK" : "❌ MANQUANT");
    
    // Test de génération
    console.log("\n3. Test de génération:");
    try {
        AppController.generateNewStartup();
        console.log("- Génération startup: ✅ OK");
    } catch (error) {
        console.log("- Génération startup: ❌ ERREUR:", error);
    }
    
    // Test de la crise
    console.log("\n4. Test du système de crise:");
    try {
        const currentStartup = AppState.currentStartup;
        if (currentStartup) {
            CrisisManager.triggerEconomicCrisis();
            console.log("- Crise économique: ✅ OK");
        } else {
            console.log("- Crise économique: ⚠️ Pas de startup active");
        }
    } catch (error) {
        console.log("- Crise économique: ❌ ERREUR:", error);
    }
};

window.testModal = function() {
    console.log("Test modal:");
    const modal = UIManager.createModal({
        type: 'test',
        title: 'Test Modal',
        content: 'Ceci est un test de modal',
        buttons: [
            {
                text: 'OK',
                class: 'success-btn',
                onclick: () => {
                    console.log("Bouton OK cliqué!");
                    UIManager.closeModal();
                }
            },
            {
                text: 'Annuler',
                class: 'crisis-btn',
                onclick: () => {
                    console.log("Bouton Annuler cliqué!");
                    UIManager.closeModal();
                }
            }
        ]
    });
    document.body.appendChild(modal);
};

console.log("🔧 Fonctions de debug chargées: debugApp() et testModal()");
