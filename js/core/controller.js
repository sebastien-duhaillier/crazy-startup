// 🎯 Contrôleur principal de l'application
const AppController = {
    /**
     * Génère une nouvelle startup
     */
    generateNewStartup: function() {
        Utils.log("Génération d'une nouvelle startup", "🎯");
        
        // Réinitialiser l'état
        AppState.resetForNewStartup();
        
        // Générer la startup
        const startup = StartupGenerator.createStartup();
        
        // Appliquer le thème de couleur
        UIManager.applyColorTheme(startup.palette);
        
        // Afficher la startup
        UIManager.displayStartup(startup);
        UIManager.toggleActionButtons(true);
        
        // Créer des effets visuels
        VisualEffects.createFloatingParticles();
        
        // Mettre à jour les statistiques
        AppState.updateStatsAfterGeneration(startup);
        
        // Démarrer le timer de crise
        Utils.delay(100).then(() => {
            CrisisManager.startCrisisTimer();
        });
        
        Utils.log(`Startup "${startup.name}" générée avec succès`, "✅");
    },



    /**
     * Copie les informations de la startup actuelle
     */
    copyCurrentStartup: function() {
        if (!AppState.currentStartup) {
            alert("Aucune startup à copier !");
            return;
        }
        
        const startup = AppState.currentStartup;
        const text = `
🚀 ${startup.name}
${startup.slogan}

📈 Business: ${startup.businessModel}
🛠️ Produit: ${startup.product}
💰 Funding: ${startup.funding.amount}${startup.funding.currency} en ${startup.funding.round}

Généré par le Générateur de Startup Absurde
        `.trim();

        Utils.copyToClipboard(text).then(success => {
            const btn = document.getElementById("copy-btn");
            if (success && btn) {
                const originalText = btn.textContent;
                btn.textContent = "✅ Copié !";
                setTimeout(() => {
                    btn.textContent = originalText;
                }, 2000);
            }
        });
    },

    /**
     * Partage la startup actuelle
     */
    shareCurrentStartup: function() {
        if (!AppState.currentStartup) {
            alert("Aucune startup à partager !");
            return;
        }
        
        const startup = AppState.currentStartup;
        const text = `Découvrez ma startup révolutionnaire: ${startup.name} - ${startup.slogan}`;
        
        if (navigator.share) {
            navigator.share({
                title: `${startup.name} - Startup Absurde`,
                text: text,
                url: window.location.href
            });
        } else {
            // Fallback: copie dans le presse-papiers
            this.copyCurrentStartup();
        }
    },

    /**
     * Télécharge la startup actuelle en Markdown
     */
    downloadCurrentStartup: function() {
        if (!AppState.currentStartup) {
            alert("Aucune startup à télécharger !");
            return;
        }
        
        const startup = AppState.currentStartup;
        const content = `
# ${startup.logo} ${startup.name}

**Slogan:** ${startup.slogan}

## Business Model
${startup.businessModel}

## Produit Phare
${startup.product}

## Financement
${startup.funding.amount}${startup.funding.currency} levés en ${startup.funding.round}

## Performance
- Croissance: +${startup.performance.growth}%
- Utilisateurs: ${Utils.formatNumber(startup.performance.users)}
- Rétention: ${startup.performance.retention}%
- Satisfaction: ${startup.performance.satisfaction}%

---
*Généré par le Générateur de Startup Absurde*
        `.trim();

        const blob = new Blob([content], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${startup.name.replace(/[^a-zA-Z0-9]/g, '_')}_startup.md`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    },

    /**
     * Remplace le logo emoji par un SVG
     */
    generateSVGLogo: function() {
        if (!AppState.currentStartup) {
            alert("Générez d'abord une startup !");
            return;
        }
        
        const startup = AppState.currentStartup;
        const logoSVG = StartupGenerator.generateSVGLogo(startup);
        
        const logoElement = document.querySelector('.startup-logo');
        if (logoElement) {
            logoElement.innerHTML = logoSVG;
            logoElement.style.display = 'flex';
            logoElement.style.justifyContent = 'center';
        }
        
        // Feedback visuel
        const btn = document.getElementById('generate-logo');
        if (btn) {
            VisualEffects.flashColor(btn, '#10b981');
            const originalText = btn.textContent;
            btn.textContent = '✅ Logo généré !';
            setTimeout(() => {
                btn.textContent = originalText;
            }, 2000);
        }
    },

    /**
     * Affiche l'elevator pitch dans une modal
     */
    showElevatorPitch: function() {
        if (!AppState.currentStartup) {
            alert('Générez d\'abord une startup !');
            return;
        }
        
        const startup = AppState.currentStartup;
        const pitch = StartupGenerator.generateElevatorPitch(startup);
        
        const modal = UIManager.createModal({
            type: 'pitch',
            title: '🎤 Elevator Pitch',
            content: `
                <div class="pitch-content">
                    <p class="pitch-text">"${pitch}"</p>
                </div>
            `,
            buttons: [
                {
                    text: 'Fermer',
                    class: 'primary-btn',
                    onclick: () => UIManager.closeModal()
                }
            ]
        });
        
        document.body.appendChild(modal);
    }
};
