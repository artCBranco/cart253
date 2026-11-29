/**
 * Draws the background gameboy used in Gameboy Advanced
 * by Felipe Amorim Castelo Branco
 * 
 * All extensively documented
 */
// Text & Screen Visuals

/** Draws the Game Control Guide */
function drawGuide() {
    fill(typo.ink)
    text(typo.str[0], cnv.w * typo.guide.x, cnv.h * typo.guide.line1)
    text(typo.str[1], cnv.w * typo.guide.x, cnv.h * typo.guide.line2)
}



/** Draws the Win Screen */
function drawWin() {
    //Background
    drawBg()

    //Text color
    fill(typo.ink)

    // Title text
    push()
    // Text Size
    textSize(map(cnv.w, offset, pxl.maxRes, offset, typo.size.h1))
    // Dialogues
    text(typo.str[4], cnv.w * half, cnv.h * typo.line1)
    text(typo.str[5], cnv.w * half, cnv.h * typo.line2)
    pop()

    //Smaller restart suggestion
    textSize(map(cnv.w, offset, pxl.maxRes, offset, typo.size.h3))
    text(typo.str[3], cnv.w * half, cnv.h * half)
}

/** Draws the Loss Screen */
function drawLoss() {
    // Background
    drawBg()

    //Text color
    fill(typo.ink)

    // Title text
    push()
    // Text Size
    textSize(map(cnv.w, offset, pxl.maxRes, offset, typo.size.h1))
    // Dialogues
    text(typo.str[6], cnv.w * half, cnv.h * typo.line1)
    text(typo.str[7], cnv.w * half, cnv.h * typo.line2)
    pop()

    // Smaller restart suggestion
    textSize(map(cnv.w, offset, pxl.maxRes, offset, typo.size.h3))
    text(typo.str[3], cnv.w * half, cnv.h * half)
}

// Screen

/** Draws a single black pixel */
function drawPoint() {
    fill(typo.ink)
    // For every coordinates on the pxlTracker Array
    for (let point of pxlTracker) {
        // Draws the Square at Every coordinate
        square(cnv.w * (pointX + pxl.x * point.x), cnv.h * (pointY + pxl.y * point.y), cnv.h * pxl.y, offQuart)
    }
}
/** Draws the pixels of any interacteables */
function drawDot() {
    fill(typo.ink)
    // For every coordinates on the pxlTracker Array
    for (let dot of interactTracker) {
        // Draws the Square at Every coordinate
        square(cnv.w * (pointX + pxl.x * dot.x), cnv.h * (pointY + pxl.y * dot.y), cnv.h * pxl.x * half, offQuart)
    }
}

/* defines previously undefined variables for the colors */
function defineColors() {
    // Funky colors
    palette.bgColor.r = random(80, 250)
    palette.bgColor.g = random(80, 250)
    palette.bgColor.b = random(80, 250)
    palette.buttonColor.r = random(80, 250)
    palette.buttonColor.g = random(80, 250)
    palette.buttonColor.b = random(80, 250)


    // Defines the Depth as a darker shade of BG color   
    if (palette.bgColor.r >= 1) {
        palette.depthColor.r = constrain(palette.bgColor.r - palette.depthColor.tint, 0, 255)
    } if (palette.bgColor.g >= 1) {
        palette.depthColor.g = constrain(palette.bgColor.g - palette.depthColor.tint, 0, 255)
    } if (palette.bgColor.b >= 1) {
        palette.depthColor.b = constrain(palette.bgColor.b - palette.depthColor.tint, 0, 255)
    }
    // Defines the Button Depth as a darker shade of the Button color
    if (palette.buttonColor.r >= 1) {
        palette.shdwColor.r = constrain(palette.buttonColor.r - palette.shdwColor.tint, 0, 255)
    } if (palette.buttonColor.g >= 1) {
        palette.shdwColor.g = constrain(palette.buttonColor.g - palette.shdwColor.tint, 0, 255)
    } if (palette.buttonColor.b >= 1) {
        palette.shdwColor.b = constrain(palette.buttonColor.b - palette.shdwColor.tint, 0, 255)
    }
    // Defines the Button Depth as a darker shade of the Button color
    if (palette.buttonColor.r >= 1) {
        palette.prsColor.r = constrain(palette.buttonColor.r - palette.prsColor.tint, 0, 255)
    } if (palette.buttonColor.g >= 1) {
        palette.prsColor.g = constrain(palette.buttonColor.g - palette.prsColor.tint, 0, 255)
    } if (palette.buttonColor.b >= 1) {
        palette.prsColor.b = constrain(palette.buttonColor.b - palette.prsColor.tint, 0, 255)
    }
    // Shortens the color variables into a single input.
    palette.bg = color(palette.bgColor.r, palette.bgColor.g, palette.bgColor.b);
    palette.button = color(palette.buttonColor.r, palette.buttonColor.g, palette.buttonColor.b);
    palette.screen = color(palette.screenColor.r, palette.screenColor.g, palette.screenColor.b);

    palette.depth = color(palette.depthColor.r, palette.depthColor.g, palette.depthColor.b);
    palette.shdw = color(palette.shdwColor.r, palette.shdwColor.g, palette.shdwColor.b);
    palette.prs = color(palette.prsColor.r, palette.prsColor.g, palette.prsColor.b);
}

