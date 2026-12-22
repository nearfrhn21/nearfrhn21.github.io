import { useEffect, useMemo, useRef, useState } from 'react';
import '../styles/taskly-interactive.css';

type TasklyTab = 'tasks' | 'notes' | 'board' | 'timer' | 'calendar';
type TasklyTheme = 'light' | 'dark';

interface TaskItem {
  id: string;
  text: string;
  done: boolean;
}

interface TasklyInteractiveProps {
  initialTheme: TasklyTheme;
  initialTab: 'tasks' | 'notes';
  label: string;
}

const DEFAULT_TASKS: TaskItem[] = [
  { id: 't1', text: 'Send email to lecturer', done: false },
  { id: 't2', text: 'Update Portfolio', done: false },
  { id: 't3', text: 'Edit video', done: false },
  { id: 't4', text: 'Working on taskly d.m.g', done: true },
];

const DEFAULT_NOTES = `The composition of these rooms represents the basic intention behind Rams’s design:
1. Simplicity
2. Essentiality
3. Openness
2000*900*(12/5^2) = 864.000`;

const TIMER_PRESETS = [
  { label: '25m', seconds: 25 * 60 },
  { label: '40m', seconds: 40 * 60 },
  { label: '1hr', seconds: 60 * 60 },
  { label: '2hrs', seconds: 120 * 60 },
  { label: '4hrs', seconds: 240 * 60 },
];

const CALENDAR_DAYS = [
  {
    day: 30,
    muted: true,
    weekend: false,
    dateLabel: 'Mon, 30 Nov 2026',
    events: [{ time: '10:00', title: 'Weekly planning', duration: '1hr' }],
  },
  {
    day: 1,
    muted: false,
    weekend: false,
    dateLabel: 'Tue, 1 Dec 2026',
    events: [{ time: '13:00', title: 'Design critique', duration: '1hr' }],
  },
  {
    day: 2,
    muted: false,
    weekend: false,
    dateLabel: 'Wed, 2 Dec 2026',
    events: [
      { time: '11:00', title: 'User interviews', duration: '1.5hrs' },
      { time: '16:00', title: 'Dicoding mentoring', duration: '45mins' },
    ],
  },
  {
    day: 3,
    muted: false,
    weekend: false,
    dateLabel: 'Thu, 3 Dec 2026',
    events: [{ time: '15:00', title: 'Prototype review', duration: '1hr' }],
  },
  {
    day: 4,
    muted: false,
    weekend: false,
    dateLabel: 'Today, 4 Dec 2026',
    events: [
      { time: '14:00', title: 'Event 1', duration: '2hrs' },
      { time: '15:30', title: 'Event 2', duration: '30mins' },
    ],
  },
  {
    day: 5,
    muted: false,
    weekend: true,
    dateLabel: 'Sat, 5 Dec 2026',
    events: [{ time: '10:30', title: 'Coffee & sketching', duration: '2hrs' }],
  },
  {
    day: 6,
    muted: false,
    weekend: true,
    dateLabel: 'Sun, 6 Dec 2026',
    events: [{ time: '19:00', title: 'Anime review draft', duration: '1.5hrs' }],
  },
];

function evaluateMathExpression(expr: string): string | null {
  const trimmed = expr.trim();
  if (!trimmed || !/\d/.test(trimmed) || !/[+\-*/^]/.test(trimmed)) return null;
  if (!/^[0-9+\-*/^().\s]+$/.test(trimmed)) return null;

  try {
    const jsExpr = trimmed.replace(/\^/g, '**');
    const val = Function(`"use strict"; return (${jsExpr});`)();
    if (typeof val !== 'number' || !Number.isFinite(val)) return null;
    return Number.isInteger(val)
      ? val.toLocaleString('de-DE')
      : Number(val.toFixed(4)).toLocaleString('de-DE');
  } catch {
    return null;
  }
}

