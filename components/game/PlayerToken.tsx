import { motion } from 'framer-motion';
import { Player } from '@/lib/types';
import { cn } from '@/lib/utils';

interface PlayerTokenProps {
    player: Player;
    x: number; // percentage 0-100
    y: number; // percentage 0-100
}

export function PlayerToken({ player, x, y }: PlayerTokenProps) {
    return (
        <motion.div
            className={cn(
                "absolute w-6 h-6 -ml-3 -mt-3 rounded-full border-2 border-white z-20 flex items-center justify-center shadow-lg",
                player.bg,
                player.shadow
            )}
            initial={false}
            animate={{ left: `${x}%`, top: `${y}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
        >
            <span className="text-[8px] font-bold text-white">{player.name[0]}</span>
        </motion.div>
    );
}