/** Draw the Background */
function drawBg() {

    background(palette.bg);

    //3D Depth
    fill(palette.depth)
    square(cnv.w * half - offHalf, cnv.h * (screenHeight) + offset, cnv.h * (screenSize) + offset + map(cnv.h, 0, pxl.maxRes * half, 0, offset), offset)

    // 3D detail right corner
    fill(palette.depth)
    rect(cnv.w * 0.99, cnv.h * half, cnv.w * 0.02, cnv.h)

    //Green Screen
    fill(palette.screen)
    square(cnv.w * half, cnv.h * (screenHeight) + offHalf + map(cnv.h, 0, pxl.maxRes * half, 0, offset), cnv.h * (screenSize) + offset, offset)

    // Draw the 3D button shadows
    push()
    drawBtnBack(0.006, 0.006, 1)
    pop()

    // Draw the 3D button top
    drawBtn(0, 0, 1)

    // "To move the square" string
    drawGuide()
}


// Gameboy Hardware

/** Draw the 3D back of the buttons */
function drawBtnBack(x, y, size) {
    const typeWidth = 0.68
    push()

    //Draws a background behind the string
    fill(palette.bg)
    rect(cnv.w * typeWidth, cnv.h * 0.825, 100, 50)

    // Color of the text
    if (palette.bgColor.r > 150 || palette.bgColor.g > 150 || palette.bgColor.b > 150) {
        fill(typo.ink)
    } else {
        fill(typo.white)
    }

    //"Restart" string above button
    textSize(map(cnv.h, offset, pxl.maxRes, offset, typo.size.h4))
    text(typo.str[2], cnv.w * typeWidth, cnv.h * 0.825)
    pop()

    fill(palette.shdw)
    // Horizontal Arrows
    rect(cnv.w * (gameboy.posX + x), cnv.h * (gameboy.posY + y), cnv.h * gameboy.sizeX * size, cnv.h * gameboy.sizeY * size, offset)
    // Vertical Arrow
    rect(cnv.w * (gameboy.posX + x), cnv.h * (gameboy.posY + y), cnv.h * gameboy.sizeY * size, cnv.h * gameboy.sizeX * size, offset)
    // Reset Button
    rect(cnv.w * (gameboy.posX + (gameboy.gap + (size * 0.1)) + x), cnv.h * (gameboy.posY + y), cnv.h * gameboy.sizeX * size, cnv.h * gameboy.sizeY * size, offset)
}

/** Draws the red reactive buttons at the bottom of the screen */
function drawBtn(x, y, size) {
    /** position of the center of the button cross */
    const center = 1.0
    /** Horizontal distance between the gap */
    const gapX = 0.325
    /**Vertical distance between the gap */
    const gapY = 0.046

    // Base red color
    fill(palette.button)

    //Arrow Left
    push()
    // If button pressed, change the color.
    if (prs === 1) {
        fill(palette.prs)
    }
    rect(cnv.w * (gameboy.posX + x) * (center - gapX), cnv.h * (gameboy.posY + y), cnv.h * gameboy.sizeX * size / 3, cnv.h * gameboy.sizeY * size, offset)
    pop()

    // Arrow Right
    push()
    // If button pressed, change color
    if (prs === 2) {
        fill(palette.prs)
    }
    rect(cnv.w * (gameboy.posX + x) * (center + gapX), cnv.h * (gameboy.posY + y), cnv.h * gameboy.sizeX * size / 3, cnv.h * gameboy.sizeY * size, offset)
    pop()

    //Arrow Up
    push()
    // If button pressed, change color
    if (prs === 3) {
        fill(palette.prs)
    }
    rect(cnv.w * (gameboy.posX + x) * center, cnv.h * (gameboy.posY + y) * (center - gapY), cnv.h * gameboy.sizeX * size / 2.75, cnv.h * gameboy.sizeY * size, offset)
    pop()

    // Arrow Down
    push()
    // If button pressed, change color
    if (prs === 4) {
        fill(palette.prs)
    }
    rect(cnv.w * (gameboy.posX + x) * center, cnv.h * (gameboy.posY + y) * (center + gapY), cnv.h * gameboy.sizeX * size / 2.75, cnv.h * gameboy.sizeY * size, offset)
    pop()

    // Reset Button
    push()
    // If button pressed, change color
    if (prs === 5) {
        fill(palette.prs)
    }
    rect(cnv.w * (gameboy.posX + (gameboy.gap + (size * 0.1)) + x), cnv.h * (gameboy.posY + y), cnv.h * gameboy.sizeX * size, cnv.h * gameboy.sizeY * size, offset)
    pop()

    // If no key is pressed, no change
    if (prs > 0 && !keyIsPressed) {
        prs = 0;
    }
    // decoration
    rect(cnv.w * (gameboy.posX + x), cnv.h * (gameboy.posY + y), cnv.h * gameboy.sizeX * size / 2.7, cnv.h * gameboy.sizeY * size, offset)
}

