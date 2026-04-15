import { gameState, resetGameState } from './gameState.js'; 

export default class MainMenu extends Phaser.Scene {

    constructor() {
        super('MainMenu');
    }

    preload() {
        this.load.image('menu_bg', '../Assets/Backgrounds/Portada.png');
        this.load.audio('bgMusic', '../Assets/Music/music.mp3');
    }

    create() {
        resetGameState(); 

        let isSettingsOpen = false;

        const bg = this.add.image(640, 360, 'menu_bg');
        bg.setDisplaySize(1280, 720);

        if (!this.sound.get('bgMusic')) {
            this.music = this.sound.add('bgMusic', { loop: true });
            this.input.once('pointerdown', () => {
                this.music.play();
            });
        }
        this.sound.volume = gameState.volume;

        const playBg = this.add.graphics();
        playBg.fillStyle(0xffffff, 1);
        playBg.lineStyle(4, 0x8a2be2);
        playBg.fillRoundedRect(540, 390, 200, 60, 15);
        playBg.strokeRoundedRect(540, 390, 200, 60, 15);

        const playText = this.add.text(640, 420, "JUGAR", {
            fontSize: "32px", fill: "#8a2be2"
        }).setOrigin(0.5);

        const playZone = this.add.zone(640, 420, 200, 60)
            .setOrigin(0.5).setInteractive({ useHandCursor: true });

        playZone.on("pointerover", () => {
            playBg.clear();
            playBg.fillStyle(0x8a2be2, 1);
            playBg.lineStyle(4, 0x8a2be2);
            playBg.fillRoundedRect(540, 390, 200, 60, 15);
            playText.setColor("#ffffff");
        });

        playZone.on("pointerout", () => {
            playBg.clear();
            playBg.fillStyle(0xffffff, 1);
            playBg.lineStyle(4, 0x8a2be2);
            playBg.fillRoundedRect(540, 390, 200, 60, 15);
            playText.setColor("#8a2be2");
        });

        playZone.on("pointerdown", () => {
            if(isSettingsOpen) return;
            document.getElementById('settingsBox').style.display = 'none';
            this.scene.start("Scene1");
        });

        const configBg = this.add.graphics();
        configBg.fillStyle(0xffffff, 1);
        configBg.lineStyle(4, 0x8a2be2);
        configBg.fillRoundedRect(520, 500, 240, 60, 15);
        configBg.strokeRoundedRect(520, 500, 240, 60, 15);

        const configText = this.add.text(640, 530, "CONFIGURACIÓN", {
            fontSize: "24px", fill: "#8a2be2"
        }).setOrigin(0.5);

        const configZone = this.add.zone(640, 530, 240, 60)
            .setOrigin(0.5).setInteractive({ useHandCursor: true });

        configZone.on("pointerover", () => {
            configBg.clear();
            configBg.fillStyle(0x8a2be2, 1);
            configBg.lineStyle(4, 0x8a2be2);
            configBg.fillRoundedRect(520, 500, 240, 60, 15);
            configText.setColor("#ffffff");
        });

        configZone.on("pointerout", () => {
            configBg.clear();
            configBg.fillStyle(0xffffff, 1);
            configBg.lineStyle(4, 0x8a2be2);
            configBg.fillRoundedRect(520, 500, 240, 60, 15);
            configText.setColor("#8a2be2");
        });

        configZone.on("pointerdown", () => {
            isSettingsOpen = true;
            document.getElementById("settingsBox").style.display = "block";
            document.getElementById("volumeSlider").value = gameState.volume;
        });

        const btnControlsBg = this.add.graphics();
        btnControlsBg.fillStyle(0x2d1b4e, 1); 
        btnControlsBg.fillRoundedRect(20, 640, 200, 50, 20); 
        
        const controlsBtnText = this.add.text(120, 665, "🎮 Controles", {
            fontSize: "24px", fill: "#ffffff"
        }).setOrigin(0.5);

        const controlsBtnZone = this.add.zone(120, 665, 200, 50).setOrigin(0.5).setInteractive({ useHandCursor: true });

        const controlsPanel = this.add.container(640, 360).setVisible(false);
        const controlsOverlay = this.add.rectangle(0, 0, 1280, 720, 0x000000, 0.7).setInteractive();
        
        const panelBg = this.add.graphics();
        panelBg.fillStyle(0xce93d8, 1); 
        panelBg.lineStyle(8, 0x4a148c, 1); 
        panelBg.fillRoundedRect(-260, -185, 520, 370, 25); // Lo hice un poco más grande para que quepa el texto extra
        panelBg.strokeRoundedRect(-260, -185, 520, 370, 25);

        const controlsTitle = this.add.text(0, -135, "CONTROLES DEL JUEGO", {
            fontSize: "30px", fill: "#4a148c", fontStyle: "bold"
        }).setOrigin(0.5);

        // --- AQUÍ AÑADIMOS LA NUEVA INSTRUCCIÓN ---
        const controlsText = this.add.text(0, -10, 
            "⬅️ ➡️  : Moverse\n\n" +
            "  E    : Interactuar / Entregar\n\n" +
            "1 al 6 : Seleccionar objeto\n\n" +
            "  ESC  : Pausar el juego", {
            fontSize: "24px", fill: "#4a148c", align: "center",
            stroke: "#4a148c", strokeThickness: 1 
        }).setOrigin(0.5);

        const closeBg = this.add.graphics();
        closeBg.fillStyle(0xff4444, 1); 
        closeBg.fillRoundedRect(-75, 120, 150, 45, 22.5); 

        const closeBtnText = this.add.text(0, 142.5, "CERRAR", {
            fontSize: "20px", fill: "#ffffff", fontStyle: "bold"
        }).setOrigin(0.5);

        const closeZone = this.add.zone(0, 142.5, 150, 45).setOrigin(0.5).setInteractive({ useHandCursor: true });

        controlsPanel.add([controlsOverlay, panelBg, controlsTitle, controlsText, closeBg, closeBtnText, closeZone]);

        controlsBtnZone.on("pointerover", () => {
            btnControlsBg.clear();
            btnControlsBg.fillStyle(0x4a148c, 1); 
            btnControlsBg.fillRoundedRect(20, 640, 200, 50, 20);
            controlsBtnText.setStyle({ fill: "#ffff00" });
        });
        
        controlsBtnZone.on("pointerout", () => {
            btnControlsBg.clear();
            btnControlsBg.fillStyle(0x2d1b4e, 1); 
            btnControlsBg.fillRoundedRect(20, 640, 200, 50, 20);
            controlsBtnText.setStyle({ fill: "#ffffff" });
        });
        
        controlsBtnZone.on("pointerdown", () => {
            if (isSettingsOpen) return;
            controlsPanel.setVisible(true);
        });

        closeZone.on("pointerover", () => {
            closeBg.clear();
            closeBg.fillStyle(0xff6666, 1); 
            closeBg.fillRoundedRect(-75, 120, 150, 45, 22.5);
            closeBtnText.setStyle({ fill: "#ffff00" });
        });
        
        closeZone.on("pointerout", () => {
            closeBg.clear();
            closeBg.fillStyle(0xff4444, 1); 
            closeBg.fillRoundedRect(-75, 120, 150, 45, 22.5);
            closeBtnText.setStyle({ fill: "#ffffff" });
        });
        
        closeZone.on("pointerdown", () => {
            controlsPanel.setVisible(false);
        });

        const volumeSlider = document.getElementById("volumeSlider");
        const closeSettingsBtn = document.getElementById("closeSettingsBtn");

        if (volumeSlider) {
            volumeSlider.oninput = (event) => {
                gameState.volume = parseFloat(event.target.value);
                this.sound.volume = gameState.volume;
            };
        }

        if (closeSettingsBtn) {
            closeSettingsBtn.onclick = () => {
                document.getElementById("settingsBox").style.display = "none";
                setTimeout(() => { isSettingsOpen = false; }, 100);
            };
        }

        const inventoryEl = document.getElementById("inventory");
        const missionBoxEl = document.getElementById("missionBox");
        
        if (inventoryEl) inventoryEl.style.display = "none";
        if (missionBoxEl) missionBoxEl.style.display = "none";
    }
}