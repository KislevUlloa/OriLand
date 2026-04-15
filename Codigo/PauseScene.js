export default class PauseScene extends Phaser.Scene {
    constructor() {
        super('PauseScene');
    }

    // Recibimos el nombre de la escena que nos llamó (para saber a cuál regresar)
    init(data) {
        this.sceneToPause = data.currentScene;
    }

    create() {
        // 1. Fondo negro semitransparente que cubre todo
        this.add.rectangle(640, 360, 1280, 720, 0x000000, 0.6);

        // 2. La "Mini Ventana" (Un rectángulo gris con borde)
        this.add.rectangle(640, 360, 400, 300, 0x333333).setStrokeStyle(4, 0x8b5a2b);

        // 3. Título del menú
        this.add.text(640, 260, 'PAUSA', { 
            fontSize: '40px', fill: '#ffffff', fontStyle: 'bold' 
        }).setOrigin(0.5);

        // 4. Botón REANUDAR
        const btnResume = this.add.text(640, 340, '▶ Reanudar', { 
            fontSize: '28px', fill: '#00ff00' 
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        btnResume.on('pointerover', () => btnResume.setStyle({ fill: '#ffffff' }));
        btnResume.on('pointerout', () => btnResume.setStyle({ fill: '#00ff00' }));
        
        btnResume.on('pointerdown', () => {
            this.reanudarJuego();
        });

        // 5. Botón SALIR
        const btnExit = this.add.text(640, 420, '✖ Salir al Menú', { 
            fontSize: '28px', fill: '#ff4444' 
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        btnExit.on('pointerover', () => btnExit.setStyle({ fill: '#ffffff' }));
        btnExit.on('pointerout', () => btnExit.setStyle({ fill: '#ff4444' }));
        
        btnExit.on('pointerdown', () => {
            this.scene.stop(this.sceneToPause); // Detiene por completo el nivel
            this.scene.stop(); // Cierra la ventana de pausa
            this.scene.start('MainMenu'); // Regresa a la pantalla de inicio
        });

        // 6. ¡NUEVO! Poder reanudar también presionando "ESC" de nuevo
        this.input.keyboard.on('keydown-ESC', () => {
            this.reanudarJuego();
        });
    }
    
    // Función de ayuda para no repetir código
    reanudarJuego() {
        this.scene.resume(this.sceneToPause); // Despausa el nivel
        this.scene.stop(); // Cierra esta ventana de pausa
    }
}