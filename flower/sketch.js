let petalLength = 0;  // Ukuran awal kelopak
let maxLength = 100;  // Ukuran maksimal kelopak
let petalWidth = 50;
let petalCount = 12;  // Jumlah kelopak bunga

function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES);
  noFill();
}

function draw() {
  background(255);
  translate(width / 2, height / 2);  // Geser origin ke tengah canvas

  stroke(0);
  fill(255, 200, 200);

  // Animasi bunga berkembang
  petalLength = map(sin(frameCount * 0.08), -1, 1, 0, maxLength);

  // Gambar kelopak bunga
  for (let i = 0; i < petalCount; i++) {
    rotate(360 / petalCount);
    ellipse(0, -petalLength / 2, petalWidth, petalLength);
  }

  // Gambar tengah bunga
  fill(255, 255, 0);
  ellipse(0, 0, 50, 50);
}
