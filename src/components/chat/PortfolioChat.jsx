import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Bot, BotMessageSquare, Code2, FolderKanban, GraduationCap, LoaderCircle, RotateCcw, Send, X } from 'lucide-react';
import { personalInfo } from '../../data/personal';
import './PortfolioChat.css';

const MAX_MESSAGE_LENGTH = 1000;
const HISTORY_LIMIT = 6;
const REQUEST_TIMEOUT_MS = 20000;

const suggestions = [
  { icon: FolderKanban, text: 'What projects has Saad built?' },
  { icon: Code2, text: 'What technologies does Saad use?' },
  { icon: GraduationCap, text: 'Tell me about his experience and education.' },
];

function AssistantText({ text }) {
  // Render common AI bold formatting as React text, so model output is never HTML.
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith('**') && part.endsWith('**') && part.length > 4
      ? <strong key={index} className="font-semibold text-theme-text">{part.slice(2, -2)}</strong>
      : part
  );
}

function Message({ role, text }) {
  const isAssistant = role === 'assistant';
  return (
    <div className={`flex items-start gap-2.5 ${isAssistant ? '' : 'justify-end'}`}>
      {isAssistant && (
        <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-theme-primary/30 bg-theme-card text-theme-primary" aria-hidden="true">
          <Bot className="h-4 w-4" />
        </div>
      )}
      <div className={`min-w-0 max-w-[85%] whitespace-pre-wrap [overflow-wrap:anywhere] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${isAssistant
        ? 'rounded-tl-sm border border-theme-border bg-theme-card text-theme-text'
        : 'rounded-tr-sm bg-theme-soft font-medium text-theme-bg'}`}>
        <span className="sr-only">{isAssistant ? 'Assistant: ' : 'You: '}</span>
        {isAssistant ? <AssistantText text={text} /> : text}
      </div>
    </div>
  );
}

