let webcam;
let task13type;
let faceMesh;
let options = { maxFaces: 1, refineLandmarks: false, flipped: false };
let facebox;

function preload() {
  faceMesh = ml5.faceMesh(options);
}

function setupImageProcessing() {
  webcam = createCapture("VIDEO").size(160, 120).hide();
  task13type = 1;

  //I need to constant check for face in webcam using facemesh
  // faceMesh.detectStart(webcam, gotFaces);
}

function gotFaces(results) {
  //task 13
  if (results.length == 0) return;

  let box = [
    floor(results[0].box.xMin),
    floor(results[0].box.yMin),
    floor(results[0].box.width),
    floor(results[0].box.height),
  ];
  facebox = box;
  let inimage = grid[8].image;
  let outimage = grid[8].image.get();

  inimage.loadPixels();
  outimage.loadPixels();
  switch (task13type) {
    case 1:
      //greyscale
      for (let x = box[0]; x < box[0] + box[2]; x++) {
        for (let y = box[1]; y < box[1] + box[3]; y++) {
          let index = (y * 160 + x) * 4;
          let col = [
            inimage.pixels[index],
            inimage.pixels[index + 1],
            inimage.pixels[index + 2],
          ];
          let greyscale = (col[0] + col[1] + col[2]) / 3;
          outimage.pixels[index] = greyscale;
          outimage.pixels[index + 1] = greyscale;
          outimage.pixels[index + 2] = greyscale;
        }
      }
      break;
    case 2:
      //blured image
      for (let x = box[0]; x < box[0] + box[2]; x++) {
        for (let y = box[1]; y < box[1] + box[3]; y++) {
          let index = (y * 160 + x) * 4;
          let col = [0, 0, 0];
          for (let i = x - 5; i < x + 5; i++) {
            for (let j = y - 5; j < y + 5; j++) {
              index = (j * 160 + i) * 4;
              col[0] += inimage.pixels[index];
              col[1] += inimage.pixels[index + 1];
              col[2] += inimage.pixels[index + 2];
            }
          }
          // let greyscale = (col[0]+col[1]+col[2])/3;
          outimage.pixels[index] = col[0] / 100;
          outimage.pixels[index + 1] = col[1] / 100;
          outimage.pixels[index + 2] = col[2] / 100;
        }
      }
      break;
    case 3:
      //cmy
      for (let x = box[0]; x < box[0] + box[2]; x++) {
        for (let y = box[1]; y < box[1] + box[3]; y++) {
          let index = (y * 160 + x) * 4;
          let col = [
            inimage.pixels[index],
            inimage.pixels[index + 1],
            inimage.pixels[index + 2],
          ];
          outimage.pixels[index] = 255 - col[0];
          outimage.pixels[index + 1] = 255 - col[1];
          outimage.pixels[index + 2] = 255 - col[2];
        }
      }
      break;
    case 4:
      //greyscale
      for (let x = box[0]; x < box[0] + box[2]; x++) {
        for (let y = box[1]; y < box[1] + box[3]; y++) {
          let index = (y * 160 + x) * 4;
          let col = [
            inimage.pixels[index],
            inimage.pixels[index + 1],
            inimage.pixels[index + 2],
          ];
          let greyscale = (col[0] + col[1] + col[2]) / 3;
          outimage.pixels[index] = greyscale;
          outimage.pixels[index + 1] = greyscale;
          outimage.pixels[index + 2] = greyscale;
        }
      }

      //pixelate
      for (let x = box[0]; x < box[0] + box[2]; x += 5) {
        for (let y = box[1]; y < box[1] + box[3]; y += 5) {
          let blockCol = 0;
          for (let i = x; i < x + 5; i++) {
            for (let j = y; j < y + 5; j++) {
              blockCol += inimage.get(i, j)[0];
            }
          }
          blockCol /= 25;
          for (let i = x; i < x + 5; i++) {
            for (let j = y; j < y + 5; j++) {
              outimage.set(i, j, blockCol);
            }
          }
        }
      }
      break;
    case 5:
      //creative extension
      facebox[4] = random([
        "😀",
        "😃",
        "😄",
        "😁",
        "😆",
        "😅",
        "😂",
        "🤣",
        "😊",
        "😇",
        "🙂",
        "🙃",
        "😉",
        "😌",
        "😍",
        "🥰",
        "😘",
        "😗",
        "😙",
        "😚",
        "🤗",
        "🤩",
        "🥳",
        "😏",
        "😎",
        "🤓",
        "😺",
        "😸",
        "😻",
        "😼",
        "😽",
      ]);

      break;
  }
  outimage.updatePixels();
  grid[11].image = outimage;
}

