// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    scrollFactor: 0,
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  clouds: {
    scrollFactor: 0.35,
    loopWidth: 1800,
    instances: [
      { x: 1180, y: 140, width: 260, height: 140 },
     
    ],
  },
  building: {
    scrollFactor: 1,
    loopWidth: 1600,
    instances: [
      { x: 400, y: 390, width: 200, height: 350, speedX: -1 },
      { x: 800, y: 390, width: 200, height: 350, speedX: -1 },
      { x: 1200, y: 390, width: 200, height: 350, speedX: -1 },
      { x: 1600, y: 390, width: 200, height: 350, speedX: -1 }
    ],
  },
  lamp: {
    scrollFactor: 1,
    loopWidth: 1400,
    instances: [
      { x: 700, y: 360, width: 90, height: 190, speedX: -3 },
     
      { x: 1200, y: 360, width: 90, height: 190, speedX: -3 },

      { x: 1700, y: 360, width: 90, height: 190, speedX: -3 }
    ],
  },
   underground2: {
    scrollFactor: 1.2,
    loopWidth: 1000000000,
    instances: [
      { x: 2400, y: 590, width: 300, height: 220 },
    ],
  },
  underground: {
    scrollFactor: 1.2,
    loopWidth: 1000000000,
    instances: [
      { x: 800, y: 590, width: 300, height: 200 },
      
     
    ],
  },
};
