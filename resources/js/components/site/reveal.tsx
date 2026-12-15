import { motion } from 'motion/react';
import type { ReactNode } from 'react';

type RevealProps = {
    children: ReactNode;
    delay?: number;
    className?: string;
    /** Animate on mount (above the fold) instead of when scrolled into view. */
    immediate?: boolean;
};

export default function Reveal({
    children,
    delay = 0,
    className,
    immediate = false,
}: RevealProps) {
    const transition = { duration: 0.8, delay, ease: 'easeInOut' } as const;

    if (immediate) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={transition}
                className={className}
            >
                {children}
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={transition}
            className={className}
        >
            {children}
        </motion.div>
    );
}
