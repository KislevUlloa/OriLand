import { gameState, renderInventory, renderMissions, completeMission, checkCombination } from './gameState.js';

export default class Scene1 extends Phaser.Scene {
    constructor() { 
        super('Scene1'); 
    }

    preload() {
        this.load.image('background', '../Assets/Backgrounds/fondo.png');
        this.load.image('player', '../Assets/Players/player.png');
        this.load.image('npc', '../Assets/Players/npc.png');
        
        this.load.image('panal', '../Assets/Object/object.png'); 
        
        this.load.image('B_vacio', '../Assets/Object/B_vacio.png');
        this.load.image('B_lleno', '../Assets/Object/B_lleno.png');
        
        this.load.image('Cubo_M', '../Assets/Object/Cubo_M.png');
        this.load.image('Cubo_D', '../Assets/Object/Cubo_D.png');
    }

    create() {
        this.add.image(0, 0, 'background').setOrigin(0, 0).setDisplaySize(1280, 720);
        this.physics.world.setBounds(0, 0, 1550, 720);

        this.player = this.physics.add.sprite(640, 470, 'player').setScale(0.6);
        this.player.setCollideWorldBounds(true);
        this.player.body.setSize(100, 250);

        this.npc = this.physics.add.sprite(140, 570, 'npc').setScale(0.3).setImmovable(true);

        this.npcDialogContainer = this.add.container(this.npc.x, this.npc.y - 120).setVisible(false);
        const labelBg = this.add.graphics();
        labelBg.fillStyle(0xf3e5f5, 1).lineStyle(2, 0x8a2be2, 1);
        labelBg.fillRoundedRect(-210, -30, 420, 60, 10).strokeRoundedRect(-210, -30, 420, 60, 10);
        const textPart1 = this.add.text(-200, -12, "WAWAWAWA (", { fontSize: '18px', fill: '#000000', fontStyle: 'bold' });
        this.missionText = this.add.text(textPart1.x + textPart1.width, -12, "", { fontSize: '18px', fill: '#8a2be2', fontStyle: 'bold' });
        this.textPart3 = this.add.text(0, -12, ")", { fontSize: '18px', fill: '#000000', fontStyle: 'bold' });
        this.npcDialogContainer.add([labelBg, textPart1, this.missionText, this.textPart3]);

        this.cursors = this.input.keyboard.createCursorKeys();
        this.keyE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.escKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

        this.door = this.add.zone(1150, 360, 100, 450);
        this.physics.add.existing(this.door, true);
        this.physics.add.overlap(this.player, this.door, () => {
            if (gameState.missions[0].completed) this.scene.start('Scene2');
        });

        const pauseBtn = this.add.text(1100, 40, '⏸ PAUSA', {
            fontSize: '24px', fill: '#ffffff', backgroundColor: '#000000', padding: { x: 10, y: 5 }
        }).setInteractive().setScrollFactor(0);
        pauseBtn.on('pointerdown', () => {
            this.scene.pause();
            this.scene.launch('PauseScene', { currentScene: 'Scene1' });
        });

        document.getElementById("inventory").style.display = "block";
        document.getElementById("missionBox").style.display = "block";
        renderInventory();
        renderMissions();

        if (!gameState.missions[0].completed && !gameState.inventory.includes("panal") && !gameState.inventory.includes("panal-sus")) {
            this.panalObj = this.physics.add.image(270, 390, 'panal').setDisplaySize(80, 80);
            this.panalObj.itemName = "panal"; 
            this.physics.add.overlap(this.player, this.panalObj, this.collectItem, null, this);
        }

        this.basura = this.physics.add.image(1050, 520, 'B_vacio').setDisplaySize(120, 150);
        this.basura.setImmovable(true);
        if (gameState.missions[1].completed) {
            this.basura.setTexture('B_lleno');
        }

        if (!gameState.missions[3].completed && !gameState.inventory.includes("torrecubos")) {
            if (!gameState.inventory.includes("cubo1")) {
                this.cubo1 = this.physics.add.image(900, 540, 'Cubo_M').setDisplaySize(100, 100);
                this.cubo1.itemName = "cubo1";
                this.physics.add.overlap(this.player, this.cubo1, this.collectItem, null, this);
            }
        }
    }

    collectItem(player, itemToCollect) {
        if (Phaser.Input.Keyboard.JustDown(this.keyE)) {
            if (gameState.inventory.length < gameState.maxSlots) {
                gameState.inventory.push(itemToCollect.itemName); 
                gameState.selectedSlot = gameState.inventory.length - 1; 
                itemToCollect.destroy(); 
                
                checkCombination(); 
                renderInventory(); 
            }
        }
    }

    update() {
        this.player.setVelocityX(0);
        if (this.cursors.left.isDown) {
            this.player.setVelocityX(-300);
            this.player.flipX = true; 
        } else if (this.cursors.right.isDown) {
            this.player.setVelocityX(300);
            this.player.flipX = false; 
        }

        const distToNPC = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.npc.x, this.npc.y);
        const distToBasura = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.basura.x, this.basura.y);

        const tieneObjeto = gameState.selectedSlot !== null && gameState.inventory[gameState.selectedSlot];
        const item = tieneObjeto ? gameState.inventory[gameState.selectedSlot] : null;

        if (distToBasura < 150 && Phaser.Input.Keyboard.JustDown(this.keyE)) {
            if (item === "panal-sus" && !gameState.missions[1].completed) {
                gameState.inventory.splice(gameState.selectedSlot, 1);
                
                // NUEVO: Regresa a la primera casilla (0) en vez de null
                gameState.selectedSlot = 0; 
                
                this.basura.setTexture('B_lleno');
                
                completeMission(1);
                renderInventory();
                return; 
            }
        }

        if (distToNPC < 150 && Phaser.Input.Keyboard.JustDown(this.keyE)) {
            if (!tieneObjeto) {
                const currentMission = gameState.missions.find(m => !m.completed);
                if (currentMission) {
                    this.missionText.setText(currentMission.name);
                    this.textPart3.setX(this.missionText.x + this.missionText.width);
                    this.npcDialogContainer.setVisible(true);
                    this.time.delayedCall(3000, () => this.npcDialogContainer.setVisible(false));
                }
            } else {
                if (item === "panal" && !gameState.missions[0].completed) {
                    gameState.inventory[gameState.selectedSlot] = "panal-sus";
                    completeMission(0);
                    renderInventory();
                    this.npcDialogContainer.setVisible(false);
                } 
                else if (item === "juguete" && !gameState.missions[2].completed) {
                    this.processDelivery(2);
                }
                else if (item === "torrecubos" && !gameState.missions[3].completed) {
                    this.processDelivery(3);
                }
                else if (item === "dinoplush" && !gameState.missions[4].completed) {
                    this.processDelivery(4);
                    gameState.score += 100; 
                    this.scene.pause();
                    this.scene.launch('WinScene');
                }
            }
        }

        if (Phaser.Input.Keyboard.JustDown(this.escKey)) {
            this.scene.pause(); 
            this.scene.launch('PauseScene', { currentScene: 'Scene1' }); 
        }
    }

    processDelivery(index) {
        gameState.inventory.splice(gameState.selectedSlot, 1);
        
        // NUEVO: Regresa a la primera casilla (0) en vez de null
        gameState.selectedSlot = 0; 
        
        completeMission(index);
        renderInventory();
        this.npcDialogContainer.setVisible(false);
    }
}