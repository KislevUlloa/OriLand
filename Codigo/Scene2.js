import { gameState, renderInventory, checkCombination } from './gameState.js';

export default class Scene2 extends Phaser.Scene {

    constructor(){
        super("Scene2");
    }

    preload(){
        this.load.image("pasillo","../Assets/Backgrounds/pasillo.png");
        this.load.image("player","../Assets/Players/player.png");
        
        // Cargamos el segundo cubo
        this.load.image('Cubo_D', '../Assets/Object/Cubo_D.png');
        
    }

    create(){
        // fondo
        this.add.image(640,360,"pasillo").setDisplaySize(1280,720);

        // Jugador
        this.player = this.physics.add.sprite(640, 470, 'player');
        this.player.setScale(.6);
        this.player.setCollideWorldBounds(true);
        
        // HITBOX DEL JUGADOR
        this.player.body.setSize(100,300);
        this.player.body.setOffset(200,70);

        // bloquear movimiento vertical
        this.player.body.allowGravity = false;
        this.player.body.setVelocityY(0);

        // controles
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keyE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.escKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

        // puerta a habitación
        const doorRoom = this.add.zone(350,420,100,220);
        this.physics.world.enable(doorRoom);
        doorRoom.body.setAllowGravity(false);

        // puerta a sala
        const doorLiving = this.add.zone(900,420,100,220);
        this.physics.world.enable(doorLiving);
        doorLiving.body.setAllowGravity(false);

        // colisiones
        this.physics.add.overlap(this.player,doorRoom,()=>{
            this.scene.start("Scene1");
        });

        this.physics.add.overlap(this.player,doorLiving,()=>{
            this.scene.start("Scene3");
        });

        // ==========================================
        // APARICIÓN DEL CUBO 2 EN EL PASILLO
        // ==========================================
        // CORREGIDO: Ahora revisa la mission[3] (Armar torre de cubos)
        if (!gameState.missions[3].completed && !gameState.inventory.includes("torrecubos") && !gameState.inventory.includes("cubo2")) {
            this.cubo2 = this.physics.add.image(640, 380, 'Cubo_D').setDisplaySize(100, 100);
            this.cubo2.itemName = "cubo2";
            this.physics.add.overlap(this.player, this.cubo2, this.collectItem, null, this);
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

    update(){
        this.player.setVelocityX(0);

        if(this.cursors.left.isDown){
            this.player.setVelocityX(-200);
            this.player.flipX = true;
        }

        if(this.cursors.right.isDown){
            this.player.setVelocityX(200);
            this.player.flipX = false;
        }

        if (Phaser.Input.Keyboard.JustDown(this.escKey)) {
            this.scene.pause(); 
            this.scene.launch('PauseScene', { currentScene: 'Scene2' }); 
        }
    }
}