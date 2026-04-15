import { gameState, renderInventory } from './gameState.js';

export default class Scene4 extends Phaser.Scene {

constructor(){
    super("Scene4");
}

preload(){

    this.load.image("cocina","../Assets/Backgrounds/cocina.png");
    this.load.image("player","../Assets/Players/player.png");
    this.load.image("object2","../Assets/Object/object2.png");

}

create(){

    this.add.image(640,360,"cocina").setDisplaySize(1280,720);

    // Jugador
    this.player = this.physics.add.sprite(640,470,'player');
    this.player.setScale(.6);
    this.player.setCollideWorldBounds(true);

    // HITBOX DEL JUGADOR
    this.player.body.setSize(100,300);
    this.player.body.setOffset(200,70);

    // bloquear vertical
    this.player.body.allowGravity = false;

    // controles
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keyE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);

    // objeto
    this.object2 = this.physics.add.image(600,380,"object2");
    this.object2.setDisplaySize(80,80);
    this.object2.body.setAllowGravity(false);
    this.object2.body.setSize(150,180);

    // detectar contacto con objeto
    this.physics.add.overlap(
        this.player,
        this.object2,
        () => {
            this.canPick = true;
        },
        null,
        this
    );

    // puerta regreso
    const doorBack = this.add.zone(100,420,120,1220);
    this.physics.world.enable(doorBack);
    doorBack.body.setAllowGravity(false);

    this.physics.add.overlap(this.player,doorBack,()=>{
        this.scene.start("Scene3");
    });

    this.escKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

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

    // recoger objeto con E
    if(this.canPick && this.object2 && Phaser.Input.Keyboard.JustDown(this.keyE)){

        gameState.inventory.push("juguete");

        gameState.selectedSlot = gameState.inventory.length - 1;

        this.object2.destroy();
        this.object2 = null;

        renderInventory();

        this.canPick = false;

    }

    if (Phaser.Input.Keyboard.JustDown(this.escKey)) {
    this.scene.pause(); // Pausa la escena actual
    // Lanzamos la escena de pausa y le "pasamos" el nombre de esta escena
    this.scene.launch('PauseScene', { currentScene: 'Scene4' }); 
}

}

}