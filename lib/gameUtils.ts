import { GRID_SIZE } from './constants';

// Returns {x, y} percentage coordinates for a given cell number (1-100)
// x: 0-100%, y: 0-100%
export function getCellCoordinates(cellNumber: number) {
    // Convert 1-based cell number to 0-based index
    // Row 0 is bottom, Row 9 is top.
    const rowFromBottom = Math.floor((cellNumber - 1) / GRID_SIZE);
    const isRowEven = rowFromBottom % 2 === 0; // 0, 2, 4... (L to R)

    let col = (cellNumber - 1) % GRID_SIZE;
    if (!isRowEven) {
        col = GRID_SIZE - 1 - col; // Reverse for odd rows (R to L)
    }

    // Convert to Top-Left based coordinates for CSS/SVG
    // Row 9 from bottom is Row 0 from top.
    const rowFromTop = GRID_SIZE - 1 - rowFromBottom;

    // Center of the cell is +0.5 units.
    // We want percentage.
    const xPct = (col + 0.5) * (100 / GRID_SIZE);
    const yPct = (rowFromTop + 0.5) * (100 / GRID_SIZE);

    return { x: xPct, y: yPct };
}
