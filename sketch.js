// variable to hold a reference to our A-Frame world
let world;
let snow = [];

function setup() {
  // no canvas needed
  noCanvas();
  world = new World("VRScene");
  world.setBackground(200, 255, 255);

  // text primitive
  // you can select a font from one on this list:  https://aframe.io/docs/1.2.0/components/text.html#stock-fonts
  // note that you can increase the text size using the 'scale' property, which is discussed in a later example
  
  var text = new Text({
    text: "Made  u  look...",
    red: 150,
    green: 255,
    blue: 255,
    side: "double",
    x: -1,
    y: 8,
    z: -15,
    scaleX: 500,
    scaleY: 500,
    scaleZ: 500
  });
  world.add(text);

  // create a plane to serve as our "ground"
  var g = new Plane({
    x: 0,
    y: 0,
    z: 0,
    width: 100,
    height: 100,
    red: 255,
    green: 255,
    blue: 255,
    rotationX: -90,
    metalness: 0.25,
  });

  //addSnowman(-2,-5);
  addTree(.5,-4);
  addTree(4,-4);
  addTree(7,-4);
  addTree(7,-4);
  addTree(-6,-8);
  addTree(-9,-11);
  addTree(-12,-14);

  //random treeees

  for (let i = 0; i < 80; i++) {
  let x = random(-50, 50);
  let z = random(-50, 50);
  addTree(x, z);
  }

  //random snow

  for (let i = 0; i < 1000; i++) {
  let x = random(-50, 50);
  let y = random(0, 20);
  let z = random(-50, 50);
  addSnow(x,y,z);
  }

  // add the plane to our world
  world.add(g);
}

function addTree(x,z) {
    // cone primitive
  var cbottom = new Cone({
    x: x,
    y: 2,
    z: z,
    height: 2,
    radiusBottom: 2,
    radiusTop: 0,
    red: 5,
    green: 71,
    blue: 32,
  });
  world.add(cbottom);

  // cone primitive
  var cmiddle = new Cone({
    x: x,
    y: 3,
    z: z,
    height: 1.75,
    radiusBottom: 1.5,
    radiusTop: 0,
    red: 5,
    green: 71,
    blue: 32,
  });
  world.add(cmiddle);

  // cone primitive
  var ctop = new Cone({
    x: x,
    y: 4,
    z: z,
    height: 1.5,
    radiusBottom: 1,
    radiusTop: 0,
    red: 5,
    green: 71,
    blue: 32,
  });
  world.add(ctop);

  // cylinder primitive
  var cl = new Cylinder({
    x: x,
    y: .8,
    z: z,
    height: 1.75,
    radius: 0.5,
    red: 82,
    green: 44,
    blue: 21,
  });
  world.add(cl);
}

function addSnowman(x,z){
    // sphere primitive
  var sbase = new Sphere({
    x: x,
    y: 1.25,
    z: z,
    radius: 1.5,
    red: 255,
    green: 255,
    blue: 255,
  });
  world.add(sbase);

  // sphere primitive
  var smiddle = new Sphere({
    x: x,
    y: 2.75,
    z: z,
    radius: 1,
    red: 255,
    green: 255,
    blue: 255,
  });
  world.add(smiddle);

  // sphere primitive
  var shead = new Sphere({
    x: x,
    y: 3.75,
    z: z,
    radius: 0.75,
    red: 255,
    green: 255,
    blue: 255,
  });
  world.add(shead);
}

function addSnow(x,y,z){
  var flake = new Sphere ({
    x:x,
    y:y,
    z:z,
    radius: 0.05,
    red:255,
    green:255,
    blue:255
  })
  world.add(flake);
  snow.push(flake);
}

function draw() {
  for (let flake of snow) {
    flake.nudge(0, -0.02, 0);

    if (flake.getY() < 0) {
      flake.setPosition(random(-50, 50), 20, random(-50, 50));
    }
  }
}
