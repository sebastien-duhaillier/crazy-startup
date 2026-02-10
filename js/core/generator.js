// 🏗️ Générateur de startups - Fonctions principales
const StartupGenerator = {
    /**
     * Génère un nom de startup aléatoire
     * @returns {string} Nom de startup
     */
    generateCompanyName: function() {
        const structure = Math.random();
        
        if (structure < 0.4) {
            // Préfixe + Concept
            return Utils.getRandomItem(STARTUP_DATA.prefixes) + 
                   Utils.getRandomItem(STARTUP_DATA.concepts);
        } else if (structure < 0.7) {
            // Concept + Suffixe
            return Utils.getRandomItem(STARTUP_DATA.concepts) + 
                   Utils.getRandomItem(STARTUP_DATA.suffixes);
        } else {
            // Préfixe + Concept + Suffixe
            return Utils.getRandomItem(STARTUP_DATA.prefixes) + 
                   Utils.getRandomItem(STARTUP_DATA.concepts) + 
                   Utils.getRandomItem(STARTUP_DATA.suffixes);
        }
    },

    /**
     * Génère des données de financement
     * @returns {Object} Données de financement
     */
    generateFundingData: function() {
        const amounts = [1.2, 2.5, 5.1, 12.8, 25.3, 48.7, 150.2, 500.5, 1200.8];
        const currencies = ["M€", "M$"];
        const rounds = ["Seed", "Serie A", "Serie B", "Serie C", "Serie D"];
        
        return {
            amount: Utils.getRandomItem(amounts),
            currency: Utils.getRandomItem(currencies),
            round: Utils.getRandomItem(rounds)
        };
    },

    /**
     * Calcule la valuation basée sur le financement
     * @param {Object} funding - Données de financement
     * @returns {number} Valuation estimée
     */
    calculateValuation: function(funding) {
        const multiplier = Utils.getRandomNumber(5, 15);
        return Utils.roundToDecimals(funding.amount * multiplier);
    },

    /**
     * Génère des KPIs de performance aléatoires
     * @returns {Object} Données de performance
     */
    generatePerformanceMetrics: function() {
        return {
            growth: Math.floor(Utils.getRandomNumber(50, 500)),
            users: Math.floor(Utils.getRandomNumber(10000, 1000000)),
            retention: Math.floor(Utils.getRandomNumber(60, 95)),
            satisfaction: Math.floor(Utils.getRandomNumber(70, 98))
        };
    },

    /**
     * Génère un logo SVG basique
     * @param {Object} startup - Objet startup
     * @returns {string} Code SVG
     */
    generateSVGLogo: function(startup) {
        const shapes = ['circle', 'rect', 'polygon', 'path'];
        const shape = Utils.getRandomItem(shapes);
        const palette = startup.palette;
        
        let shapeElement = '';
        switch(shape) {
            case 'circle':
                shapeElement = `<circle cx="40" cy="40" r="25" fill="${palette.primary}" />
                              <circle cx="40" cy="40" r="15" fill="${palette.secondary}" />`;
                break;
            case 'rect':
                shapeElement = `<rect x="15" y="15" width="50" height="50" fill="${palette.primary}" rx="10" />
                              <rect x="25" y="25" width="30" height="30" fill="${palette.secondary}" rx="5" />`;
                break;
            case 'polygon':
                shapeElement = `<polygon points="40,10 65,65 15,65" fill="${palette.primary}" />
                              <polygon points="40,25 55,50 25,50" fill="${palette.secondary}" />`;
                break;
            case 'path':
                shapeElement = `<path d="M40,10 Q65,40 40,70 Q15,40 40,10" fill="${palette.primary}" />
                              <path d="M40,20 Q55,40 40,60 Q25,40 40,20" fill="${palette.secondary}" />`;
                break;
        }
        
        return `
            <svg class="logo-svg" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="grad${startup.id}" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:${palette.primary};stop-opacity:1" />
                        <stop offset="100%" style="stop-color:${palette.secondary};stop-opacity:1" />
                    </linearGradient>
                </defs>
                ${shapeElement}
                <text x="40" y="75" text-anchor="middle" font-size="8" fill="${palette.accent}" font-weight="bold">
                    ${startup.name.substring(0, 6)}
                </text>
            </svg>
        `;
    },

    /**
     * Crée un objet startup complet
     * @returns {Object} Startup générée
     */
    createStartup: function() {
        const palette = Utils.getRandomItem(STARTUP_DATA.colorPalettes);
        const funding = this.generateFundingData();
        const valuation = this.calculateValuation(funding);
        
        return {
            id: Date.now(),
            name: this.generateCompanyName(),
            slogan: Utils.getRandomItem(STARTUP_DATA.slogans),
            businessModel: Utils.getRandomItem(STARTUP_DATA.businessModels),
            product: Utils.getRandomItem(STARTUP_DATA.products),
            logo: Utils.getRandomItem(STARTUP_DATA.logos),
            palette: palette,
            funding: funding,
            valuation: valuation,
            performance: this.generatePerformanceMetrics(),
            isUnicorn: valuation > 1000,
            createdAt: new Date()
        };
    },

    /**
     * Génère un elevator pitch personnalisé
     * @param {Object} startup - Objet startup
     * @returns {string} Elevator pitch
     */
    generateElevatorPitch: function(startup) {
        const templates = [
            `Nous sommes ${startup.name}, et nous révolutionnons ${startup.businessModel.toLowerCase()} avec notre ${startup.product.toLowerCase()}. Notre mission : ${startup.slogan.toLowerCase()}.`,
            `${startup.name} développe ${startup.product.toLowerCase()} pour transformer ${startup.businessModel.toLowerCase()}. Pourquoi ? Parce que nous croyons qu'il faut ${startup.slogan.toLowerCase()}.`,
            `Imaginez un monde où ${startup.slogan.toLowerCase()}. C'est exactement ce que ${startup.name} réalise avec ${startup.product.toLowerCase()} dans le domaine ${startup.businessModel.toLowerCase()}.`,
            `En tant que CEO de ${startup.name}, je peux vous affirmer que notre ${startup.product.toLowerCase()} va totalement disructer le marché du ${startup.businessModel.toLowerCase()}. Nous avons déjà levé ${startup.funding.amount}${startup.funding.currency} et notre objectif est simple : ${startup.slogan.toLowerCase()}.`
        ];
        
        return Utils.getRandomItem(templates);
    }
};
