import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useConfig } from '@/hooks/useContent';
import { useWorldStore } from '@/store/useWorldStore';
import { answer, runCommand, type AssistantMessage } from '@/core/assistant/commands';
import { Icon } from '@/components/common/Icon';

export function CommandPalette() {
  const { assistant, scenes } = useConfig();
  const open = useWorldStore((s) => s.assistantOpen);
  const setOpen = useWorldStore((s) => s.setAssistant);
  const scrollToScene = useWorldStore((s) => s.scrollToScene);

  const [query, setQuery] = useState('');
  const [log, setLog] = useState<AssistantMessage[]>([{ role: 'assistant', body: assistant.greeting }]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // global hotkey: Cmd/Ctrl+K toggles, Esc closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!useWorldStore.getState().assistantOpen);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 60);
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [log]);

  const commandHints = useMemo(() => {
    if (!query.startsWith('/')) return [];
    return assistant.commands.filter((c) => c.cmd.startsWith(query.toLowerCase()));
  }, [query, assistant.commands]);

  const submit = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const userMsg: AssistantMessage = { role: 'user', body: text };
    const response = text.startsWith('/') ? runCommand(text) ?? answer(text) : answer(text);
    setLog((l) => [...l, userMsg, response]);
    if (response.sceneId) {
      const idx = scenes.findIndex((s) => s.id === response.sceneId);
      if (idx >= 0) setTimeout(() => scrollToScene(idx), 250);
    }
    setQuery('');
  };

  return (
    <>
      <motion.button
        className="assistant-launcher"
        onClick={() => setOpen(true)}
        aria-label="Open portfolio assistant"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        <Icon name="cmd" size={20} />
        <span>Ask</span>
        <kbd>⌘K</kbd>
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="palette-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="palette"
              role="dialog"
              aria-label="Portfolio assistant"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <header className="palette-head">
                <span className="palette-status" />
                Portfolio Assistant
                <button className="palette-close" onClick={() => setOpen(false)} aria-label="Close">
                  <Icon name="close" size={16} />
                </button>
              </header>

              <div className="palette-body" ref={bodyRef}>
                {log.map((m, i) => (
                  <div key={i} className={`msg msg-${m.role}`}>
                    {m.title && <p className="msg-title">{m.title}</p>}
                    <p className="msg-body">{m.body}</p>
                    {m.link && (
                      <a className="msg-link" href={m.link.url} target="_blank" rel="noreferrer">
                        {m.link.label} <Icon name="arrow" size={14} />
                      </a>
                    )}
                    {m.suggestions && m.suggestions.length > 0 && (
                      <div className="msg-chips">
                        {m.suggestions.map((s) => (
                          <button key={s} className="chip" onClick={() => submit(s)}>
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {commandHints.length > 0 && (
                <div className="palette-hints">
                  {commandHints.map((c) => (
                    <button key={c.cmd} className="hint-row" onClick={() => submit(c.cmd)}>
                      <span className="hint-cmd">{c.cmd}</span>
                      <span className="hint-desc">{c.desc}</span>
                    </button>
                  ))}
                </div>
              )}

              <form
                className="palette-input"
                onSubmit={(e) => {
                  e.preventDefault();
                  submit(query);
                }}
              >
                <Icon name="search" size={16} className="input-icon" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={assistant.placeholder}
                  aria-label="Ask the assistant"
                  autoComplete="off"
                  spellCheck={false}
                />
                <button type="submit" className="input-send" aria-label="Send">
                  <Icon name="arrow" size={16} />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