function renderHighlightedNoteLine(line: string, lineIdx: number) {
  // Highlight lines matching "<math-expr> = <result>"
  const match = line.match(/^([0-9+\-*/^().\s]+?)(\s*=\s*)([0-9.,\-]+)$/);
  if (!match) {
    return (
      <div key={lineIdx} className="ti-note-line">
        {line || '\u00A0'}
      </div>
    );
  }

  const [, expr, eqPart, result] = match;
  return (
    <div key={lineIdx} className="ti-note-line">
      {expr.split(/([+\-*/^])/).map((part, idx) =>
        /^[+\-*/^]$/.test(part) ? (
          <span key={idx} className="ti-math-accent">
            {part}
          </span>
        ) : (
          <span key={idx}>{part}</span>
        ),
      )}
      <span>{eqPart}</span>
      <span className="ti-math-accent">{result}</span>
    </div>
  );
}

function formatHMS(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

export function TasklyInteractive({ initialTheme, initialTab, label }: TasklyInteractiveProps) {
  const theme = initialTheme;
  const [activeTab, setActiveTab] = useState<TasklyTab>(initialTab);
  const [isVisible, setIsVisible] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [locationSubmenuOpen, setLocationSubmenuOpen] = useState(false);
  const [placement, setPlacement] = useState<'notch' | 'floating'>('notch');

  // Tasks state
  const [tasks, setTasks] = useState<TaskItem[]>(DEFAULT_TASKS);
  const [newTaskText, setNewTaskText] = useState('');

  // Notes state
  const [noteText, setNoteText] = useState(DEFAULT_NOTES);
  const [copied, setCopied] = useState(false);

  // Board state
  const [confirmClearBoard, setConfirmClearBoard] = useState(false);
  const [boardCleared, setBoardCleared] = useState(false);

  // Timer state
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Calendar state
  const [selectedDay, setSelectedDay] = useState(4);
  const [calendarSynced, setCalendarSynced] = useState(true);

  const menuContainerRef = useRef<HTMLDivElement>(null);
  const notesBackdropRef = useRef<HTMLDivElement>(null);
  const notesTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (!menuContainerRef.current?.contains(e.target as Node)) {
        setMenuOpen(false);
        setLocationSubmenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setLocationSubmenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const activeTaskCount = useMemo(() => tasks.filter((t) => !t.done).length, [tasks]);

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const textarea = e.target;
    const nextValue = textarea.value;
    const cursor = textarea.selectionStart;

    if (
      nextValue.length === noteText.length + 1 &&
      cursor > 0 &&
      nextValue[cursor - 1] === '='
    ) {
      const beforeEq = nextValue.slice(0, cursor - 1);
      const afterEq = nextValue.slice(cursor);
      const lineStart = beforeEq.lastIndexOf('\n') + 1;
      const currentLineBeforeEq = beforeEq.slice(lineStart);
      const evaluated = evaluateMathExpression(currentLineBeforeEq);

      if (evaluated) {
        const trimmedBefore = currentLineBeforeEq.trimEnd();
        const insertion = `${trimmedBefore} = ${evaluated}`;
        const computedText = beforeEq.slice(0, lineStart) + insertion + afterEq;
        const nextCursor = lineStart + insertion.length;
        setNoteText(computedText);
        requestAnimationFrame(() => {
          if (notesTextareaRef.current) {
            notesTextareaRef.current.selectionStart = nextCursor;
            notesTextareaRef.current.selectionEnd = nextCursor;
            if (notesBackdropRef.current) {
              notesBackdropRef.current.scrollTop = notesTextareaRef.current.scrollTop;
            }
          }
        });
        return;
      }
    }

    setNoteText(nextValue);
    requestAnimationFrame(() => {
      if (notesTextareaRef.current && notesBackdropRef.current) {
        notesBackdropRef.current.scrollTop = notesTextareaRef.current.scrollTop;
      }
    });
  };

  const handleNoteScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (notesBackdropRef.current) {
      notesBackdropRef.current.scrollTop = e.currentTarget.scrollTop;
    }
  };

  const handleAddTask = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    const text = newTaskText.trim();
    if (!text) return;
    setTasks((prev) => [{ id: `t-${Date.now()}`, text, done: false }, ...prev]);
    setNewTaskText('');
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleCopyNotes = () => {
    if (!noteText.trim()) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(noteText).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const activeCalDay = CALENDAR_DAYS.find((d) => d.day === selectedDay) ?? CALENDAR_DAYS[4];

  const selectTab = (tab: TasklyTab) => {
    setShowWelcome(false);
    setConfirmClearBoard(false);
    setActiveTab(tab);
  };

  const iconSuffix = theme === 'dark' ? 'dark' : 'light';

  return (
    <div className={`ti-stage ti-stage--${theme}`}>
      {/* Interactive macOS Menu Bar */}
      <div className="ti-menubar-strip">
        <div ref={menuContainerRef} className="ti-menubar-anchor">
          <button
            type="button"
            className={menuOpen ? 'ti-menubar-trigger ti-menubar-trigger--open' : 'ti-menubar-trigger'}
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setLocationSubmenuOpen(false);
            }}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label={`Taskly menu bar icon, ${activeTaskCount} active tasks`}
          >
            <span className="ti-menubar-icon" aria-hidden="true">
              <svg viewBox="0 0 18 18" fill="none">
                <rect
                  x="1.5"
                  y="2.5"
                  width="15"
                  height="13"
                  rx="3.2"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M2.2 6.2h2.1a1.5 1.5 0 0 1 1.5 1.5v2.6a1.5 1.5 0 0 1-1.5 1.5H2.2"
                  fill="currentColor"
                />
                <path
                  d="M7.5 9.2l2.1 2.1 4.2-4.3"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="ti-menubar-count">{activeTaskCount}</span>
          </button>

          {menuOpen && (
            <div className="ti-macos-menu" role="menu">
              <div className="ti-macos-menu-header">Tasks: {activeTaskCount} active</div>
              <div className="ti-macos-menu-sep" />

              <button
                type="button"
                role="menuitem"
                className="ti-macos-menu-item"
                onClick={() => {
                  setIsVisible((prev) => !prev);
                  setMenuOpen(false);
                }}
              >
                <span>{isVisible ? 'Hide Taskly' : 'Show Taskly'}</span>
              </button>

              <div className="ti-macos-menu-subwrap">
                <button
                  type="button"
                  role="menuitem"
                  className="ti-macos-menu-item"
                  onClick={() => setLocationSubmenuOpen((prev) => !prev)}
                >
                  <span>Location</span>
                  <span className="ti-macos-chevron" aria-hidden="true">›</span>
                </button>

                {locationSubmenuOpen && (
                  <div className="ti-macos-submenu" role="menu">
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={placement === 'notch'}
                      className="ti-macos-menu-item"
                      onClick={() => {
                        setPlacement('notch');
                        setIsVisible(true);
                        setMenuOpen(false);
                        setLocationSubmenuOpen(false);
                      }}
                    >
                      <span>{placement === 'notch' ? '✓ Under Notch' : 'Under Notch'}</span>
                    </button>
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={placement === 'floating'}
                      className="ti-macos-menu-item"
                      onClick={() => {
                        setPlacement('floating');
                        setIsVisible(true);
                        setMenuOpen(false);
                        setLocationSubmenuOpen(false);
                      }}
                    >
                      <span>{placement === 'floating' ? '✓ Floating' : 'Floating'}</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="ti-macos-menu-sep" />

              <button
                type="button"
                role="menuitem"
                aria-disabled="true"
                className="ti-macos-menu-item"
                onClick={(e) => e.preventDefault()}
              >
                <span>Settings…</span>
                <span className="ti-macos-shortcut">⌘ ,</span>
              </button>

              <button
                type="button"
                role="menuitem"
                className="ti-macos-menu-item"
                onClick={() => {
                  setIsVisible(true);
                  setShowWelcome(true);
                  setMenuOpen(false);
                }}
              >
                <span>Show Welcome Screen</span>
              </button>

              <div className="ti-macos-menu-sep" />

              <button
                type="button"
                role="menuitem"
                className="ti-macos-menu-item"
                onClick={() => {
                  setIsVisible(false);
                  setMenuOpen(false);
                }}
              >
                <span>Quit Taskly</span>
                <span className="ti-macos-shortcut">⌘ Q</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Taskly Notch Shell */}
      <div className={`ti-shell-wrap${placement === 'floating' ? ' ti-shell-wrap--floating' : ''}`}>
        {isVisible ? (
          <div
            className={`ti-device ti-device--${theme}${placement === 'floating' ? ' ti-device--floating' : ''}`}
          >
            <div className="ti-panel">
              {/* WELCOME SCREEN */}
              {showWelcome ? (
                <button
                  type="button"
                  className="ti-content ti-welcome-view"
                  onClick={() => setShowWelcome(false)}
                >
                  <p className="ti-welcome-title">
                    Hi! Welcome to <strong>Taskly.</strong>
                  </p>
                  <p className="ti-welcome-sub">
                    Taskly is your project companion, it never stores your data.
                    <br />
                    It is secure and works locally within your own device.
                  </p>
                  <span className="ti-welcome-cta">Press anywhere to start</span>
                </button>
              ) : (
                <>
                  {/* TASKS VIEW */}
                  {activeTab === 'tasks' && (
                    <>
                      <div className="ti-content ti-content--tasks">
                        <label className="ti-task-row ti-task-row--input">
                          <span className="ti-task-handle-slot" aria-hidden="true" />
                          <img
                            src={`/assets/taskly/check-empty-${iconSuffix}.svg`}
                            alt=""
                            className="ti-icon-20"
                            aria-hidden="true"
                          />
                          <input
                            type="text"
                            className="ti-task-input"
                            value={newTaskText}
                            onChange={(e) => setNewTaskText(e.target.value)}
                            onKeyDown={handleAddTask}
                            placeholder="Press “Enter ↵” to add more task"
                            aria-label="Add a new task"
                          />
                        </label>

                        <ul className="ti-task-list">
                          {tasks.map((task) => (
                            <li key={task.id} className="ti-task-row">
                              <img
                                src={`/assets/taskly/handle-${iconSuffix}.svg`}
                                alt=""
                                className="ti-icon-20 ti-task-handle"
                                aria-hidden="true"
                              />
                              <button
                                type="button"
                                className={task.done ? 'ti-task-btn ti-task-btn--done' : 'ti-task-btn'}
                                onClick={() => toggleTask(task.id)}
                                aria-pressed={task.done}
                              >
                                <span className="ti-check-slot" aria-hidden="true">
                                  <img
                                    src={
                                      task.done
                                        ? `/assets/taskly/check-done-${iconSuffix}.svg`
                                        : `/assets/taskly/check-active-${iconSuffix}.svg`
                                    }
                                    alt=""
                                    className={task.done ? 'ti-icon-16' : 'ti-icon-20'}
                                  />
                                </span>
                                <span className="ti-task-label">{task.text}</span>
                              </button>
                              <button
                                type="button"
                                className="ti-task-close"
                                onClick={() => deleteTask(task.id)}
                                aria-label={`Remove ${task.text}`}
                              >
                                <img
                                  src={`/assets/taskly/close-${iconSuffix}.svg`}
                                  alt=""
                                  className="ti-icon-20"
                                />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="ti-v-scrollbar" aria-hidden="true">
                        <div className="ti-v-scrollbar-thumb" />
                      </div>
                    </>
                  )}

                  {/* NOTES VIEW */}
                  {activeTab === 'notes' && (
                    <>
                      <div className="ti-panel-actions">
                        <button
                          type="button"
                          className="ti-pill-btn"
                          onClick={handleCopyNotes}
                          disabled={!noteText.trim()}
                        >
                          <img
                            src={
                              copied
                                ? `/assets/taskly/copied-${iconSuffix}.svg`
                                : `/assets/taskly/copy-${iconSuffix}.svg`
                            }
                            alt=""
                            className="ti-icon-20"
                          />
                          <span>{copied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>

                      <div className="ti-content ti-notes-view">
                        <div className="ti-notes-editor">
                          <div
                            ref={notesBackdropRef}
                            className="ti-notes-backdrop"
                            aria-hidden="true"
                          >
                            {noteText
                              ? noteText.split('\n').map((line, i) => renderHighlightedNoteLine(line, i))
                              : null}
                          </div>
                          <textarea
                            ref={notesTextareaRef}
                            className="ti-notes-textarea"
                            value={noteText}
                            onChange={handleNoteChange}
                            onScroll={handleNoteScroll}
                            placeholder="Just type here..."
                            aria-label="Quick notes with inline math (type = to calculate)"
                            spellCheck={false}
                          />
                        </div>
                      </div>

                      <div className="ti-v-scrollbar" aria-hidden="true">
                        <div className="ti-v-scrollbar-thumb" />
                      </div>
                    </>
                  )}

                  {/* BOARD VIEW */}
                  {activeTab === 'board' && (
                    <>
                      <div className="ti-panel-actions">
                        {confirmClearBoard ? (
                          <>
                            <button
                              type="button"
                              className="ti-pill-btn"
                              onClick={() => setConfirmClearBoard(false)}
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              className="ti-pill-btn ti-pill-btn--danger"
                              onClick={() => {
                                setBoardCleared(true);
                                setConfirmClearBoard(false);
                              }}
                            >
                              Clear
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            className="ti-pill-btn"
                            disabled={boardCleared}
                            onClick={() => setConfirmClearBoard(true)}
                          >
                            <img
                              src="/assets/work-board-icon-trash.svg"
                              alt=""
                              className="ti-icon-16 ti-invert-on-light"
                            />
                            <span>Clear</span>
                          </button>
                        )}
                      </div>

                      <div className="ti-content ti-board-view">
                        {boardCleared ? (
                          <div className="ti-board-empty">
                            <p>Drop files or paste ⌘V (images, text, link, hex)</p>
                            <button
                              type="button"
                              className="ti-restore-link"
                              onClick={() => setBoardCleared(false)}
                            >
                              Restore sample items
                            </button>
                          </div>
                        ) : (
                          <div className="ti-board-strip">
                            <div className="ti-b-green" aria-hidden="true" />
                            <div className="ti-b-yt">
                              <div className="ti-b-yt-img">
                                <img src="/assets/work-board-ytmusic.png" alt="YouTube Music" />
                              </div>
                              <div className="ti-b-yt-foot">
                                <span>YouTube Music</span>
                                <img
                                  src="/assets/work-board-icon-link.svg"
                                  alt=""
                                  className="ti-icon-20 ti-invert-on-light"
                                />
                              </div>
                            </div>
                            <div className="ti-b-photo">
                              <img src="/assets/work-board-backpack.png" alt="Backpack reference" />
                            </div>
                            <div className="ti-b-quote">
                              <p>
                                Design should not dominate things, should not dominate people. It
                                should help people. That’s its role.
                              </p>
                              <img
                                src="/assets/work-board-icon-note.svg"
                                alt=""
                                className="ti-icon-16 ti-invert-on-light"
                              />
                            </div>
                            <div className="ti-b-blue" aria-hidden="true" />
                          </div>
                        )}
                      </div>

                      {!boardCleared && (
                        <div className="ti-h-scrollbar" aria-hidden="true">
                          <div className="ti-h-scrollbar-thumb" />
                        </div>
                      )}
                    </>
                  )}

                  {/* TIMER VIEW */}
                  {activeTab === 'timer' && (
                    <>
                      <div className="ti-panel-actions">
                        <button
                          type="button"
                          className="ti-pill-btn ti-pill-btn--reset"
                          onClick={() => {
                            setTimerRunning(false);
                            setSecondsLeft(selectedPreset ?? 30 * 60);
                          }}
                        >
                          <img
                            src={`/assets/taskly/reset-${iconSuffix}.svg`}
                            alt=""
                            className="ti-reset-icon"
                          />
                          <span>Reset</span>
                        </button>
                      </div>

                      <div className="ti-content ti-timer-view">
                        <div className="ti-timer-presets">
                          {TIMER_PRESETS.map((preset) => (
                            <button
                              key={preset.label}
                              type="button"
                              className={
                                selectedPreset === preset.seconds
                                  ? 'ti-chip ti-chip--active'
                                  : 'ti-chip'
                              }
                              onClick={() => {
                                setSelectedPreset(preset.seconds);
                                setSecondsLeft(preset.seconds);
                                setTimerRunning(false);
                              }}
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>

                        <div className="ti-timer-display-row">
                          <span className="ti-timer-digits">{formatHMS(secondsLeft)}</span>
                          <button
                            type="button"
                            className="ti-timer-play"
                            onClick={() => setTimerRunning((prev) => !prev)}
                            aria-label={timerRunning ? 'Pause timer' : 'Start timer'}
                          >
                            {timerRunning ? (
                              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="ti-icon-20">
                                <rect x="5" y="4" width="3.5" height="12" rx="1" />
                                <rect x="11.5" y="4" width="3.5" height="12" rx="1" />
                              </svg>
                            ) : (
                              <img src="/assets/taskly/play.svg" alt="" className="ti-icon-20" />
                            )}
                          </button>
                        </div>
                      </div>
                    </>
                  )}

                  {/* CALENDAR VIEW */}
                  {activeTab === 'calendar' && (
                    <>
                      <div className="ti-panel-actions">
                        <button
                          type="button"
                          className="ti-cal-sync-icon"
                          onClick={() => setCalendarSynced((prev) => !prev)}
                          title={calendarSynced ? 'Preview unsynced state' : 'Sync calendar'}
                          aria-label="Toggle calendar sync"
                        >
                          ◎
                        </button>
                        {!calendarSynced && (
                          <button
                            type="button"
                            className="ti-pill-btn ti-pill-btn--orange"
                            onClick={() => setCalendarSynced(true)}
                          >
                            Sync
                          </button>
                        )}
                      </div>

                      <div className="ti-content ti-calendar-view">
                        <p className="ti-cal-header">{activeCalDay.dateLabel}</p>

                        <div className="ti-cal-strip">
                          <span className="ti-cal-arrow" aria-hidden="true">‹</span>
                          <div className="ti-cal-days" role="tablist" aria-label="Week dates">
                            {CALENDAR_DAYS.map((d) => (
                              <button
                                key={d.day}
                                type="button"
                                role="tab"
                                aria-selected={selectedDay === d.day}
                                className={[
                                  'ti-cal-day',
                                  selectedDay === d.day ? 'ti-cal-day--active' : '',
                                  d.weekend ? 'ti-cal-day--weekend' : '',
                                  d.muted ? 'ti-cal-day--muted' : '',
                                ]
                                  .filter(Boolean)
                                  .join(' ')}
                                onClick={() => setSelectedDay(d.day)}
                              >
                                <span>{d.day}</span>
                                <span className="ti-cal-dots" aria-hidden="true">
                                  <i />
                                  <i />
                                  {d.events.length > 1 && <i />}
                                </span>
                              </button>
                            ))}
                          </div>
                          <span className="ti-cal-arrow" aria-hidden="true">›</span>
                        </div>

                        {calendarSynced ? (
                          <ul className="ti-cal-events">
                            {activeCalDay.events.map((ev) => (
                              <li key={ev.time + ev.title} className="ti-cal-event">
                                <span className="ti-cal-time">{ev.time}</span>
                                <span className="ti-cal-title">{ev.title}</span>
                                <span className="ti-cal-dur">{ev.duration}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <div className="ti-cal-unsynced">
                            <p className="ti-cal-unsynced-title">Sync your calendar</p>
                            <p className="ti-cal-unsynced-sub">
                              Worry not, we never store your data.
                            </p>
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {/* End of interactive views */}
                </>
              )}
            </div>

            {/* Bottom Floating Dock (exact 36px height, 12px below panel) */}
            <div className="ti-dock" role="tablist" aria-label={`Taskly ${label} dock`}>
              <div className="ti-dock-left">
                <button
                  type="button"
                  role="tab"
                  aria-selected={!showWelcome && activeTab === 'tasks'}
                  aria-label="Tasks"
                  className={!showWelcome && activeTab === 'tasks' ? 'ti-dock-btn ti-dock-btn--active' : 'ti-dock-btn'}
                  onClick={() => selectTab('tasks')}
                >
                  <img
                    src="/assets/work-board-menu-check.svg"
                    alt=""
                    className="ti-icon-20 ti-invert-on-light"
                  />
                  {!showWelcome && activeTab === 'tasks' && <span>Task</span>}
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={!showWelcome && activeTab === 'notes'}
                  aria-label="Notes"
                  className={!showWelcome && activeTab === 'notes' ? 'ti-dock-btn ti-dock-btn--active' : 'ti-dock-btn'}
                  onClick={() => selectTab('notes')}
                >
                  <img
                    src="/assets/work-board-menu-edit.svg"
                    alt=""
                    className="ti-icon-16 ti-invert-on-light"
                  />
                  {!showWelcome && activeTab === 'notes' && <span>Notes</span>}
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={!showWelcome && activeTab === 'board'}
                  aria-label="Board"
                  className={!showWelcome && activeTab === 'board' ? 'ti-dock-btn ti-dock-btn--active' : 'ti-dock-btn'}
                  onClick={() => selectTab('board')}
                >
                  <img
                    src="/assets/work-board-menu-board.svg"
                    alt=""
                    className="ti-icon-16 ti-invert-on-light"
                  />
                  {!showWelcome && activeTab === 'board' && <span>Board</span>}
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={!showWelcome && activeTab === 'timer'}
                  aria-label="Timer"
                  className={!showWelcome && activeTab === 'timer' ? 'ti-dock-btn ti-dock-btn--active' : 'ti-dock-btn'}
                  onClick={() => selectTab('timer')}
                >
                  <img
                    src="/assets/work-board-menu-timer.svg"
                    alt=""
                    className="ti-icon-20 ti-invert-on-light"
                  />
                  {!showWelcome && activeTab === 'timer' && <span>Timer</span>}
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={!showWelcome && activeTab === 'calendar'}
                  aria-label="Calendar"
                  className={!showWelcome && activeTab === 'calendar' ? 'ti-dock-btn ti-dock-btn--active' : 'ti-dock-btn'}
                  onClick={() => selectTab('calendar')}
                >
                  <img
                    src="/assets/work-board-menu-cal.svg"
                    alt=""
                    className="ti-icon-20 ti-invert-on-light"
                  />
                  {!showWelcome && activeTab === 'calendar' && <span>Calendar</span>}
                </button>
              </div>

              <button
                type="button"
                aria-label="Settings"
                aria-disabled="true"
                className="ti-dock-right"
                onClick={(e) => e.preventDefault()}
              >
                <img
                  src="/assets/work-board-menu-settings.svg"
                  alt=""
                  className="ti-icon-20 ti-invert-on-light"
                />
              </button>
            </div>
          </div>
        ) : (
          <div className="ti-hidden-hint">
            <p>Taskly is hidden in the menu bar.</p>
            <button
              type="button"
              className="ti-show-again-btn"
              onClick={() => setIsVisible(true)}
            >
              Show Taskly
            </button>
          </div>
        )}
      </div>

      <p className="ti-stage-caption">{theme === 'light' ? 'Light' : 'Dark'}</p>
    </div>
  );
}
