'use client';

import { useState, useEffect, useRef } from 'react';
import { GameBoard } from './game/GameBoard';
import { Dice } from './game/Dice';
import { Button } from './ui/Button';
import { MagicModal } from './ui/MagicModal';
import { LiveRegion } from './ui/LiveRegion';
import { GameState, PlayerConfig } from '@/lib/types';
import { PLAYERS, LEVELS, MAGICAL_TASKS, BOARD_SIZE } from '@/lib/constants';

export default function Game() {
    const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
    const levelConfig = LEVELS[currentLevelIndex];
    const rollButtonRef = useRef<HTMLButtonElement>(null);

    const [gameState, setGameState] = useState<GameState>({
        players: JSON.parse(JSON.stringify(PLAYERS.map((p: PlayerConfig) => ({ ...p, position: 1, isWinner: false })))),
        currentPlayerIndex: 0,
        diceValue: null,
        isRolling: false,
        gameLog: [`Welcome to ${levelConfig.title}!`],
        gameStatus: 'idle',
    });

    const [modalOpen, setModalOpen] = useState(false);
    const [pendingMove, setPendingMove] = useState<{ target: number, task: string } | null>(null);

    // Reset game when level changes
    useEffect(() => {
        setGameState({
            players: JSON.parse(JSON.stringify(PLAYERS.map((p: PlayerConfig) => ({ ...p, position: 1, isWinner: false })))),
            currentPlayerIndex: 0,
            diceValue: null,
            isRolling: false,
            gameLog: [`Advanced to ${levelConfig.title}! ${levelConfig.description}`],
            gameStatus: 'idle',
        });
    }, [currentLevelIndex, levelConfig]);

    // Focus management for accessibility
    useEffect(() => {
        if (!modalOpen && !gameState.isRolling && gameState.gameStatus === 'playing') {
            // Return focus to roll button after modal closes or turn ends
            // rollButtonRef.current?.focus();
        }
    }, [modalOpen, gameState.isRolling, gameState.gameStatus]);

    const rollDice = () => {
        if (gameState.isRolling || gameState.gameStatus === 'won' || modalOpen) return;

        setGameState(prev => ({
            ...prev,
            isRolling: true,
            gameStatus: 'playing',
            gameLog: [...prev.gameLog, `${prev.players[prev.currentPlayerIndex].name} casts a die...`],
        }));

        setTimeout(() => {
            const roll = Math.floor(Math.random() * 6) + 1;
            setGameState(prev => ({
                ...prev,
                diceValue: roll,
                isRolling: false,
            }));

            handleMove(roll);
        }, 2000);
    };

    const handleMove = (roll: number) => {
        setGameState(prev => {
            const players = [...prev.players];
            const player = players[prev.currentPlayerIndex];

            // Defensive coding: Ensure position doesn't exceed bounds initially
            let newPosition = Math.min(player.position + roll, BOARD_SIZE);
            let log = `${player.name} rolled a ${roll} and moves to ${newPosition}.`;

            // Win condition
            if (newPosition === BOARD_SIZE) {
                players[prev.currentPlayerIndex] = { ...player, position: newPosition, isWinner: true };
                return {
                    ...prev,
                    players,
                    gameStatus: 'won',
                    gameLog: [...prev.gameLog, log, `🎉 ${player.name} Wins the Level! 🎉`]
                };
            }

            // Logic Check using Current Level Config
            if (levelConfig.spells[newPosition]) {
                const target = levelConfig.spells[newPosition];
                const task = MAGICAL_TASKS[newPosition] || "Perform a magical feat!";

                setPendingMove({ target, task });
                setModalOpen(true);

                players[prev.currentPlayerIndex] = { ...player, position: newPosition };
                return {
                    ...prev,
                    players,
                    gameLog: [...prev.gameLog, log, `✨ A magical path appears! Task required...`]
                };
            } else if (levelConfig.curses[newPosition]) {
                const target = levelConfig.curses[newPosition];

                // Special "5 steps back" logic
                if (target === -5) {
                    const fallbackPos = Math.max(1, newPosition - 5);
                    log += ` 💀 CURSED! Dark magic pulls you back 5 steps to ${fallbackPos}.`;
                    newPosition = fallbackPos;
                } else {
                    log += ` 💀 CURSED! Dark magic pulls you back to ${target}.`;
                    newPosition = target;
                }
            }

            players[prev.currentPlayerIndex] = { ...player, position: newPosition };

            const nextPlayerIndex = (prev.currentPlayerIndex + 1) % prev.players.length;

            return {
                ...prev,
                players,
                currentPlayerIndex: nextPlayerIndex,
                gameLog: [...prev.gameLog, log, `It's ${players[nextPlayerIndex].name}'s turn.`],
            };
        });
    };

    const completeTask = () => {
        setModalOpen(false);
        if (pendingMove) {
            setGameState(prev => {
                const players = [...prev.players];
                const player = players[prev.currentPlayerIndex];

                players[prev.currentPlayerIndex] = { ...player, position: pendingMove.target };

                const nextPlayerIndex = (prev.currentPlayerIndex + 1) % prev.players.length;
                const log = `✨ Task Completed! ${player.name} ascends to ${pendingMove.target}!`;

                return {
                    ...prev,
                    players,
                    currentPlayerIndex: nextPlayerIndex,
                    gameLog: [...prev.gameLog, log, `It's ${players[nextPlayerIndex].name}'s turn.`],
                };
            });
            setPendingMove(null);
            // Focus will be handled by useEffect
        }
    };

    const nextLevel = () => {
        if (currentLevelIndex < LEVELS.length - 1) {
            setCurrentLevelIndex(prev => prev + 1);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4 font-serif relative overflow-hidden">
            {/* Background Snake Visual */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <path d="M-100,50 Q200,100 400,50 T900,100" fill="none" stroke="green" strokeWidth="50" />
                    <path d="M-100,250 Q200,300 400,250 T900,300" fill="none" stroke="green" strokeWidth="30" />
                    <path d="M-100,850 Q200,900 400,850 T900,900" fill="none" stroke="darkred" strokeWidth="40" />
                </svg>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-2 tracking-widest drop-shadow-md text-center z-10">
                Harry Potter Journey
            </h1>
            <h2 className="text-xl text-slate-400 mb-6 font-mono tracking-widest uppercase z-10">
                {levelConfig.title}
            </h2>

            <MagicModal
                isOpen={modalOpen}
                task={pendingMove?.task || ''}
                onComplete={completeTask}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl z-10">
                {/* Left Panel */}
                <div className="flex flex-col gap-4 order-2 md:order-1">
                    <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-700 shadow-xl backdrop-blur-sm">
                        <h2 className="text-xl font-bold mb-4 text-yellow-500 uppercase">Wizards</h2>
                        {gameState.players.map((p, i) => (
                            <div key={p.id} className={`flex items-center justify-between p-3 rounded-lg mb-2 transition-all ${gameState.currentPlayerIndex === i ? 'bg-slate-800 border-l-4 border-yellow-500 scale-105 shadow-lg' : 'opacity-60'}`}>
                                <div className="flex items-center gap-3">
                                    <div className={`w-3 h-3 rounded-full ${p.bg} ${p.shadow}`}></div>
                                    <span className={`font-bold ${p.color}`}>{p.name}</span>
                                </div>
                                <span className="text-2xl font-mono text-slate-400">{p.position}</span>
                            </div>
                        ))}
                    </div>

                    <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-700 shadow-xl flex flex-col items-center justify-center min-h-[200px]">
                        {gameState.gameStatus === 'won' ? (
                            <div className="text-center">
                                <h3 className="text-2xl font-bold text-yellow-500 mb-4">Level Complete!</h3>
                                {currentLevelIndex < LEVELS.length - 1 ? (
                                    <Button onClick={nextLevel} className="w-full">
                                        Next Year ({LEVELS[currentLevelIndex + 1].year}) &rarr;
                                    </Button>
                                ) : (
                                    <p className="text-xl text-green-400">Ultimate Victory! You are a Wizard Legend!</p>
                                )}
                            </div>
                        ) : (
                            <>
                                <Dice value={gameState.diceValue} isRolling={gameState.isRolling} />
                                <Button
                                    ref={rollButtonRef}
                                    className="mt-8 w-full focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                                    onClick={rollDice}
                                    disabled={gameState.isRolling || modalOpen}
                                    variant={gameState.currentPlayerIndex === 0 ? 'danger' : 'secondary'}
                                    aria-label={gameState.isRolling ? 'Rolling dice...' : 'Roll dice to move'}
                                >
                                    {gameState.isRolling ? 'Casting...' : 'Cast Die'}
                                </Button>
                            </>
                        )}
                    </div>

                    <a
                        href="https://open.spotify.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(29,185,84,0.3)] hover:shadow-[0_0_30px_rgba(29,185,84,0.5)] transform hover:scale-105 focus:ring-2 focus:ring-green-400 focus:outline-none"
                        aria-label="Open Spotify to play Hogwarts background music"
                    >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141 4.2-1.32 9.6-0.66 13.261 1.56.42.18.6.72.48 1.261zm.12-3.36C15.18 8.46 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-0.84 15.721 1.8.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                        </svg>
                        Open Hogwarts Radio
                    </a>
                </div>

                {/* Center: Game Board */}
                <div className="order-1 md:order-2 flex items-center justify-center">
                    <GameBoard
                        players={gameState.players}
                        curses={levelConfig.curses}
                        spells={levelConfig.spells}
                    />
                </div>

                {/* Right Panel: Game Log */}
                <div className="order-3 h-full max-h-[600px] flex flex-col">
                    <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-700 shadow-xl flex-1 overflow-hidden flex flex-col">
                        <h2 className="text-xl font-bold mb-4 text-yellow-500 uppercase">Marauder's Map Log</h2>
                        <div className="flex-1 overflow-y-auto space-y-2 font-mono text-xs pr-2 text-slate-300" role="log" aria-live="polite">
                            {gameState.gameLog.map((log, i) => (
                                <div key={i} className="border-b border-slate-800 pb-2 mb-2 last:border-0">
                                    <span className="text-slate-500 mr-2">[{i + 1}]</span>
                                    <span>{log}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="sr-only">
                {/* Live Region for Screen Readers */}
                <LiveRegion message={gameState.gameLog[gameState.gameLog.length - 1]} />
            </div>
        </div>
    );
}
