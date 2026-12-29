/** Share of the screen that a photo travels while it gets narrower: the contact with the footer. */
export const EXIT_SCREENS = 0.88;

/**
 * How much of each side the frame of the photo above the contact has lost, slowly at first.
 * `exit` goes from 0 to 1, `end` is the final value. The photo inside keeps its size.
 */
export const getExitSide = (exit: number, end: number) => end * exit ** 2.6;
