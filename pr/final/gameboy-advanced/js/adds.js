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

function createWalls() {

    let test = random(0, 11)

    addWall(4, 1, 1);
    addWall(7, 1, 9);
    addWall(10, 1, 9);
    addWall(13, 1, 9);
    addWall(16, 1, 9);
    addWall(19, 1, 9);
    addWall(22, 1, 9);

    addWall(4, 4, 9);
    addWall(7, 4, 9);
    addWall(10, 4, 9);
    addWall(13, 4, 9);
    addWall(16, 4, 9);
    addWall(19, 4, 9);
    addWall(22, 4, 9);

    addWall(4, 7, 9);
    addWall(7, 7, 9);
    addWall(10, 7, 9);
    addWall(13, 7, 9);
    addWall(16, 7, 9);
    addWall(19, 7, 9);
    addWall(22, 7, 9);

    addWall(4, 10, 9);
    addWall(7, 10, 9);
    addWall(10, 10, 9);
    addWall(13, 10, 9);
    addWall(16, 10, 9);
    addWall(19, 10, 9);
    addWall(22, 10, 9);

    addWall(4, 13, 9);
    addWall(7, 13, 9);
    addWall(10, 13, 9);
    addWall(13, 13, 9);
    addWall(16, 13, 9);
    addWall(19, 13, 9);
    addWall(22, 13, 9);

    addWall(4, 16, 9);
    addWall(7, 16, 9);
    addWall(10, 16, 9);
    addWall(13, 16, 9);
    addWall(16, 16, 9);
    addWall(19, 16, 9);
    addWall(22, 16, 9);

    addWall(4, 19, 9);
    addWall(7, 19, 9);
    addWall(10, 19, 9);
    addWall(13, 19, 9);
    addWall(16, 19, 9);
    addWall(19, 19, 9);
    addWall(22, 19, 9);

    addWall(4, 21, 9);
    addWall(7, 21, 9);
    addWall(10, 21, 9);
    addWall(13, 21, 9);
    addWall(16, 21, 9);
    addWall(19, 21, 9);
    addWall(22, 21, 9);

    addWall(1, 4, 9);
    addWall(1, 7, 9);
    addWall(1, 10, 9);
    addWall(1, 13, 9);
    addWall(1, 16, 9);
    addWall(1, 19, 9);
    addWall(1, 21, 9);




}


/** Draws a wall */
function addWall(x, y, type) {
    /** Creates prepared walls */
    switch (type) {
        case wall.POINT:

            addPoint(x + 1, y + 1);
            break;

        case wall.STRAIGHT_H:

            addPoint(x, y);
            addPoint(x + 1, y);
            addPoint(x + 2, y);

            addPoint(x, y + 2);
            addPoint(x + 1, y + 2);
            addPoint(x + 2, y + 2);
            break;

        case wall.STRAIGHT_V:

            addPoint(x, y);
            addPoint(x, y + 1);
            addPoint(x, y + 2);

            addPoint(x + 2, y);
            addPoint(x + 2, y + 1);
            addPoint(x + 2, y + 2);
            break;

        case wall.L_CORNER_Q1:

            addPoint(x, y + 2);

            addPoint(x + 2, y + 1);
            addPoint(x + 2, y + 2);
            addPoint(x, y);
            addPoint(x + 1, y);
            addPoint(x + 2, y);
            break;

        case wall.L_CORNER_Q2:

            addPoint(x + 2, y + 2);

            addPoint(x, y);
            addPoint(x, y + 1);
            addPoint(x, y + 2);
            addPoint(x + 1, y);
            addPoint(x + 2, y);
            break;

        case wall.L_CORNER_Q3:

            addPoint(x + 2, y);

            addPoint(x, y);
            addPoint(x, y + 1);
            addPoint(x, y + 2);
            addPoint(x + 1, y + 2);
            addPoint(x + 2, y + 2);
            break;

        case wall.L_CORNER_Q4:

            addPoint(x, y);

            addPoint(x + 2, y);
            addPoint(x + 2, y + 1);
            addPoint(x, y + 2);
            addPoint(x + 1, y + 2);
            addPoint(x + 2, y + 2);
            break;

        case wall.T_UP:

            addPoint(x, y + 2);
            addPoint(x + 1, y + 2);
            addPoint(x + 2, y + 2);

            addPoint(x, y);
            addPoint(x + 2, y);
            break;

        case wall.T_DOWN:

            addPoint(x, y);
            addPoint(x + 1, y);
            addPoint(x + 2, y);

            addPoint(x, y + 2);
            addPoint(x + 2, y + 2);
            break;

        case wall.T_LEFT:

            addPoint(x + 2, y);
            addPoint(x + 2, y + 1);
            addPoint(x + 2, y + 2);

            addPoint(x, y);
            addPoint(x, y + 2);
            break;

        case wall.T_RIGHT:

            addPoint(x, y);
            addPoint(x, y + 1);
            addPoint(x, y + 2);

            addPoint(x + 2, y);
            addPoint(x + 2, y + 2);
            break;

        case wall.INTER:

            addPoint(x, y);
            addPoint(x + 2, y + 2);
            addPoint(x, y + 2);
            addPoint(x + 2, y);
            break;

        default:

            break;
    }
}
