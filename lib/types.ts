export type PlayerConfig = {
    id: string;
    name: string;
    color: string;
    bg: string;
    shadow: string;
};

export type Player = PlayerConfig & {
    position: number;
    isWinner: boolean;
};

export type GameState = {
    players: Player[];
    currentPlayerIndex: number;
    diceValue: number | null;
    isRolling: boolean;
    gameLog: string[];
    gameStatus: 'idle' | 'playing' | 'won';
};

export type GlobalContextType = {
    state: GameState;
    rollDice: () => void;
    resetGame: () => void;
};
