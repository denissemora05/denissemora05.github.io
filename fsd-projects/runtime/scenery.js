// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "https://static.vecteezy.com/system/resources/previews/035/774/701/non_2x/yellow-fullmoon-with-craters-png.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "https://static.vecteezy.com/system/resources/previews/032/187/515/non_2x/gingerbread-house-holiday-food-hand-drawn-cartoon-style-illustration-ai-generated-free-png.png",
    loopWidth: 1400,
    instances: [
      { x: 400, width: 100, height: 300, speedX: -1 },
      { x: 800, width: 120, height: 250, speedX: -1 },
      { x: 1200, width: 150, height: 350, speedX: -1 },
      { x: 1500, width: 150, height: 350, speedX: -1 }
    ],
  },
  lamp: {
    imageUrl: "https://static.vecteezy.com/system/resources/previews/013/720/923/non_2x/christmas-candy-cane-free-png.png",
    loopWidth: 1400,
    instances: [
      { x: 700, width: 50, height: 150, speedX: -3 },
      { x: 1000, width: 50, height: 150, speedX: -3 },
      { x: 1300, width: 50, height: 150, speedX: -3 },
      { x: 1600, width: 50, height: 150, speedX: -3 },
      { x: 1900, width: 50, height: 150, speedX: -3 }
    ],
  },
};
