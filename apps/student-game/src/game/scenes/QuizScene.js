import Phaser from "phaser";

const PLAYER_START = { x: 480, y: 180 };
const ANSWER_LAYOUT = [
  { x: 140, y: 520 },
  { x: 340, y: 360 },
  { x: 620, y: 430 },
  { x: 810, y: 250 }
];

export class QuizScene extends Phaser.Scene {
  constructor() {
    super("QuizScene");
  }

  init(data) {
    this.questions = data.questions || [];
    this.onComplete = data.onComplete;
    this.onExit = data.onExit;
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.correctAnswers = 0;
    this.answerLocked = false;
    this.answerTexts = [];
    this.answerPlatforms = [];
  }

  create() {
    this.createPalette();
    this.createWorld();
    this.createHud();
    this.createInput();
    this.loadQuestion(0);
  }

  createPalette() {
    this.colors = {
      sky: 0x18342f,
      mist: 0x285047,
      ground: 0x8a6a43,
      platform: 0xb6d97d,
      player: 0xffd166,
      answer: 0x213d39,
      answerBorder: 0x9ed8aa,
      correct: 0x76e09d,
      wrong: 0xff7676,
      text: "#f4f3ea",
      mutedText: "#c7d6cf"
    };
  }

  createWorld() {
    this.add.rectangle(480, 320, 960, 640, this.colors.sky);
    this.add.ellipse(220, 120, 340, 120, this.colors.mist, 0.35);
    this.add.ellipse(760, 150, 300, 110, this.colors.mist, 0.28);

    this.platforms = this.physics.add.staticGroup();
    this.createPlatform(480, 620, 980, 40, this.colors.ground);
    this.createPlatform(140, 560, 160, 24, this.colors.platform);
    this.createPlatform(340, 400, 180, 24, this.colors.platform);
    this.createPlatform(620, 470, 200, 24, this.colors.platform);
    this.createPlatform(810, 290, 180, 24, this.colors.platform);

    this.player = this.add.rectangle(PLAYER_START.x, PLAYER_START.y, 34, 46, this.colors.player);
    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(true);
    this.player.body.setBounce(0.05);

    this.physics.add.collider(this.player, this.platforms);

    this.answers = this.physics.add.staticGroup();
    ANSWER_LAYOUT.forEach((slot, index) => {
      const answerBox = this.add.rectangle(slot.x, slot.y - 55, 168, 76, this.colors.answer)
        .setStrokeStyle(3, this.colors.answerBorder);
      this.physics.add.existing(answerBox, true);
      answerBox.answerIndex = index + 1;
      this.answers.add(answerBox);
      this.answerPlatforms.push(answerBox);

      const label = this.add.text(slot.x, slot.y - 55, "", {
        fontFamily: "Trebuchet MS",
        fontSize: "18px",
        color: this.colors.text,
        align: "center",
        wordWrap: { width: 144 }
      });
      label.setOrigin(0.5);
      this.answerTexts.push(label);
    });

    this.physics.add.overlap(this.player, this.answers, this.handleAnswerHit, null, this);
  }

  createPlatform(x, y, width, height, color) {
    const platform = this.add.rectangle(x, y, width, height, color);
    this.physics.add.existing(platform, true);
    this.platforms.add(platform);
  }

  createHud() {
    this.questionPanel = this.add.rectangle(480, 72, 860, 110, 0x0f1b18, 0.92)
      .setStrokeStyle(2, this.colors.answerBorder);
    this.questionText = this.add.text(480, 60, "", {
      fontFamily: "Trebuchet MS",
      fontSize: "28px",
      color: this.colors.text,
      align: "center",
      wordWrap: { width: 760 }
    });
    this.questionText.setOrigin(0.5, 0);

    this.statusText = this.add.text(36, 24, "", {
      fontFamily: "Trebuchet MS",
      fontSize: "20px",
      color: this.colors.text
    });

    this.helpText = this.add.text(924, 24, "A/D move  W jump  ESC leave", {
      fontFamily: "Trebuchet MS",
      fontSize: "16px",
      color: this.colors.mutedText
    });
    this.helpText.setOrigin(1, 0);

    this.feedbackText = this.add.text(480, 150, "", {
      fontFamily: "Trebuchet MS",
      fontSize: "24px",
      color: this.colors.text
    });
    this.feedbackText.setOrigin(0.5);
  }

  createInput() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    this.wKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
    this.escapeKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
  }

  loadQuestion(index) {
    const question = this.questions[index];
    if (!question) {
      this.finishQuiz();
      return;
    }

    this.currentQuestionIndex = index;
    this.answerLocked = false;
    this.feedbackText.setText("");
    this.questionText.setText(question.question);

    for (let i = 0; i < 4; i += 1) {
      const answerIndex = i + 1;
      const answerKey = `answer${answerIndex}`;
      this.answerTexts[i].setText(question[answerKey] || "");
      this.answerPlatforms[i].setFillStyle(this.colors.answer);
      this.answerPlatforms[i].setStrokeStyle(3, this.colors.answerBorder);
    }

    this.player.setPosition(PLAYER_START.x, PLAYER_START.y);
    this.player.body.setVelocity(0, 0);
    this.updateStatus();
  }

  updateStatus() {
    this.statusText.setText(
      `Question ${this.currentQuestionIndex + 1}/${this.questions.length}   Score ${this.score}   Correct ${this.correctAnswers}`
    );
  }

  handleAnswerHit(_player, answerBox) {
    if (this.answerLocked) {
      return;
    }

    const question = this.questions[this.currentQuestionIndex];
    if (!question) {
      return;
    }

    this.answerLocked = true;
    const isCorrect = answerBox.answerIndex === question.correct;

    answerBox.setFillStyle(isCorrect ? this.colors.correct : this.colors.wrong);

    if (isCorrect) {
      this.score += 100;
      this.correctAnswers += 1;
      this.feedbackText.setText("Correct. Next question...");
    } else {
      this.feedbackText.setText("Wrong answer. Reset and continue...");
    }

    this.updateStatus();

    this.time.delayedCall(800, () => {
      this.loadQuestion(this.currentQuestionIndex + 1);
    });
  }

  finishQuiz() {
    this.physics.pause();
    this.time.delayedCall(250, () => {
      this.onComplete({
        score: this.score,
        correctAnswers: this.correctAnswers
      });
    });
  }

  update() {
    if (Phaser.Input.Keyboard.JustDown(this.escapeKey)) {
      this.onExit();
      return;
    }

    const moveLeft = this.cursors.left.isDown || this.aKey.isDown;
    const moveRight = this.cursors.right.isDown || this.dKey.isDown;
    const wantsJump =
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.cursors.space) ||
      Phaser.Input.Keyboard.JustDown(this.wKey);

    if (moveLeft) {
      this.player.body.setVelocityX(-220);
    } else if (moveRight) {
      this.player.body.setVelocityX(220);
    } else {
      this.player.body.setVelocityX(0);
    }

    if (wantsJump && this.player.body.blocked.down) {
      this.player.body.setVelocityY(-660);
    }
  }
}
