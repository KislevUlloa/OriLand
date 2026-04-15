import MainMenu from './MainMenu.js';
import Scene1 from './Scene1.js';
import Scene2 from './Scene2.js';
import Scene3 from './Scene3.js';
import Scene4 from './Scene4.js';
import PauseScene from './PauseScene.js';
import WinScene from './WinScene.js';
import { gameState } from './gameState.js';

const config = {
    type: Phaser.AUTO,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 1280,
        height: 720
    },
    physics: {
        default: 'arcade',
        arcade: { 
            debug: false, // Ponlo en false cuando ya no quieras ver las cajas verdes
            gravity: { y: 0 } 
        }
    },
    // Aquí está el orden correcto de tus escenas
    scene: [MainMenu, Scene1, Scene2, Scene3, Scene4, PauseScene, WinScene] 
};

const game = new Phaser.Game(config);