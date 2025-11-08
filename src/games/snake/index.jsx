'use client';

import { useEffect, useRef } from 'react';
import * as Phaser from 'phaser';

class SnakeScene extends Phaser.Scene {
  constructor() {
    super({ key: 'SnakeScene' });
    this.snake = [];
    this.food = null;
    this.direction = 'RIGHT';
    this.newDirection = 'RIGHT';
    this.cursors = null;
    this.score = 0;
    this.scoreText = null;
    this.gridSize = 20;
    this.speed = 150;
  }

  preload() {
    // No assets needed
  }

  create() {
    // Set background color
    this.cameras.main.setBackgroundColor('#1a1a1a');

    // Initialize snake
    this.snake = [];
    const startX = 10;
    const startY = 10;

    for (let i = 0; i < 3; i++) {
      this.snake.push(
        this.add.rectangle(
          (startX - i) * this.gridSize,
          startY * this.gridSize,
          this.gridSize - 2,
          this.gridSize - 2,
          i === 0 ? 0x9333ea : 0xc084fc
        )
      );
    }

    // Create food
    this.food = this.add.rectangle(
      15 * this.gridSize,
      15 * this.gridSize,
      this.gridSize - 2,
      this.gridSize - 2,
      0x22c55e
    );

    // Score text
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '24px',
      fill: '#fff',
      fontFamily: 'Arial'
    });

    // Controls
    this.cursors = this.input.keyboard.createCursorKeys();

    // Game loop
    this.time.addEvent({
      delay: this.speed,
      callback: this.updateSnake,
      callbackScope: this,
      loop: true
    });
  }

  update() {
    // Update direction based on input
    if (this.cursors.left.isDown && this.direction !== 'RIGHT') {
      this.newDirection = 'LEFT';
    } else if (this.cursors.right.isDown && this.direction !== 'LEFT') {
      this.newDirection = 'RIGHT';
    } else if (this.cursors.up.isDown && this.direction !== 'DOWN') {
      this.newDirection = 'UP';
    } else if (this.cursors.down.isDown && this.direction !== 'UP') {
      this.newDirection = 'DOWN';
    }
  }

  updateSnake() {
    this.direction = this.newDirection;

    const head = this.snake[0];
    let newX = head.x;
    let newY = head.y;

    switch (this.direction) {
      case 'LEFT':
        newX -= this.gridSize;
        break;
      case 'RIGHT':
        newX += this.gridSize;
        break;
      case 'UP':
        newY -= this.gridSize;
        break;
      case 'DOWN':
        newY += this.gridSize;
        break;
    }

    // Check wall collision
    const gameWidth = this.cameras.main.width;
    const gameHeight = this.cameras.main.height;

    if (newX < 0 || newX >= gameWidth || newY < 0 || newY >= gameHeight) {
      this.gameOver();
      return;
    }

    // Check self collision
    for (let i = 0; i < this.snake.length; i++) {
      if (this.snake[i].x === newX && this.snake[i].y === newY) {
        this.gameOver();
        return;
      }
    }

    // Create new head
    const newHead = this.add.rectangle(
      newX,
      newY,
      this.gridSize - 2,
      this.gridSize - 2,
      0x9333ea
    );

    // Update colors
    this.snake[0].setFillStyle(0xc084fc);

    // Add new head
    this.snake.unshift(newHead);

    // Check food collision
    if (newX === this.food.x && newY === this.food.y) {
      this.score += 10;
      this.scoreText.setText('Score: ' + this.score);
      this.repositionFood();
    } else {
      // Remove tail
      const tail = this.snake.pop();
      tail.destroy();
    }
  }

  repositionFood() {
    const gameWidth = this.cameras.main.width;
    const gameHeight = this.cameras.main.height;

    let validPosition = false;
    let foodX, foodY;

    while (!validPosition) {
      foodX = Phaser.Math.Between(0, (gameWidth / this.gridSize) - 1) * this.gridSize;
      foodY = Phaser.Math.Between(0, (gameHeight / this.gridSize) - 1) * this.gridSize;

      validPosition = true;
      for (let segment of this.snake) {
        if (segment.x === foodX && segment.y === foodY) {
          validPosition = false;
          break;
        }
      }
    }

    this.food.setPosition(foodX, foodY);
  }

  gameOver() {
    const gameWidth = this.cameras.main.width;
    const gameHeight = this.cameras.main.height;

    // Game over text
    const gameOverText = this.add.text(
      gameWidth / 2,
      gameHeight / 2 - 40,
      'Game Over!',
      {
        fontSize: '48px',
        fill: '#fff',
        fontFamily: 'Arial'
      }
    );
    gameOverText.setOrigin(0.5);

    const finalScoreText = this.add.text(
      gameWidth / 2,
      gameHeight / 2 + 20,
      'Final Score: ' + this.score,
      {
        fontSize: '24px',
        fill: '#fff',
        fontFamily: 'Arial'
      }
    );
    finalScoreText.setOrigin(0.5);

    const restartText = this.add.text(
      gameWidth / 2,
      gameHeight / 2 + 60,
      'Press SPACE to restart',
      {
        fontSize: '20px',
        fill: '#9333ea',
        fontFamily: 'Arial'
      }
    );
    restartText.setOrigin(0.5);

    // Restart on space
    this.input.keyboard.once('keydown-SPACE', () => {
      this.scene.restart();
      this.score = 0;
      this.direction = 'RIGHT';
      this.newDirection = 'RIGHT';
    });
  }
}

export default function SnakeGame() {
  const gameRef = useRef(null);
  const phaserGameRef = useRef(null);

  useEffect(() => {
    if (gameRef.current && !phaserGameRef.current) {
      const config = {
        type: Phaser.AUTO,
        width: 600,
        height: 600,
        parent: gameRef.current,
        backgroundColor: '#1a1a1a',
        scene: [SnakeScene],
        physics: {
          default: 'arcade',
          arcade: {
            debug: false
          }
        }
      };

      phaserGameRef.current = new Phaser.Game(config);
    }

    return () => {
      if (phaserGameRef.current) {
        phaserGameRef.current.destroy(true);
        phaserGameRef.current = null;
      }
    };
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8">
      <div className="flex flex-col items-center">
        <div ref={gameRef} className="rounded-lg overflow-hidden shadow-2xl" />
        <div className="mt-6 text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-2">
            Use Arrow Keys to control the snake
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Press Space to restart after game over
          </p>
        </div>
      </div>
    </div>
  );
}