export default function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const shellRef = useRef(null);
  const launcherRef = useRef(null);
  const closeRef = useRef(null);
  const inputRef = useRef(null);
  const transcriptRef = useRef(null);
  const requestRef = useRef(null);

  useEffect(() => {
    if (open) closeRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const shell = shellRef.current;
    const viewport = window.visualViewport;
    const updateViewport = () => {
      const height = viewport?.height ?? window.innerHeight;
      const keyboardOffset = Math.max(0, window.innerHeight - height - (viewport?.offsetTop ?? 0));
      shell.style.setProperty('--chat-visible-height', `${height}px`);
      shell.style.setProperty('--chat-keyboard-offset', `${keyboardOffset}px`);
      shell.toggleAttribute('data-short-viewport', height <= 480);
      shell.toggleAttribute('data-compact-viewport', height <= 340);
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);
    viewport?.addEventListener('resize', updateViewport);
    viewport?.addEventListener('scroll', updateViewport);
    return () => {
      window.removeEventListener('resize', updateViewport);
      viewport?.removeEventListener('resize', updateViewport);
      viewport?.removeEventListener('scroll', updateViewport);
      shell.style.removeProperty('--chat-visible-height');
      shell.style.removeProperty('--chat-keyboard-offset');
      shell.removeAttribute('data-short-viewport');
      shell.removeAttribute('data-compact-viewport');
    };
  }, [open]);

  useEffect(() => {
    if (open && transcriptRef.current) {
      transcriptRef.current.scrollTop = messages.length || pending
        ? transcriptRef.current.scrollHeight
        : 0;
    }
  }, [open, messages, pending, error, loading]);

  useEffect(() => () => requestRef.current?.abort(), []);

  function closeChat() {
    setOpen(false);
    // Wait until React makes the launcher visible again.
    requestAnimationFrame(() => launcherRef.current?.focus({ preventScroll: true }));
  }

  function clearChat() {
    requestRef.current?.abort();
    requestRef.current = null;
    setMessages([]);
    setDraft('');
    setPending('');
    setError('');
    setLoading(false);
    inputRef.current?.focus({ preventScroll: true });
  }

  async function sendMessage(text, keepDraft = false) {
    const question = text.trim();
    if (!question || question.length > MAX_MESSAGE_LENGTH || requestRef.current) return;

    const controller = new AbortController();
    requestRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    if (!keepDraft) setDraft('');
    setPending(question);
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question, history: messages.slice(-HISTORY_LIMIT) }),
        signal: controller.signal,
      });
      if (response.status === 429) {
        throw new Error('Chat is busy right now. Please wait a minute and try again.');
      }
      if (!response.ok) {
        throw new Error('Chat is temporarily unavailable. Please try again.');
      }

      const result = await response.json().catch(() => null);
      if (typeof result?.reply !== 'string' || !result.reply.trim()) {
        throw new Error('Chat returned an unexpected response. Please try again.');
      }

      if (requestRef.current !== controller) return;
      setMessages((previous) => [
        ...previous,
        { role: 'user', text: question },
        { role: 'assistant', text: result.reply },
      ]);
      setPending('');
    } catch (requestError) {
      if (requestRef.current === controller) {
        if (controller.signal.aborted) {
          setError('Chat took too long to respond. Please try again.');
        } else if (requestError instanceof TypeError) {
          setError('Could not connect to chat. Check your connection and try again.');
        } else {
          setError(requestError.message || 'Chat is temporarily unavailable. Please try again.');
        }
      }
    } finally {
      window.clearTimeout(timeout);
      if (requestRef.current === controller) {
        requestRef.current = null;
        setLoading(false);
      }
    }
  }

  const hasConversation = messages.length > 0 || Boolean(pending);

  return (
    <div ref={shellRef} data-open={open} className="portfolio-chat-shell fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(.75rem,env(safe-area-inset-right))] z-40 sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-6">
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          aria-label="Ask about Saad"
          aria-haspopup="dialog"
          aria-expanded={false}
          onClick={() => setOpen(true)}
          className="chat-launcher relative grid h-14 w-14 place-items-center rounded-full border border-theme-soft bg-theme-primary text-theme-bg shadow-lg shadow-black/30 transition-colors hover:bg-theme-soft focus-visible:outline-theme-primary sm:h-[60px] sm:w-[60px]"
        >
          <BotMessageSquare className="chat-launcher-icon h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2.2} aria-hidden="true" />
          <span
            aria-hidden="true"
            className="chat-launcher-tooltip pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg border border-theme-border bg-theme-card px-3 py-2.5 text-xs font-semibold text-theme-text shadow-md shadow-black/30"
          >
            Ask about Saad
          </span>
        </button>
      )}

      {open && (
        <aside
          id="portfolio-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="portfolio-chat-title"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.stopPropagation();
              closeChat();
            }
          }}
          className="portfolio-chat-panel flex h-[min(38rem,calc(100dvh-6.25rem))] w-[min(25rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-theme-border bg-theme-bg text-theme-text shadow-2xl shadow-black/50 sm:h-[min(39rem,calc(100dvh-7rem))]"
        >
          <div className="portfolio-chat-header flex items-center gap-3 border-b border-theme-border bg-theme-card px-4 py-3.5">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-theme-primary/40 bg-theme-secondary text-theme-primary">
              <Bot className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 id="portfolio-chat-title" className="text-sm font-bold sm:text-base">Portfolio assistant</h2>
              <p className="mt-0.5 truncate text-xs text-theme-muted">AI chat · {personalInfo.name}</p>
            </div>
            <button
              type="button"
              onClick={clearChat}
              disabled={!hasConversation && !draft}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-theme-muted transition-colors hover:bg-theme-secondary hover:text-theme-primary disabled:opacity-35"
              aria-label="Clear conversation"
              title="Clear conversation"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={closeChat}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-theme-muted transition-colors hover:bg-theme-secondary hover:text-theme-primary"
              aria-label="Close chat"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div ref={transcriptRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5" role="log" aria-label="Conversation" aria-live="polite">
            {!hasConversation ? (
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-3">
                  <h3 className="text-xl font-bold leading-tight tracking-tight">Hi! How can I help?</h3>
                  <p className="text-[13px] leading-relaxed text-theme-muted">I’m Saad’s AI portfolio assistant. Ask about his work, skills, experience, or projects.</p>
                </div>
                <div>
                  <p className="mb-2.5 text-xs font-semibold text-theme-muted">Try one of these questions</p>
                  <div className="grid gap-2">
                    {suggestions.map(({ icon: Icon, text }) => (
                      <button
                        key={text}
                        type="button"
                        onClick={() => sendMessage(text)}
                        className="group flex min-h-[48px] items-center gap-3 rounded-xl border border-theme-border bg-theme-secondary p-2.5 text-left text-[13px] font-medium leading-tight text-theme-text transition-colors hover:border-theme-primary/60 hover:bg-theme-card"
                      >
                        <Icon className="h-5 w-5 shrink-0 text-theme-primary" aria-hidden="true" />
                        <span className="flex-1">{text}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-theme-muted group-hover:text-theme-primary" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {messages.map((message, index) => <Message key={index} {...message} />)}
                {pending && <Message role="user" text={pending} />}
                {loading && (
                  <div role="status" className="flex items-center gap-2.5 pl-2 text-xs text-theme-muted">
                    <LoaderCircle className="h-4 w-4 text-theme-primary motion-safe:animate-spin" aria-hidden="true" />
                    Thinking…
                  </div>
                )}
                {error && (
                  <div role="alert" className="space-y-2 rounded-xl border border-red-400/30 bg-theme-card p-3 text-xs leading-relaxed text-theme-text">
                    <p>{error}</p>
                    <button type="button" onClick={() => sendMessage(pending, true)} className="inline-flex items-center gap-1.5 font-semibold text-theme-primary hover:text-theme-soft">
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Retry
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="portfolio-chat-composer border-t border-theme-border bg-theme-card px-3.5 pb-3 pt-3">
            <form
              onSubmit={(event) => { event.preventDefault(); sendMessage(draft); }}
              className="flex items-end gap-2 rounded-xl border border-theme-border bg-theme-bg p-2 focus-within:border-theme-primary/70"
            >
              <label htmlFor="portfolio-chat-input" className="sr-only">Your message</label>
              <textarea
                ref={inputRef}
                id="portfolio-chat-input"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    sendMessage(draft);
                  }
                }}
                rows={2}
                maxLength={MAX_MESSAGE_LENGTH}
                placeholder="Ask about Saad…"
                className="min-w-0 flex-1 resize-none bg-transparent px-2 py-1.5 text-base leading-snug text-theme-text placeholder:text-theme-muted focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                disabled={!draft.trim() || loading}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-theme-soft text-theme-bg transition-colors hover:bg-theme-primary disabled:bg-theme-border disabled:text-theme-muted"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            <p className="mt-2.5 text-center text-[10px] leading-relaxed text-theme-muted">AI responses may be inaccurate. Avoid sharing private information.</p>
          </div>
        </aside>
      )}
    </div>
  );
}
