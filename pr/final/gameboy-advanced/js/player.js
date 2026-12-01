/**
 * Gameboy Advanced > Player
 * by Felipe Amorim Castelo Branco
 * 
 * Stores all functions and variables related to the player
 */

/** Stores the player's last positions*/
let playerHistory = [];


/** Returns the player's current position*/
function calculatePlayerPos() {

    /** ad/ws: A number from 0 to 25,
     * representing the coordinates of the player on a 25x25 grid */
    let playX = pxl.cornerX + pxl.x * constrain(ad, 0, pxl.max);

    /** ad/ws: A number from 0 to 25,
     * representing the coordinates of the player on a 25x25 grid */
    let plaY = pxl.cornerY + pxl.y * constrain(ws, 0, pxl.max);
    return { x: playX, y: plaY };
}

/** 
 * Draws the movable square controlled by the player. 
 * moveX = Is the horizontal position
 * moveY = Is the vertical position
 */
function drawPlayer() {
    /** Player's current position */
    let pos = calculatePlayerPos();

    // Movable square (Player)  
    fill(typo.ink)
    square(cnv.w * (pos.x), cnv.h * (pos.y), cnv.w * pxl.y, offQuart)
}

/** The function containing Game Controls. */
function keyPressed() {

    // Gameboy Button Color Change
    prs = 0;
    // Total Amount of Moves
    keyCount += 1;

    /** Game Controls
    * ws = changes the vertical position
    * ad = changes the horizontal position
    **/
    switch (key) {
        case 'w':
            ws -= 1;
            prs = 3;
            break;
        case 's':
            ws += 1;
            prs = 4;
            break;
        case 'a':
            ad -= 1;
            prs = 1;
            break;
        case 'd':
            ad += 1;
            prs = 2;
            break;
        case 'r':
            ad = interact.startingX;
            ws = interact.startingY;
            prs = 5;
            loop()
            keyCount = 0;
            break;
        case UP_ARROW:
            ws -= 1;
            prs = 3;
            break;
        case DOWN_ARROW:
            ws += 1;
            prs = 4;
            break;
        case LEFT_ARROW:
            ad -= 1;
            prs = 1;
            break;
        case RIGHT_ARROW:
            ad += 1;
            prs = 2;
            break;
        default:
            prs = 0;
            break;
    }
    let PlayerRecall = {
        x: ad,
        y: ws,
    }
    // Adds the Current Position to the Array and removes the last one
    playerHistory.push(PlayerRecall);
    if (playerHistory.length > 5) {
        playerHistory.shift();
    }
    let current = { x: ad, y: ws }
    /** If there IS an obstruction, return the
     *  player to the last position. */
    if (pxlTracker.find(e => e.x === current.x && e.y === current.y)) {
        // Usually the same result as above, but find returns the element itself
        ad = playerHistory[3].x;
        ws = playerHistory[3].y;
        playerHistory.pop();
    }
}

/** Defines the Area the Player can Move */
function limitScreen() {
    //loss()  SWITCH TO CONSTANT
    if (ad === interact.win.x && ws === interact.win.y) {
        drawWin()
        noLoop()
    }
    //Win()
    else if (ad === interact.loss.x && ws === interact.loss.y) {
        drawLoss()
        noLoop()
    }

    // Limits the player (AD and WS number) to the Gameboy borders
    if (ad < 0) {
        ad = 0;
    } else if (ad > pxl.max) {
        ad = pxl.max;
    } else if (ws < 0) {
        ws = 0;
    } else if (ws > pxl.max) {
        ws = pxl.max;
    }

    // limits the points to be within the Gameboy border
    if (pointX < pxl.x) {
        pointX = pxl.x;
    } else if (pointX > borderX) {
        pointX = borderX;
    } else if (pointY < pxl.y) {
        pointY = pxl.y;
    } else if (pointY > borderY) {
        pointY = borderY;
    }
}