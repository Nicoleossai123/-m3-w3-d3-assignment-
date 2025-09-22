// pacmen.js

// holds all PacMen objects
const pacMen = [];

// random helper
function setToRandom(scale) {
  return { x: Math.random() * scale, y: Math.random() * scale };
}

// builds ONE PacMan (position + velocity + <img>) and returns it
function makePac() {
  const velocity = setToRandom(10);   // speed
  const position = setToRandom(200);  // start position

  const game = document.getElementById('game');
  const newimg = document.createElement('img');

  newimg.style.position = 'absolute';
  // 👇 If your images are in the SAME folder as index.html, use just 'PacMan1.png'
  // If they are in ./images/, use 'images/PacMan1.png'
  newimg.src = 'PacMan1.png';
  newimg.width = 100;

  // place it on the page
  newimg.style.left = position.x + 'px';
  newimg.style.top  = position.y + 'px';
  game.appendChild(newimg);

  // return the object used for movement
  return { position, velocity, newimg };
}

// called by the “Add PacMan” button
function makeOne() {
  pacMen.push(makePac());
}

// called by the “Start Game” button
function update() {
  pacMen.forEach(p => {
    checkCollisions(p);                   // bounce on edges
    p.position.x += p.velocity.x;         // move
    p.position.y += p.velocity.y;
    p.newimg.style.left = p.position.x + 'px';
    p.newimg.style.top  = p.position.y + 'px';
  });
  requestAnimationFrame(update);
}

// bounce off window edges
function checkCollisions(p) {
  const w = p.newimg.width;
  const h = p.newimg.height;

  if (p.position.x + w >= window.innerWidth || p.position.x <= 0) {
    p.velocity.x = -p.velocity.x;
  }
  if (p.position.y + h >= window.innerHeight || p.position.y <= 0) {
    p.velocity.y = -p.velocity.y;
  }
}

// expose to buttons in index.html
window.makeOne = makeOne;
window.update = update;