import { useRef, useEffect, useState } from 'react';
import { Player, GameState } from '@/lib/types';
import { BoardCell } from './BoardCell';
import { PlayerToken } from './PlayerToken';
import { getCellCoordinates } from '@/lib/gameUtils';
import { GRID_SIZE, BOARD_SIZE } from '@/lib/constants';

interface GameBoardProps {
    players: Player[];
    curses: Record<number, number>;
    spells: Record<number, number>;
}

export function GameBoard({ players, curses, spells }: GameBoardProps) {
    const cells = Array.from({ length: BOARD_SIZE }, (_, i) => BOARD_SIZE - i);

    return (
        <div className="relative w-full aspect-square max-w-[600px] bg-slate-950 rounded-lg border-2 border-slate-700 shadow-2xl p-1">
            {/* Grid Layout */}
            <div
                className="grid grid-cols-10 grid-rows-10 w-full h-full"
                role="grid"
                aria-label="Game Board"
            >
                {cells.map((cellNum) => {
                    const isSnakeHead = curses.hasOwnProperty(cellNum);
                    const snakeTarget = curses[cellNum];
                    const isLadderBottom = spells.hasOwnProperty(cellNum);
                    const ladderTarget = spells[cellNum];

                    const playersHere = players
                        .filter(p => p.position === cellNum)
                        .map(p => p.name);

                    return (
                        <BoardCell
                            key={cellNum}
                            number={cellNum}
                            playersHere={playersHere}
                            isSnakeHead={isSnakeHead}
                            isSnakeTail={Object.values(curses).includes(cellNum)}
                            isLadderBottom={isLadderBottom}
                            isLadderTop={Object.values(spells).includes(cellNum)}
                            snakeTarget={snakeTarget}
                            ladderTarget={ladderTarget}
                        />
                    );
                })}
            </div>

            {/* Players Layer (Absolute Positioning) */}
            <div className="absolute inset-0 pointer-events-none">
                {players.map(player => {
                    const coords = getCellCoordinates(player.position);
                    return (
                        <PlayerToken
                            key={player.id}
                            player={player}
                            x={coords.x}
                            y={coords.y}
                        />
                    );
                })}
            </div>
        </div>
    );
}
