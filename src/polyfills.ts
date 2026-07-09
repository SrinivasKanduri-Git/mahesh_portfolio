import { Buffer } from 'buffer';

/**
 * gray-matter (used by the content parser) references Node's Buffer. This
 * module must be imported *before* any code that parses Markdown, so it lives
 * on its own and is the first import in main.tsx — ES import ordering then
 * guarantees Buffer exists before the content loader evaluates.
 */
if (!(globalThis as { Buffer?: unknown }).Buffer) {
  (globalThis as { Buffer?: unknown }).Buffer = Buffer;
}
