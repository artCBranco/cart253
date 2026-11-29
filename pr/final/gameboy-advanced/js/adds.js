/** Array that tracks the position of all black pixels in the screen */
let pxlTracker = [];
let interactTracker = [];
// Pixel Tracker

/** Creates each individual Pixel coordinates */
function createCoordinates(x, y) {
    /** Creates each individual Pixel coordinates*/
    let newCoordinate = {
        x: x,
        y: y,
    };
    return newCoordinate;
}

/** Adds the Coordinates of each pixel to the Array*/
function addPoint(x, y) {
    /** Limits the horizontal parameter to be within the pixel limit */
    let piX = constrain(x, 0, pxl.max);
    /** Limits the vertical parameter to be within the pixel limit */
    let piY = constrain(y, 0, pxl.max);
    pxlTracker.push(createCoordinates(piX, piY))
}

/** Adds the Coordinates of each Interacteable pixel to an Array*/
function addInteract(x, y) {
    /** Limits the horizontal parameter to be within the pixel limit */
    let piX = constrain(x, 0, pxl.max);
    /** Limits the vertical parameter to be within the pixel limit */
    let piY = constrain(y, 0, pxl.max);
    interactTracker.push(createCoordinates(piX, piY))
}

//Obstacles
/** Draws any win/loss pixels */
function createInteract() {
    addInteract(interact.loss.x, interact.loss.y)
    addInteract(interact.win.x, interact.win.y)
}

/** Draws the black pixel border */
function createFrontier() {
    /** Number of Horizontal Top walls */
    let wallXTop = -1;
    /** Number of Horizontal Bottom walls */
    let wallXBottom = -1;
    /** Number of Vertical Left walls */
    let wallYLeft = -1;
    /** Number of Vertical Right walls */
    let wallYRight = -1;

    // Draws each wall on the screen borders
    while (wallXTop <= 25) {
        wallXTop += 1
        addPoint(wallXTop, 0, 1);
    }
    while (wallXBottom <= 22) {
        wallXBottom += 1
        addPoint(wallXBottom, 25, 1);
    }
    while (wallYLeft <= 25) {
        wallYLeft += 1
        addPoint(0, wallYLeft, 1);

    } while (wallYRight <= 25) {
        wallYRight += 1
        addPoint(25, wallYRight, 1);

    }
    addPoint(23, 24, 1);
}

/** Draws a wall */
function createWalls(x, y, type) {
    /** Creates prepared walls */
    switch (type) {
        case wall.STRAIGHT_H:
            addPoint(x, y, 1);
            addPoint(x + 1, y, 1);
            addPoint(x + 2, y, 1);
            break;
        case wall.STRAIGHT_V:
            addPoint(x, y, 1);
            addPoint(x, y + 1, 1);
            addPoint(x, y + 2, 1);
            break;
        case wall.L_CORNER_Q1:
            addPoint(x + 2, y + 1, 1);
            addPoint(x + 2, y + 2, 1);
            addPoint(x, y, 1);
            addPoint(x + 1, y, 1);
            addPoint(x + 2, y, 1);
            break;
        case wall.L_CORNER_Q2:
            addPoint(x, y, 1);
            addPoint(x, y + 1, 1);
            addPoint(x, y + 2, 1);
            addPoint(x + 1, y, 1);
            addPoint(x + 2, y, 1);
            break;
        case wall.L_CORNER_Q3:
            addPoint(x, y, 1);
            addPoint(x, y + 1, 1);
            addPoint(x, y + 2, 1);
            addPoint(x + 1, y + 2, 1);
            addPoint(x + 2, y + 2, 1);
            break;
        case wall.L_CORNER_Q4:
            addPoint(x + 2, y, 1);
            addPoint(x + 2, y + 1, 1);
            addPoint(x, y + 2, 1);
            addPoint(x + 1, y + 2, 1);
            addPoint(x + 2, y + 2, 1);
            break;
        default:
            addPoint(x, y, 1);
            break;
    }
}




