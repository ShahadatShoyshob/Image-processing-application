let cols = ["#5381CE", "#998CEB", "#E9D787", "#FF9B9F", "#9EF6FF", "#B9E8AD"];
let shapes = [];//array to hold background ui shapes

let grid = [];//array to hold images
let emojiOnFace = false;

function setup() {
  createCanvas(565, 880).parent("mycanvas");
  noStroke();
  
  //random ui shapes
  for (let i = 0; i < random([3, 4]); i++) {
    shapes.push({
      type: random(["cir", "rec", "tri"]),
      col: random(cols),
      r: random(70, 140),
      x: random(width),
      y: random(height),
    });
  }

  setupGridLayout();//adds grid tabs in grid array
  setupOptionsDiv();//setups options div and buttons in it
  setupImageProcessing();//setup for image processing: loading ml5 and its options
}

function draw() {
  //background
  background("#C8F6FF");
  //draw random ui shape in the back with texts
  for (let shape of shapes) {
    switch (shape.type) {
      case "cir":
        fill(shape.col);
        circle(shape.x, shape.y, shape.r);
        break;
      case "rec":
        fill(shape.col);
        rect(shape.x, shape.y, shape.r, shape.r, 12);
        break;
      case "tri":
        fill(shape.col);
        triangle(
          shape.x - shape.r / 2,
          shape.y + shape.r / 2,
          shape.x + shape.r / 2,
          shape.y + shape.r / 2,
          shape.x,
          shape.y - shape.r
        );
        break;
    }
  }
  fill(255, 200);
  rect(375, 25, 170, 160, 5);
  fill(100);
  textStyle(BOLD);
  text("options", 435, 40);
  textStyle(NORMAL);
  //
  //drawing grid tabs
  drawGridLayout();
  
  //cretive extension, drawing an emoji over face when grid 11 is selected 
  if (selectedGrid == grid[11] && task13type == 5) {
    if (facebox) {
      push();
      translate(grid[11].x, grid[11].y);
      

      textAlign(CENTER, CENTER);
      textSize(facebox[2]*1.25);
      text(facebox[4], facebox[0] + facebox[2] / 2, facebox[1] + facebox[3] / 2);
      pop();
    }
  }
}
