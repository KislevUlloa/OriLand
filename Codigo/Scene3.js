import { gameState, renderInventory, checkCombination } from './gameState.js';

export default class Scene3 extends Phaser.Scene {

    constructor(){
        super("Scene3");
    }

    preload(){
        this.load.image("sala","../Assets/Backgrounds/sala.png");
        this.load.image("player","../Assets/Players/player.png");

        // Cargamos el tercer cubo
        this.load.image('Cubo_M', '../Assets/Object/Cubo_M.png');
        
        // Cargamos el peluche de dinosaurio para la última misión
        this.load.image('dinoplush', '../Assets/Object/Dinoplush.png');
    }

    create(){
        this.add.image(640,360,"sala").setDisplaySize(1280,720);

        // Jugador
        this.player = this.physics.add.sprite(640, 470, 'player');
        this.player.setScale(.6);
        this.player.setCollideWorldBounds(true);
        
        // HITBOX DEL JUGADOR
        this.player.body.setSize(100,300);
        this.player.body.setOffset(200,70);

        // bloquear vertical
        this.player.body.allowGravity = false;

        // Controles
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keyE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.escKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

        // puerta al pasillo
        const doorHall = this.add.zone(260,420,120,220);
        this.physics.world.enable(doorHall);
        doorHall.body.setAllowGravity(false);

        // puerta a cocina
        const doorKitchen = this.add.zone(1280,420,200,520);
        this.physics.world.enable(doorKitchen);
        doorKitchen.body.setAllowGravity(false);

        this.physics.add.overlap(this.player,doorHall,()=>{
            this.scene.start("Scene2");
        });

        this.physics.add.overlap(this.player,doorKitchen,()=>{
            this.scene.start("Scene4");
        });

        // ==========================================
        // APARICIÓN DEL CUBO 3 EN LA SALA
        // ==========================================
        if (!gameState.missions[3].completed && !gameState.inventory.includes("torrecubos") && !gameState.inventory.includes("cubo3")) {
            // Posicionado cerca del centro de la sala
            this.cubo3 = this.physics.add.image(560, 450, 'Cubo_M').setDisplaySize(100, 100); 
            this.cubo3.itemName = "cubo3";
            this.physics.add.overlap(this.player, this.cubo3, this.collectItem, null, this);
        }

        // ==========================================
        // APARICIÓN DEL DINOSAURIO EN LA SALA
        // ==========================================
        if (!gameState.missions[4].completed && !gameState.inventory.includes("dinoplush")) {
            // Posicionado en otra parte de la sala
            this.dinoObj = this.physics.add.image(700, 420, 'dinoplush').setDisplaySize(80, 80);
            this.dinoObj.itemName = "dinoplush";
            this.physics.add.overlap(this.player, this.dinoObj, this.collectItem, null, this);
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
            this.scene.launch('PauseScene', { currentScene: 'Scene3' }); 
        }
    }
}