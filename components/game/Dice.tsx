import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface DiceProps {
    value: number | null;
    isRolling: boolean;
    onRollComplete?: () => void;
}

export function Dice({ value, isRolling, onRollComplete }: DiceProps) {
    const [displayValue, setDisplayValue] = useState(1);

    // 3D Rotations for each face
    // 1: 0, 0
    // 2: -90x
    // 3: 0, -90y
    // 4: 0, 90y
    // 5: 90x
    // 6: 180x
    const getRotation = (val: number) => {
        switch (val) {
            case 1: return { x: 0, y: 0 };
            case 2: return { x: -90, y: 0 };
            case 3: return { x: 0, y: -90 };
            case 4: return { x: 0, y: 90 };
            case 5: return { x: 90, y: 0 };
            case 6: return { x: 180, y: 0 };
            default: return { x: 0, y: 0 };
        }
    };

    useEffect(() => {
        if (isRolling) {
            // Random rapid rotation while rolling
            const interval = setInterval(() => {
                setDisplayValue(Math.floor(Math.random() * 6) + 1);
            }, 100);
            return () => clearInterval(interval);
        } else if (value) {
            setDisplayValue(value);
            if (onRollComplete) onRollComplete();
        }
    }, [isRolling, value, onRollComplete]);

    const rotation = isRolling
        ? { x: 360 * 5, y: 360 * 5, z: 360 * 5 } // Spin like crazy
        : getRotation(displayValue);

    return (
        <div className="perspective-1000 w-24 h-24 mx-auto">
            <motion.div
                className="w-full h-full relative preserve-3d"
                animate={rotation}
                transition={{ duration: isRolling ? 2 : 0.5, ease: "easeOut" }}
                style={{ transformStyle: 'preserve-3d' }}
            >
                {[1, 2, 3, 4, 5, 6].map((face) => (
                    <DiceFace key={face} number={face} />
                ))}
            </motion.div>
        </div>
    );
}

function DiceFace({ number }: { number: number }) {
    const getTransform = (n: number) => {
        switch (n) {
            case 1: return 'rotateY(0deg) translateZ(48px)';
            case 2: return 'rotateX(90deg) translateZ(48px)';
            case 3: return 'rotateY(90deg) translateZ(48px)';
            case 4: return 'rotateY(-90deg) translateZ(48px)';
            case 5: return 'rotateX(-90deg) translateZ(48px)';
            case 6: return 'rotateX(180deg) translateZ(48px)';
        }
    };

    const dots = Array.from({ length: number });

    // Dot positioning logic
    const getDotStyle = (i: number, n: number) => {
        // Simplified centering for now, or just use flex/grid
        return {};
    };

    return (
        <div
            className={cn(
                "absolute w-full h-full bg-linear-to-br from-white to-gray-300 border border-gray-400 rounded-xl shadow-inner flex items-center justify-center",
                "backface-hidden"
            )}
            style={{
                transform: getTransform(number),
            }}
        >
            <div className={`grid grid-cols-3 grid-rows-3 gap-1 w-16 h-16 p-2`}>
                {/* 3x3 Grid for dots */}
                {/* Hardcoding dot patterns for 1-6 */}
                {number === 1 && <div className="col-start-2 row-start-2 bg-black rounded-full w-full h-full shadow-sm" />}

                {number === 2 && <>
                    <div className="col-start-1 row-start-1 bg-black rounded-full" />
                    <div className="col-start-3 row-start-3 bg-black rounded-full" />
                </>}

                {number === 3 && <>
                    <div className="col-start-1 row-start-1 bg-black rounded-full" />
                    <div className="col-start-2 row-start-2 bg-black rounded-full" />
                    <div className="col-start-3 row-start-3 bg-black rounded-full" />
                </>}

                {number === 4 && <>
                    <div className="col-start-1 row-start-1 bg-black rounded-full" />
                    <div className="col-start-3 row-start-1 bg-black rounded-full" />
                    <div className="col-start-1 row-start-3 bg-black rounded-full" />
                    <div className="col-start-3 row-start-3 bg-black rounded-full" />
                </>}

                {number === 5 && <>
                    <div className="col-start-1 row-start-1 bg-black rounded-full" />
                    <div className="col-start-3 row-start-1 bg-black rounded-full" />
                    <div className="col-start-2 row-start-2 bg-black rounded-full" />
                    <div className="col-start-1 row-start-3 bg-black rounded-full" />
                    <div className="col-start-3 row-start-3 bg-black rounded-full" />
                </>}

                {number === 6 && <>
                    <div className="col-start-1 row-start-1 bg-black rounded-full" />
                    <div className="col-start-3 row-start-1 bg-black rounded-full" />
                    <div className="col-start-1 row-start-2 bg-black rounded-full" />
                    <div className="col-start-3 row-start-2 bg-black rounded-full" />
                    <div className="col-start-1 row-start-3 bg-black rounded-full" />
                    <div className="col-start-3 row-start-3 bg-black rounded-full" />
                </>}
            </div>
        </div>
    );
}
