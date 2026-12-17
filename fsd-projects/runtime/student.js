function moveScenery() {
  // TODO 2: Move background scenery based on current level speed
  for (var sceneryTypeKey in scenery) {
    var sceneryType = scenery[sceneryTypeKey];
    if (!sceneryType.scrollFactor || !sceneryType.loopWidth) {
      continue;
    }

    for (var i = 0; i < sceneryType.instances.length; i++) {
      var instance = sceneryType.instances[i];
      instance.x +=
        (instance.speedX || 0) - currentLevel.speed * sceneryType.scrollFactor;
      instance.y += instance.speedY || 0;

      while (instance.x + instance.width < 0) {
        instance.x += sceneryType.loopWidth;
      }
    }
  }
}

function generateLevel() {
  // TODO 3: Generate the current level's game objects
  for (var i = 0; i < currentLevel.gameObjects.length; i++) {
    var currentObject = currentLevel.gameObjects[i];

    create(currentObject);

    //console.log(currentObject.type, currentObject.kind);
  }
}

function create(obj) {
  // TODO 4: Create a game object based on its type and kind
  if (obj.type === "obstacle") {
    makeObstacle(obj);
  } else if (obj.type === "enemy") {
    makeEnemy(obj);
  } else if (obj.type === "powerup") {
    makePowerup(obj);
  } else if (obj.type === "goal") {
    makeGoal(obj);
  } else if (obj.type === "platform") {
    makePlatform(obj);
  }
}

function filterObjects(type) {
  // TODO 5: Return only the game objects of the specified type
  var matches = [];

  for (var i = 0; i < gameObjects.length; i++) {
    if (gameObjects[i].type === type) {
      matches.push(gameObjects[i]);
    }
  }
  //console.log(matches);
  return matches;
}
function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds
  for (var i = 0; i < objectList.length; i++) {
    var obj = objectList[i];

    obj.x += obj.speedX - currentLevel.speed;

    var verticalVelocity =
      obj.velocityY === undefined ? obj.speedY : obj.velocityY;

    if (verticalVelocity) {
      obj.y += verticalVelocity;

      if (obj.maxY && obj.y >= obj.maxY) {
        obj.y = obj.maxY;
        if (obj.velocityY !== undefined) {
          obj.velocityY *= -1;
        } else {
          obj.speedY *= -1;
        }
      } else if (obj.minY && obj.y <= obj.minY) {
        obj.y = obj.minY;
        if (obj.velocityY !== undefined) {
          obj.velocityY *= -1;
        } else {
          obj.speedY *= -1;
        }
      }
    }
  }
}

function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
  for (let i = 0; i < gameObjects.length; i++) {
    const currentObject = gameObjects[i];

    for (let j = 0; j < projectiles.length; j++) {
      const currentProjectile = projectiles[j];

      if (
        !currentProjectile.toRemove &&
        isCollidingWithProjectile(currentObject, currentProjectile)
      ) {
        handleProjectileObjectCollision(j, i);
        break;
      }
    }
  }
}

function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
  for (var i = 0; i < gameObjects.length; i++) {
    var currentObject = gameObjects[i];

    if (currentObject.type !== "platform") {
      if (isGenericCollision(currentObject)) {
        handleHallebotGenericCollision(i);
      }
    }
  }
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or loop back to Level 1
  if (currentLevelIndex + 1 < LEVELS.length) {
    currentLevelIndex++;
  } else {
    currentLevelIndex = 0;
    endlessLoopCount++;
  }

  currentLevel = {
    ...LEVELS[currentLevelIndex],
    speed: LEVELS[currentLevelIndex].speed + endlessLoopCount,
  };
  gameObjects = [];
  generateLevel();
}