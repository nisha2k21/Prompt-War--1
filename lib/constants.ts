
import { PlayerConfig } from './types';

export const GRID_SIZE = 10;
export const BOARD_SIZE = 100;

export const PLAYERS: PlayerConfig[] = [
    {
        id: 'p1',
        name: 'Harry',
        color: 'text-red-500',
        bg: 'bg-red-500',
        shadow: 'shadow-[0_0_10px_rgba(239,68,68,0.8)]',
    },
    {
        id: 'p2',
        name: 'Ron',
        color: 'text-orange-500',
        bg: 'bg-orange-500',
        shadow: 'shadow-[0_0_10px_rgba(249,115,22,0.8)]',
    },
    {
        id: 'p3',
        name: 'Hermione',
        color: 'text-pink-500',
        bg: 'bg-pink-500',
        shadow: 'shadow-[0_0_10px_rgba(236,72,153,0.8)]',
    },
    {
        id: 'p4',
        name: 'Draco',
        color: 'text-green-500',
        bg: 'bg-green-500',
        shadow: 'shadow-[0_0_10px_rgba(34,197,94,0.8)]',
    },
];

export const MAGICAL_TASKS: Record<number, string> = {
    // Ladders (Spells)
    4: "Sing a magical song!",
    12: "Do 5 jumping jacks!",
    25: "Recite a spell!",
    36: "Name 3 Hogwarts professors!",
    50: "What is your patronus?",
    70: "Hum the Hedwig's Theme!",

    // Snakes (Curses) - tasks might not be used for snakes, but good to have mapping
    16: "Hiss like a snake!",
    30: "Walk backwards for 3 steps!",
    45: "Freeze for 5 seconds!",
    60: "Spin around 3 times!",
    80: "Lose a turn!",
    95: "Go back to start!",
};

export const LEVELS: Array<{
    title: string;
    year: number;
    description: string;
    spells: Record<number, number>;
    curses: Record<number, number>;
}> = [
        {
            title: "Year 1: The Philosopher's Stone",
            year: 1,
            description: "Welcome to Hogwarts! Watch out for the Devil's Snare.",
            spells: {
                // Ladders: Start -> End
                2: 23,
                8: 12, // Small boost
                20: 39, // Big jump
                31: 42,
            },
            curses: {
                // Snakes: Start -> End (Target) OR Special value -5 for "5 steps back" logic
                24: 5,  // Big drop
                35: 18,
                48: 30,
                15: -5, // New Logic: 5 steps back
                28: -5,
            }
        },
        {
            title: "Year 2: The Chamber of Secrets",
            year: 2,
            description: "The Chamber has been opened... Enemies of the heir, beware!",
            spells: {
                4: 16,
                19: 30,
                45: 55,
                60: 78,
            },
            curses: {
                10: 2,
                28: 11,
                40: 25,
                65: 48,
                // More "5 steps back" hazards
                33: -5,
                52: -5,
                88: -5,
            }
        },
        {
            title: "Year 3: Prisoner of Azkaban",
            year: 3,
            description: "Dementors are patrolling the grounds. Use your Patronus!",
            spells: {
                5: 15,
                28: 40,
                50: 70,
                75: 88,
            },
            curses: {
                18: 6,
                38: 20,
                55: 41,
                72: 50,
                92: 70, // Near the end drop
                42: -5,
                66: -5,
            }
        },
        {
            title: "Year 7: The Battle of Hogwarts",
            year: 7,
            description: "The Final Battle! It is difficult to win here.",
            spells: {
                10: 22,
                35: 45,
                60: 65, // Smaller ladders
            },
            curses: {
                // High density of curses
                15: 5,
                25: 10,
                38: 20,
                48: 30,
                58: 40,
                68: 50,
                78: 60,
                88: 70,
                98: 80, // Heartbreaking drop at the end
                32: -5,
                55: -5,
                75: -5,
                95: -5,
            }
        }
    ];
