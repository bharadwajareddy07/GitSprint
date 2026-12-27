// components/panels/Terminal/Terminal.tsx — Interactive Git terminal with history, clear, shortcuts, and suggestions

import { useState, useCallback } from 'react';
import { Terminal as TerminalIcon, Eraser } from 'lucide-react';

import type { TerminalLine } from '@/hooks/useGitEngine';
import { useTerminal } from '@/hooks/useTerminal';
import { TerminalInput } from './TerminalInput';
import { TerminalOutput } from './TerminalOutput';

interface TerminalProps {
  lines: TerminalLine[];
  onExecute: (input: string) => void;
  onClear?: () => void;
  suggestions?: string[];
  className?: string;
}

const MIN_HEIGHT = 160;
const MAX_HEIGHT = 560;
const DEFAULT_HEIGHT = 250;

const DEFAULT_SUGGESTIONS = [
  'git status',
  'git add .',
  'git commit -m "Update"',
  'git log --oneline',
];

export function Terminal({
  lines,
  onExecute,
  onClear,
  suggestions = DEFAULT_SUGGESTIONS,
  className,
}: TerminalProps) {
  const { input, setInput, handleKeyDown } = useTerminal(onExecute);
  const [height, setHeight] = useState(DEFAULT_HEIGHT);

  const handleDragStart = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const startY = e.clientY;
      const startHeight = height;

      const onMove = (moveEvent: MouseEvent) => {
        const delta = startY - moveEvent.clientY;
        const newHeight = Math.min(
          MAX_HEIGHT,
          Math.max(MIN_HEIGHT, startHeight + delta),
        );
        setHeight(newHeight);
      };

      const onUp = () => {
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
      };

      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    },
    [height],
  );

  const onInputKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        onClear?.();
        return;
      }
      handleKeyDown(e);
    },
    [handleKeyDown, onClear],
  );

  return (
    <div
      className={`flex flex-col bg-panel-950 border-t border-panel-700 relative ${className ?? ''}`}
      style={className ? undefined : { height }}
    >
      {/* Drag handle (when height-controlled) */}
      {!className && (
        <div
          onMouseDown={handleDragStart}
          className="hidden lg:flex absolute -top-1 left-0 right-0 h-2 cursor-ns-resize z-10 group items-center justify-center"
        >
          <div className="w-12 h-0.5 rounded-full bg-panel-600 group-hover:bg-accent-500 transition-colors" />
        </div>
      )}

      {/* Terminal toolbar */}
      <div className="px-3 py-1.5 bg-panel-900 border-b border-panel-700 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-3.5 h-3.5 text-accent-500" />
          <span className="text-[11px] font-medium text-panel-400">
            Terminal
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {suggestions.slice(0, 4).map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => setInput(cmd)}
              className="hidden sm:inline-flex text-[11px] font-mono px-1.5 py-0.5 rounded bg-panel-800 hover:bg-panel-750 border border-panel-700 text-panel-400 hover:text-panel-100 transition-colors"
              title={`Fill "${cmd}"`}
            >
              {cmd}
            </button>
          ))}
          {onClear && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-panel-800 hover:bg-panel-750 border border-panel-700 text-panel-400 hover:text-panel-100 transition-colors"
              title="Clear terminal (Ctrl+L)"
            >
              <Eraser className="w-3 h-3" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      <TerminalOutput lines={lines} />
      <TerminalInput
        value={input}
        onChange={setInput}
        onKeyDown={onInputKeyDown}
      />
    </div>
  );
}
