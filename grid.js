let gridNames = [
  "webcam image",
  "greyscale and\nbrightness + 20%",
  "",
  "red channel",
  "green channel",
  "blue channel",
  "threshold image red",
  "threshold image green",
  "threshold image blue",
  "webcam image repeat",
  "colorspace hsv",
  "colorspace cmy",
  "face detection\nreplaced face images",
  "threshold image\ncolorspace hsv",
  "threshold image\ncolorspace cmy",
];
let gridKeys = {
  0: "w",
  1: "y",
  3: "r",
  4: "g",
  5: "b",
  6: "j",
  7: "k",
  8: "l",
  9: "w",
  10: "d",
  11: "f",
  13: "c",
  14: "v",
};

let selectedGrid;

class GridTab {
  //grids are placed in this way
  // 00 11 22
  // 33 44 55
  // 66 77 88

  constructor(x, y, i = 0) {
    this.x = x;
    this.y = y;
    this.index = i;
    this.title = gridNames[i];
    this.col = random(cols);
    this.inputImage = undefined;
    this.image = undefined;
    this.threshold = 133;
  }
  show() {
    fill(255);
    if (
      mouseX > this.x - 5 &&
      mouseX < this.x + 170 &&
      mouseY > this.y - 5 &&
      mouseY < this.y + 160
    ) {
      stroke(200, 200, 250);
      strokeWeight(2);

      if (mouseIsPressed) {
        //written in otpions.js
        if(selectedGrid) unselectGrid();
        selectGrid(this);
        mouseIsPressed = false;
      }
    }
    if (selectedGrid == this) {
      stroke(200, 200, 250);
      strokeWeight(4);
    }
    rect(this.x - 5, this.y - 5, 170, 160, 5);
    noStroke();
    fill(this.col);
    rect(this.x, this.y, 160, 120);
    if (this.image) {
      image(this.image, this.x, this.y, 160, 120);
    }
    fill(20);
    text(this.title, this.x, this.y + 135);
    textAlign(RIGHT);
    textStyle(BOLD);
    if (this.index in gridKeys) {
      text(gridKeys[this.index],this.x +155,this.y+135);
    }
    textStyle(NORMAL);
    textAlign(LEFT);

    //listen to keypressed
    if (keyIsPressed) {
      if (this.index in gridKeys) {
        if (key.toLowerCase() == gridKeys[this.index]) {
          keyIsPressed = false;
          processImage(this);
        }
      }
    }
  }
}

function setupGridLayout() {
  let index = 0;
  let xoff = 25;
  let yoff = 30;
  let x = 0;
  let y = 0;
  for (let j = 0; j < 5; j++) {
    for (let i = 0; i < 3; i++) {
      if (i == 2 && j == 0) {
        //not adding the 3rd one from first row
      } else {
        x = i * 176 + xoff;
        y = j * 166 + yoff;

        grid.push(new GridTab(x, y, index));
      }
      index++;
    }
  }
}

function drawGridLayout() {
  for (let tab of grid) {
    tab.show();
  }
}
