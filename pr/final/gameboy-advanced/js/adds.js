/**
 * Gameboy Advanced > Adds
 * by Felipe Amorim Castelo Branco
 * 
 * Stores all functions and variables related to the pixels 
 * and objects that appear on-screen
 */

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
    let wallYLeft = 26;
    /** Number of Vertical Right walls */
    let wallYRight = 26;

    // Draws each wall on the screen borders
    while (wallXTop <= 25) {
        wallXTop += 1
        addPoint(wallXTop, 0, 1);
    }
    while (wallXBottom <= 22) {
        wallXBottom += 1
        addPoint(wallXBottom, 25, 1);
    }
    while (wallYLeft >= 3) {
        wallYLeft -= 1
        addPoint(0, wallYLeft, 1);

    } while (wallYRight >= 2) {
        wallYRight -= 1
        addPoint(25, wallYRight, 1);
    }

    addWall(14, 2, 2);
    addWall(14, 1, 2);



}

/*function createWalls() {
    addWall(4, 1, 1);








}*/

function createWalls() {
    // Top Room Horizontal walls
    addWall(3, 3, 6);
    addWall(6, 5, 1);
    addWall(9, 5, 1);
    addWall(12, 5, 1);




    // Corridor down
    addWall(5, 6, 2);
    addWall(5, 10, 5);

    // Bottom left room
    addWall(1, 17, 1);
    addWall(4, 17, 1);
    addWall(6, 17, 3);
    addWall(8, 23, 2);

    // Square hole
    addWall(3, 20, 1);

    addWall(3, 20, 6);

    //Second top-down room
    addWall(9, 12, 1);
    addWall(12, 12, 1);
    addWall(14, 9, 2);
    addWall(14, 6, 2);

    // Middle wall
    addWall(14, 13, 2);
    addWall(14, 16, 2);
    addWall(14, 20, 2);
    addWall(14, 23, 2);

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
            /*
                        addPoint(x, y + 2);
                        addPoint(x + 1, y + 2);
                        addPoint(x + 2, y + 2);*/
            break;

        case wall.STRAIGHT_V:

            addPoint(x, y);
            addPoint(x, y + 1);
            addPoint(x, y + 2);
            /*
                        addPoint(x + 2, y);
                        addPoint(x + 2, y + 1);
                        addPoint(x + 2, y + 2);*/
            break;

        case wall.L_CORNER_Q1:

            //addPoint(x, y + 2);

            addPoint(x + 2, y + 1);
            addPoint(x + 2, y + 2);
            addPoint(x, y);
            addPoint(x + 1, y);
            addPoint(x + 2, y);
            break;

        case wall.L_CORNER_Q2:

            //addPoint(x + 2, y + 2);

            addPoint(x, y);
            addPoint(x, y + 1);
            addPoint(x, y + 2);
            addPoint(x + 1, y);
            addPoint(x + 2, y);
            break;

        case wall.L_CORNER_Q3:

            //addPoint(x + 2, y);

            addPoint(x, y);
            addPoint(x, y + 1);
            addPoint(x, y + 2);
            addPoint(x + 1, y + 2);
            addPoint(x + 2, y + 2);
            break;

        case wall.L_CORNER_Q4:

            // addPoint(x, y);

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
