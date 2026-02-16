import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
// import { CURSES, SPELLS } from '@/lib/constants'; // Not needed as props are passed

interface BoardCellProps {
    number: number;
    playersHere: string[]; // array of player IDs
    isSnakeHead?: boolean;
    isSnakeTail?: boolean;
    isLadderBottom?: boolean;
    isLadderTop?: boolean;
    snakeTarget?: number;
    ladderTarget?: number;
}

export function BoardCell({
    number,
    playersHere,
    isSnakeHead,
    isSnakeTail,
    isLadderBottom,
    isLadderTop,
    snakeTarget,
    ladderTarget,
}: BoardCellProps) {
    // Determine cell color pattern (checkerboard)
    const isEven = number % 2 === 0;
    const row = Math.floor((number - 1) / 10);
    // Determine "House Colors" logic or simple checkerboard
    const isDark = (row % 2 === 0 && isEven) || (row % 2 !== 0 && !isEven);

    const snakeLabel = isSnakeHead
        ? (snakeTarget === -5 ? "Curse! Go back 5 steps" : `Curse! Goes back to ${snakeTarget}`)
        : "";

    return (
        <div
            className={cn(
                'relative w-full h-full border border-white/5 flex items-start justify-start p-1 text-xs font-mono select-none focus:ring-2 focus:ring-inset focus:ring-white/50 focus:outline-none',
                isDark ? 'bg-slate-900/50' : 'bg-slate-800/30',
                (isSnakeHead || isLadderBottom) && 'ring-1 ring-inset',
                isSnakeHead && 'ring-green-500/50 bg-green-900/10', // Curses are Slytherin/Green
                isLadderBottom && 'ring-yellow-500/50 bg-yellow-900/10' // Spells are Gryffindor/Gold
            )}
            role="gridcell"
            tabIndex={0}
            aria-label={`Square ${number}, ${snakeLabel} ${isLadderBottom ? `Magical Spell! Ascends to ${ladderTarget}` : ''} ${playersHere.length > 0 ? `Players here: ${playersHere.join(', ')}` : ''}`}
        >
            <span className={cn(
                "opacity-50 font-serif",
                isSnakeHead ? "text-green-500 font-bold opacity-100" : "",
                isLadderBottom ? "text-yellow-400 font-bold opacity-100" : ""
            )}>
                {number}
            </span>

            {/* Visual Indicators for Curses/Spells */}
            {isSnakeHead && (
                <div className="absolute inset-0 flex items-center justify-center opacity-80 pointer-events-none">
                    {/* Snake / Curse Icon */}
                    <svg viewBox="0 0 24 24" className="w-8 h-8 text-green-500 drop-shadow-md pb-2" fill="currentColor">
                        <path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                        <circle cx="9" cy="9" r="1.5" />
                        <circle cx="15" cy="9" r="1.5" />
                        <path d="M16.5 14.5s-1.5 2-4.5 2-4.5-2-4.5-2" stroke="currentColor" fill="none" strokeWidth="2" />
                    </svg>
                    <span className="absolute bottom-0 right-0 text-[9px] text-green-300 bg-black/50 px-1 rounded whitespace-nowrap">
                        {snakeTarget === -5 ? '-5 Steps' : `Go to ${snakeTarget}`}
                    </span>
                </div>
            )}
            {isLadderBottom && (
                <div className="absolute inset-0 flex items-center justify-center opacity-80 pointer-events-none">
                    {/* Ladder / Spell Icon */}
                    <svg viewBox="0 0 24 24" className="w-8 h-8 text-yellow-400 drop-shadow-md pb-2" fill="currentColor">
                        <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm0 4c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm6 12H6v-1.4c0-2 4-3.1 6-3.1s6 1.1 6 3.1V19z" />
                    </svg>
                    <span className="absolute bottom-0 right-0 text-[9px] text-yellow-300 bg-black/50 px-1 rounded">
                        Up to {ladderTarget}
                    </span>
                </div>
            )}
        </div>
    );
}
