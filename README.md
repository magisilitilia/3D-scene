# Snowy Forest

A walkable 3D winter scene built in p5.js with A-Frame. Wander through a forest of 80+ randomly placed pine trees while a thousand snowflakes drift down around you, and look up for a hidden message.

![A snowy forest of pine trees under a pale sky with snowflakes falling](screenshots/preview.jpg)

**▶ [Explore it in your browser](https://magisilitilia.github.io/3D-scene/)** · **[View the sketch in the p5.js editor](https://editor.p5js.org/alissa.barendse/sketches/secimgbQ9)**

*Project 3D · Programming for Digital Media · UCF Digital Media MA · Fall 2026*

---

## How to explore

| Input | What it does |
|---|---|
| `W` `A` `S` `D` or arrow keys | Walk around |
| Click and drag | Look around |
| **VR** button | Enter VR mode on a headset or phone |

## How it works

- **The ground** is a 100 × 100 white plane.
- **Each tree** is built by a custom `addTree()` function from three stacked cones and a cylinder trunk. A handful are placed by hand near the start, and a `for` loop scatters 80 more at random positions, so the forest is different every time you load it.
- **The snow** is 1,000 tiny spheres created by `addSnow()` and stored in an array. Every frame, `draw()` nudges each flake down, and any flake that reaches the ground is sent back to the sky at a new random spot, so the snowfall never ends.
- **The message** is an A-Frame text primitive floating above the forest.

## Files

```
index.html          loads p5.js, A-Frame, and AFrameP5, and holds the VR scene
sketch.js           builds the forest and animates the snow
aframe.min.js       local copy of A-Frame
aframep5-v2.1.js    local copy of AFrameP5
p5.js               local copy of p5.js
```

## Run it yourself

The easiest way is the [live version](https://magisilitilia.github.io/3D-scene/) or the p5.js editor link above.

To run it locally, serve the folder from a local web server. In VS Code, install the **Live Server** extension, open this folder, right-click `index.html`, and choose **Open with Live Server**.

## Credits

- Built with [p5.js](https://p5js.org/), [A-Frame](https://aframe.io/), and [AFrameP5](https://craignyu.github.io/aframep5/)
