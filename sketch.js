let centerButton;
let canDraw = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background('#FFC0CB'); // 粉紅色，僅初始化時繪製一次

  // 新增置中按鈕
  centerButton = createButton('點一下');
  centerButton.style('font-size', '24px');
  centerButton.style('padding', '16px 32px');
  centerButton.style('position', 'absolute');
  centerButton.style('left', '50%');
  centerButton.style('top', '50%');
  centerButton.style('transform', 'translate(-50%, -50%)');
  centerButton.mousePressed(() => {
    centerButton.hide();
    canDraw = true;
  });
}

function draw() {
  // 不再重繪背景，軌跡會保留
}

// 新增滑鼠滑動事件
function mouseDragged() {
  if (canDraw) {
    stroke(0); // 黑色
    strokeWeight(3);
    line(pmouseX, pmouseY, mouseX, mouseY);
  }
}
