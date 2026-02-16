import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';

interface MagicModalProps {
    isOpen: boolean;
    task: string;
    onComplete: () => void;
}

export function MagicModal({ isOpen, task, onComplete }: MagicModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                >
                    <motion.div
                        initial={{ scale: 0.8, y: 50, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.8, y: 50, opacity: 0 }}
                        className="bg-zinc-900 border-2 border-yellow-500/50 rounded-2xl p-8 max-w-md w-full shadow-[0_0_50px_rgba(234,179,8,0.3)] text-center relative overflow-hidden"
                    >
                        {/* Magical Particles Background Effect (Simulated) */}
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

                        <h2 className="text-3xl font-serif text-yellow-500 mb-4 drop-shadow-md">Magical Task!</h2>

                        <div className="my-6 py-4 px-6 bg-black/40 rounded-lg border border-yellow-500/20">
                            <p className="text-xl text-white font-medium italic">"{task}"</p>
                        </div>

                        <p className="text-zinc-400 text-sm mb-8">Perform this task to ascend!</p>

                        <Button onClick={onComplete} variant="primary" className="w-full bg-gradient-to-r from-yellow-600 to-yellow-800 border-yellow-400/50">
                            Mischief Managed
                        </Button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
