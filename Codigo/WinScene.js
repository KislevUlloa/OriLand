import { gameState } from './gameState.js';

export default class WinScene extends Phaser.Scene {

    constructor() {
        super("WinScene");
    }

    create() {
        // Ocultar la UI de HTML para que la pantalla final esté limpia
        document.getElementById("inventory").style.display = "none";
        document.getElementById("missionBox").style.display = "none";

        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Fondo oscuro semitransparente (0.8 = 80% de oscuridad)
        // Al usar 'scene.launch' en Scene1, el fondo del juego se verá a través de este rectángulo.
        this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.8);

        const timeDiffMilliseconds = Date.now() - gameState.startTime;
        const timeInSeconds = Math.floor(timeDiffMilliseconds / 1000);

        this.add.text(width / 2, 200, "¡GANASTE!", {
            fontSize: "72px",
            color: "#ffca28",
            fontStyle: "bold",
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5);

        this.add.text(width / 2, 320, "Tiempo total: " + timeInSeconds + " segundos", {
            fontSize: "32px",
            color: "#ffffff",
            shadow: { offsetX: 2, offsetY: 2, color: '#000', blur: 3, fill: true }
        }).setOrigin(0.5);

        this.add.text(width / 2, 380, "Puntos obtenidos: " + gameState.score, {
            fontSize: "32px",
            color: "#ffff00",
            fontStyle: "bold",
            shadow: { offsetX: 2, offsetY: 2, color: '#000', blur: 3, fill: true }
        }).setOrigin(0.5);

        // ==========================================
        // BOTÓN CON BORDES REDONDEADOS
        // ==========================================
        const btnWidth = 320;
        const btnHeight = 70;
        const cornerRadius = 20; 
        
        // Calculamos la posición X e Y desde la esquina superior izquierda del botón
        const btnX = (width / 2) - (btnWidth / 2);
        const btnY = 520 - (btnHeight / 2);

        // Objeto gráfico para dibujar el fondo del botón
        const btnBackground = this.add.graphics();

        // Función auxiliar para dibujar el botón y cambiar de color fácilmente
        const drawButton = (bgColor) => {
            btnBackground.clear();
            btnBackground.fillStyle(bgColor, 1);
            btnBackground.fillRoundedRect(btnX, btnY, btnWidth, btnHeight, cornerRadius);
        };

        // Dibujamos el estado inicial (blanco)
        drawButton(0xffffff);

        // Texto centrado sobre el gráfico
        const btnText = this.add.text(width / 2, 520, "VOLVER AL MENÚ", {
            fontSize: "28px",
            fontStyle: 'bold',
            color: "#000000"
        }).setOrigin(0.5);

        // Zona interactiva del tamaño del botón
        const hitZone = this.add.zone(width / 2, 520, btnWidth, btnHeight);
        hitZone.setInteractive({ useHandCursor: true });

        // Hover: Cambia el fondo a amarillo y el texto a blanco
        hitZone.on("pointerover", () => {
            drawButton(0xffca28); // #ffca28 en hexadecimal para Phaser
            btnText.setColor("#ffffff");
        });

        // Hover out: Vuelve al estado normal
        hitZone.on("pointerout", () => {
            drawButton(0xffffff); 
            btnText.setColor("#000000");
        });

        // Acción al presionar (Volver al menú suavemente)
        hitZone.on("pointerdown", () => {
            // ¡MUY IMPORTANTE! Tenemos que detener la Scene1 que se quedó pausada en el fondo.
            this.scene.stop("Scene1"); 
            this.scene.start("MainMenu"); 
        });
    }
}