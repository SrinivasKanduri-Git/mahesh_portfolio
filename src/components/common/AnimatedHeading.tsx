import { motion } from 'framer-motion';
import { lineReveal, stagger } from '@/core/animation/presets';
import { cn } from '@/utils/cn';

interface Props {
  lines: string[];
  /** Words to highlight with the accent color, matched case-insensitively. */
  emphasis?: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

function renderLine(line: string, emphasis: string[]) {
  if (emphasis.length === 0) return line;
  const set = new Set(emphasis.map((e) => e.toLowerCase().replace(/[.,]/g, '')));
  return line.split(/(\s+)/).map((token, i) => {
    const clean = token.toLowerCase().replace(/[.,]/g, '');
    return set.has(clean) ? (
      <span key={i} className="text-accent">
        {token}
      </span>
    ) : (
      <span key={i}>{token}</span>
    );
  });
}

/** Large display headline with a per-line mask reveal — the typographic hero. */
export function AnimatedHeading({ lines, emphasis = [], className, as = 'h2' }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={cn('display-heading', className)}
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <motion.span className="line-inner" variants={lineReveal}>
            {renderLine(line, emphasis)}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
