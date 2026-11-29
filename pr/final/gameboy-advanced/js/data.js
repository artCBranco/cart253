/**
 * Variables used in Gameboy Advanced
 * by Felipe Amorim Castelo Branco
 * 
 * All extensively documented
 */

/** Canvas properties */
const cnv = {
    /** Canvas Height */
    h: 982,
    /** Canvas Ratio */
    r: 0.75,
    /** Canvas Width */
    w: 0,
};

// Canvas Width calculation
cnv.w = cnv.h * cnv.r;

/** Anything related to Typography */
const typo = {
    /** Array with ALL the text strings */
    str: ["To move the square:", "[ W ] [ A ] [ S ] [ D ]", "restart [R]", "Press [R] to restart", "Congratulations,", "you won!", "Oh no!", "You lost..."],

    /** Font */
    type: 'Handjet',
    /** Color Black */
    ink: 40,
    white: 250,

    /** Hierarchy */
    size: {
        /** Hierarchy */
        h1: 96,
        /** Hierarchy */
        h2: 64,
        /** Hierarchy */
        h3: 48,
        /** Hierarchy */
        h4: 32,
    },

    /** Line Height */
    line1: 0.35,
    /** Line Height */
    line2: 0.4,

    /** Game Guide text */
    guide: {
        /** Position on Canvas */
        x: 0.75,
        /** Line Height */
        line1: .075,
        /** Line Height */
        line2: .11,
    },
};

/** Controls the color palette of the game(Added) */
let palette = {
    /** Stores the background color */
    bgColor: {
        r: 0,
        g: 0,
        b: 150,
    },
    /** Screen color */
    screenColor: {
        r: 117,
        g: 166,
        b: 72,
    },
    /** Stores the button colors */
    buttonColor: {
        r: 255,
        g: 0,
        b: 0,
    },



    /** Background Color, taken from gameboy.r/g/b */
    bg: undefined,
    /** Gameboy depth color */
    depth: undefined,
    /** Gameboy screen color */
    screen: undefined,
    /** Button color */
    button: undefined,
    /** Button Depth color */
    shdw: undefined,
    /** Color of button when pressed */
    prs: undefined,
    /** Stores the background depth color */
    depthColor: {
        tint: 50,
        r: undefined,
        g: undefined,
        b: undefined,
    },
    /** Stores the button depth colors */
    shdwColor: {
        tint: 175,
        r: undefined,
        g: undefined,
        b: undefined,
    },
    /** Stores the button press colors */
    prsColor: {
        tint: 75,
        r: undefined,
        g: undefined,
        b: undefined,
    },
}


/** Objective (Win/Loss) coordinates */
const interact = {
    loss: {
        /** Loss X Coordinate */
        x: 4,
        /** Loss Y Coordinate */
        y: 21,
    },
    /** Win Coordinates */
    win: {
        /** Win X Coordinate */
        x: 24,
        /** Win Y Coordinate */
        y: 25,
    },
    startingX: 1,
    startingY: 1,
}

/** Wall Types */
const wall = {
    /** Single Dot */
    POINT: 0,
    /** 3-dot Straight Horizontal */
    STRAIGHT_H: 1,
    /** 3-dot Straight Vertical */
    STRAIGHT_V: 2,
    /** L corner on the Top Right */
    L_CORNER_Q1: 3,
    /** L corner on the Top Left */
    L_CORNER_Q2: 4,
    /** L corner on the Bottom Left */
    L_CORNER_Q3: 5,
    /** L corner on the Bottom Right */
    L_CORNER_Q4: 6,
    /** T Crossing with an exit upwards*/
    T_UP: 7,
    /** T Crossing with an exit downwards*/
    T_DOWN: 8,
    /** T Crossing with an exit to the left*/
    T_LEFT: 9,
    /** T Crossing with an exit to the right*/
    T_RIGHT: 10,
    /** Intersection*/
    INTER: 11,
}

/** Gameboy Button layout */
const gameboy = {
    /** Gameboy Button X Position */
    posX: 0.185,
    /** Gameboy Button Y Position */
    posY: 0.874,
    /** Gameboy Size X Position */
    sizeX: 0.1325,
    /** Gameboy Size Y Position */
    sizeY: 0.0525,
    /** Minimum gap between buttons */
    gap: 0.4,
}

/** Gameboy horizontal pixel size. */
const pxl = {
    /** Gameboy horizontal pixel size. */
    x: 0.0325,
    /** Gameboy vertical pixel size. */
    y: 0.025,
    /** Top Right corner of the screen */
    cornerX: 0.095,
    /** Top Right corner of the screen */
    cornerY: 0.065,
    /** last Pixel in Grid */
    max: 25,
    /** Max resolution */
    maxRes: 2160,
    /** Loss Coordinates*/

}

// Calculations
/** 0.5 */
const half = 0.5;
/** 0.25 */
const quarter = 0.25
/** Offset number, also used as MinRes */
const offset = 8;
/** Half of the Offset value (4) */
const offHalf = offset * half;
/** Used as rounded corners (2) */
const offQuart = offset * quarter;

/** Green Screen Height */
const screenHeight = half - (pxl.cornerY + pxl.cornerX - pxl.y);
/** Green Screen Width */
const screenSize = half + pxl.cornerY + pxl.cornerX;


let ad = interact.startingX
let ws = interact.startingY



/** Defines the Horizontal limit of the screen */
const borderX = pxl.cornerX + pxl.x * pxl.max;
/** Defines the Vertical limit of the screen */
const borderY = pxl.cornerY + pxl.y * pxl.max;
/** Initial Player Position (Top Left Corner)  */
const initialX = cnv.w * pxl.cornerX;
/** Initial Player Position (Top Left Corner) */
const initialY = cnv.h * pxl.cornerY;

/** Defines the Horizontal limits of the black pixels */
const pointX = pxl.cornerX
/** Defines the Vertical limits of the black pixels */
const pointY = pxl.cornerY

/** KeyPress counter, used in Switch and drawButtonBack() */
let prs;
/** Counts total amount of moves made by the Player */
let keyCount = 0;
