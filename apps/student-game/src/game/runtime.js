import Phaser from "phaser";
import { QuizScene } from "./scenes/QuizScene.js";

export function createGameRuntime({ mountNode, questions, onComplete, onExit }) {
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    width: 960,
    height: 640,
    parent: mountNode,
    backgroundColor: "#13231f",
    physics: {
      default: "arcade",
      arcade: {
        gravity: { y: 900 },
        debug: false
      }
    },
    scene: [QuizScene]
  });

  game.scene.start("QuizScene", {
    questions,
    onComplete,
    onExit
  });

  return {
    destroy() {
      game.destroy(true);
    }
  };
}