function processImage(g) {
  if (g.index == 2) return;
  //so we need webcam image to be updated for every grid
  grid[0].image = webcam.get(); //save a snapshot of webcam image
  grid[8].image = webcam.get(); //save a snapshot of webcam image

  let inimage;
  if (g.index < 9) {
    inimage = grid[0].image;
  } else {
    // use web cam repeat
    inimage = grid[8].image;
  }
  if (g.index == 13) {
    processImage(grid[9]);
    inimage = grid[9].image;
  }
  if (g.index == 14) {
    processImage(grid[10]);
    inimage = grid[10].image;
  }

  let outimage = grid[0].image.get(); //copy of input image

  inimage.loadPixels();
  outimage.loadPixels();

  if (g.index == 12) {
    faceMesh.detect(inimage, gotFaces);
  } else {
    for (let x = 0; x < 160; x++) {
      for (let y = 0; y < 120; y++) {
        let index = (y * 160 + x) * 4;
        let col = [
          inimage.pixels[index],
          inimage.pixels[index + 1],
          inimage.pixels[index + 2],
        ]; //rgb

        switch (g.index) {
          case 1:
            //greyscale and 20% brightness
            //TASK 5
            let greyscale = ((col[0] + col[1] + col[2]) / 3) * 1.2;
            if (greyscale > 255) greyscale = 255;
            outimage.pixels[index] = greyscale;
            outimage.pixels[index + 1] = greyscale;
            outimage.pixels[index + 2] = greyscale;
            break;
          case 3:
            //red channel
            outimage.pixels[index] = col[0]; //red
            outimage.pixels[index + 1] = 0;
            outimage.pixels[index + 2] = 0;
            break;
          case 4:
            //green channel
            outimage.pixels[index] = 0;
            outimage.pixels[index + 1] = col[2]; //green
            outimage.pixels[index + 2] = 0;
            break;
          case 5:
            //green channel
            outimage.pixels[index] = 0;
            outimage.pixels[index + 1] = 0;
            outimage.pixels[index + 2] = col[2]; //blue
            break;
          case 6:
            //red channel threshold
            if (col[0] < g.threshold) {
              outimage.pixels[index] = 0;
              outimage.pixels[index + 1] = 0;
              outimage.pixels[index + 2] = 0;
            } else {
              outimage.pixels[index] = 255;
              outimage.pixels[index + 1] = 255;
              outimage.pixels[index + 2] = 255;
            }
            break;
          case 7:
            //green channel threshold
            if (col[1] < g.threshold) {
              outimage.pixels[index] = 0;
              outimage.pixels[index + 1] = 0;
              outimage.pixels[index + 2] = 0;
            } else {
              outimage.pixels[index] = 255;
              outimage.pixels[index + 1] = 255;
              outimage.pixels[index + 2] = 255;
            }
            break;
          case 8:
            //blue channel threshold
            if (col[2] < g.threshold) {
              outimage.pixels[index] = 0;
              outimage.pixels[index + 1] = 0;
              outimage.pixels[index + 2] = 0;
            } else {
              outimage.pixels[index] = 255;
              outimage.pixels[index + 1] = 255;
              outimage.pixels[index + 2] = 255;
            }
            break;
          case 10:
            //hsv
            col[0] /= 255;
            col[1] /= 255;
            col[2] /= 255;
            let Max = max(col[0], col[1], col[2]);
            let Min = min(col[0], col[1], col[2]);
            let d = Max - Min;

            let hue = 0;
            let saturarion = Max === 0 ? 0 : d / Max;
            let vue = Max;

            if (d !== 0) {
              let rp = (Max - col[0]) / d;
              let gp = (Max - col[1]) / d;
              let bp = (Max - col[2]) / d;

              if (col[0] === Max && col[1] === Min) {
                hue = 5 + bp;
              } else if (col[0] === Max && col[1] !== Min) {
                hue = 1 - gp;
              } else if (col[1] === Max && col[2] === Min) {
                hue = rp + 1;
              } else if (col[1] === Max && col[2] !== Min) {
                hue = 3 - bp;
              } else if (col[0] === Max) {
                hue = 3 + gp;
              } else {
                hue = 5 - rp;
              }
              hue *= 60;
            }

            saturarion *= 255;
            vue *= 255;
            hue = map(hue, 0, 60, 0, 255);
            outimage.pixels[index] = hue;
            outimage.pixels[index + 1] = saturation;
            outimage.pixels[index + 2] = vue;
            break;
          case 11:
            outimage.pixels[index] = 255 - col[0];
            outimage.pixels[index + 1] = 255 - col[1];
            outimage.pixels[index + 2] = 255 - col[2];
            break;
          case 13:
            let average = (col[0] + col[1] + col[2]) / 3;
            if (average < g.threshold) {
              outimage.pixels[index] = 0;
              outimage.pixels[index + 1] = 0;
              outimage.pixels[index + 2] = 0;
            } else {
              outimage.pixels[index] = 255;
              outimage.pixels[index + 1] = 255;
              outimage.pixels[index + 2] = 255;
            }
            break;
          case 14:
            let ave = (col[0] + col[1] + col[2]) / 3;
            if (ave < g.threshold) {
              outimage.pixels[index] = 0;
              outimage.pixels[index + 1] = 0;
              outimage.pixels[index + 2] = 0;
            } else {
              outimage.pixels[index] = 255;
              outimage.pixels[index + 1] = 255;
              outimage.pixels[index + 2] = 255;
            }
            break;
        }
      }
    }
  }

  outimage.updatePixels();

  g.image = outimage;
}
