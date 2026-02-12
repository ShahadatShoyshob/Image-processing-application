function setupOptionsDiv() {
  //creative a divs and placing it on right top
  //other ui code for this ui is in css
  let options = createDiv();
  options.id("options");

  options.size(150, 140);
  options.position(375, 25);
}

function unselectGrid() {
  //unselect a gird and empty options div
  //remove labels
  selectedGrid = undefined;
  select("#options").html("");
  for (let b of selectAll("label")) {
    b.remove();
  }
}
function selectGrid(grid) {
  //select grid
  //txt : this grids text
  //txt2 : if theres a slider, txt2 shows its value which is a label
  selectedGrid = grid;

  let txt = createElement("h4");
  let txt2 = createElement("label");
  txt2.html(grid.threshold);

  txt.html(gridNames[grid.index] + " is selected.");
  txt.parent("options");

  if (grid.index in gridKeys) {
    if (gridKeys[grid.index] in { l: 0, j: 0, k: 0, c: 0, v: 0 }) {
      // //add a threshold slider
      let s = createSlider(0, 255, grid.threshold, 1).parent("options");
      s.id("slider");
      txt2.attribute("for", "slider");

      s.changed(() => {
        grid.threshold = s.value();
        txt2.html(s.value());
        processImage(grid);
      });
      txt2.parent("options");
    }
  }

  if (grid.index == 12) {
    //add buttons
    let div = createElement("div").id("button-container");
    let btns = [];
    for (let i = 0; i < 5; i++) {
      btns[i] = createButton(str(i + 1));
      btns[i].class("button");
      btns[i].parent("button-container");
      btns[i].style("background", random(cols));

      btns[i].mouseClicked(() => {
        task13type = i + 1;
        processImage(grid);
      });
    }
    div.parent("options");
  }
  //
  processImage(grid);
}
