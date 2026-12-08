import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FileText,
  FolderGit2,
  Hash,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { copyToClipboard } from '../utils/clipboard';
import { NAV_OFFSET_PX } from '../utils/navOffset';
import { smoothScrollTo } from '../utils/smoothScroll';

/**
 * Quick-jump Command Palette (Ctrl+K / ⌘K).
 * Lets visitors jump to any section, open Resume/GitHub, copy email,
 * toggle theme, or locate any paper or repository without scrolling.
 */
export function CommandPalette({ onClose, isDark, onThemeToggle, repos = [] }) {
  const reduceMotion = useReducedMotion() ?? false;
  const inputRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const jumpToSection = useCallback(
    (id) => {
      onClose();
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET_PX;
        smoothScrollTo(top);
        const nextHash = id === portfolio.nav[0]?.id ? '' : `#${id}`;
        const url = nextHash || window.location.pathname + window.location.search;
        window.history.pushState(null, '', url);
      });
    },
    [onClose]
  );

  const copyEmail = useCallback(async () => {
    const email = portfolio.contacts.email;
    const ok = await copyToClipboard(email);
    if (ok) {
      setCopiedEmail(true);
      setTimeout(() => {
        setCopiedEmail(false);
        onClose();
      }, 650);
    } else {
      window.location.href = `mailto:${email}`;
      onClose();
    }
  }, [onClose]);

  const items = useMemo(() => {
    const actions = [
      {
        id: 'action-theme',
        group: 'Actions',
        label: isDark ? 'Switch to light mode' : 'Switch to dark mode',
        hint: 'Theme',
        Icon: isDark ? Sun : Moon,
        run: () => {
          onThemeToggle();
          onClose();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Email copied!' : `Copy email (${portfolio.contacts.email})`,
        hint: 'Clipboard',
        Icon: copiedEmail ? Check : Copy,
        run: copyEmail,
      },
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'Open Resume (PDF)',
        hint: 'External',
        Icon: FileText,
        run: () => {
          window.open(portfolio.resumeLink, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'action-github',
        group: 'Actions',
        label: 'Open GitHub profile',
        hint: '@mhtamim136',
        Icon: ExternalLink,
        run: () => {
          window.open(portfolio.githubProfile, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      ...(portfolio.contacts.researchGate
        ? [
            {
              id: 'action-researchgate',
              group: 'Actions',
              label: 'Open ResearchGate profile',
              hint: 'Publications',
              Icon: BookOpen,
              run: () => {
                window.open(portfolio.contacts.researchGate, '_blank', 'noopener,noreferrer');
                onClose();
              },
            },
          ]
        : []),
    ];

    const sections = portfolio.nav.map((n) => ({
      id: `sec-${n.id}`,
      group: 'Sections',
      label: n.label,
      hint: `#${n.id}`,
      Icon: Hash,
      run: () => jumpToSection(n.id),
    }));

    const papers = portfolio.research.map((p, i) => ({
      id: `paper-${i}`,
      group: 'Research Papers',
      label: p.title,
      hint: p.role,
      Icon: BookOpen,
      run: () => jumpToSection('research'),
    }));

    const repoItems = (repos || []).slice(0, 12).map((r) => ({
      id: `repo-${r.id}`,
      group: 'Projects',
      label: r.name,
      hint: r.language || 'Repository',
      Icon: FolderGit2,
      run: () => {
        window.open(r.url, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    return [...actions, ...sections, ...papers, ...repoItems];
  }, [isDark, onThemeToggle, onClose, copiedEmail, copyEmail, jumpToSection, repos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 13);
    return items
      .filter((item) =>
        `${item.label} ${item.hint} ${item.group}`.toLowerCase().includes(q)
      )
      .slice(0, 15);
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) setSelectedIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) setSelectedIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filtered[selectedIndex];
      if (target) target.run();
    }
  };

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={
          reduceMotion
            ? { opacity: 0, transition: { duration: 0 } }
            : { opacity: 0, scale: 0.96, y: -8 }
        }
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-glass/15 bg-surface-elevated/95 shadow-glass backdrop-blur-xl"
      >
        <div className="flex items-center gap-3 border-b border-glass/10 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-accent" aria-hidden />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, research paper, project, or action…"
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-heading placeholder:text-muted-dim focus:outline-none sm:text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-glass/10 bg-glass/[0.04] text-muted transition-colors hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>

        <ul
          role="listbox"
          aria-label="Available commands"
          className="max-h-[55vh] overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-muted">
              No matching commands found.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIndex;
              const Icon = item.Icon;
              return (
                <li key={item.id} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={item.run}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                      active
                        ? 'bg-accent/15 text-heading'
                        : 'text-subtle hover:bg-glass/[0.05] hover:text-heading'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${active ? 'text-accent' : 'text-muted-dim'}`}
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    <span className="shrink-0 rounded-md border border-glass/10 bg-glass/[0.04] px-2 py-0.5 text-[0.6875rem] text-muted-dim">
                      {item.hint}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-glass/10 px-4 py-2 text-[0.6875rem] text-muted-dim">
          <span>↑↓ Navigate · ↵ Open · Esc Close</span>
          <span className="hidden sm:inline">Ctrl+K / ⌘K</span>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
