import { useEffect, useRef, useState } from 'react';
import { profile, projects, skillGroups } from '../data/portfolio';
import { useWM } from '../context/WindowManager';
import { useSystem } from '../context/SystemContext';

const HELP = [
  'Commands you can run:',
  '  help              show this list',
  '  about             who I am',
  '  projects          list shipped projects',
  '  skills            list skills by group',
  '  contact           email, GitHub and LinkedIn',
  '  resume            open the resume app',
  '  github            open the GitHub app',
  '  open <app>        open an app: about, projects, skills, resume, contact, github,',
  '                    linkedin, leetcode, camera, settings',
  '  theme             switch between dark and light mode',
  '  whoami            short identity line',
  '  date              current date and time',
  '  clear             clear the screen',
  '  exit              close the terminal',
];

const BANNER = [
  'KartikOS Terminal — PowerShell style shell, portfolio edition',
  'Type "help" to see the commands.',
  '',
];

let lineId = 0;

export default function TerminalApp({ windowId }) {
  const { openApp, closeWindow } = useWM();
  const { toggleTheme } = useSystem();
  const [lines, setLines] = useState(() =>
    BANNER.map((text) => ({ id: ++lineId, kind: 'system', text }))
  );
  const [value, setValue] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const viewportRef = useRef(null);

  useEffect(() => {
    const node = viewportRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const print = (entries, kind = 'output') =>
    setLines((current) => [...current, ...entries.map((text) => ({ id: ++lineId, kind, text }))]);

  const run = (raw) => {
    const command = raw.trim();
    if (!command) return;

    print([`PS C:\\Users\\Kartik> ${command}`], 'input');
    setHistory((current) => [command, ...current]);
    setHistoryIndex(-1);

    const [name, ...rest] = command.split(/\s+/);
    const argument = rest.join(' ').toLowerCase();

    switch (name.toLowerCase()) {
      case 'help':
        print(HELP);
        break;
      case 'about':
        print([`${profile.name} — ${profile.role}`, profile.headline, '', profile.summary, '', ...profile.about]);
        break;
      case 'projects':
        print(projects.map((project) => `  ${project.name.padEnd(16)} ${project.tagline} [${project.stack.slice(0, 3).join(', ')}]`));
        break;
      case 'skills':
        print(skillGroups.map((group) => `  ${group.title.padEnd(12)} ${group.items.map((item) => item.name).join(', ')}`));
        break;
      case 'contact':
        print([
          `  Email    ${profile.email}`,
          `  GitHub   ${profile.github}`,
          `  LinkedIn ${profile.linkedin}`,
          `  Location ${profile.location}`,
        ]);
        break;
      case 'resume':
        print(['Opening the resume app…']);
        openApp('resume');
        break;
      case 'github':
        print(['Opening the GitHub app…']);
        openApp('github');
        break;
      case 'open': {
        const allowed = [
          'computer',
          'about',
          'projects',
          'skills',
          'resume',
          'contact',
          'github',
          'linkedin',
          'leetcode',
          'camera',
          'settings',
        ];
        if (allowed.includes(argument)) {
          print([`Opening ${argument}…`]);
          openApp(argument);
        } else {
          print([`No app called "${argument || 'that'}". Try: ${allowed.join(', ')}.`], 'error');
        }
        break;
      }
      case 'theme':
        toggleTheme();
        print(['Theme switched.']);
        break;
      case 'whoami':
        print([`${profile.name.toLowerCase().replace(/\s+/g, '.')} — ${profile.role} — ${profile.location}`]);
        break;
      case 'date':
        print([new Date().toString()]);
        break;
      case 'ls':
        print([
          'computer  about  projects  skills  resume  contact  github',
          'linkedin  leetcode  camera  terminal',
        ]);
        break;
      case 'clear':
        setLines([]);
        break;
      case 'exit':
        closeWindow(windowId);
        break;
      case 'sudo':
        print(['Nice try. There is nothing to install here.'], 'error');
        break;
      default:
        print([`"${name}" is not a command. Type "help" for the list.`], 'error');
    }
  };

  const onKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      run(value);
      setValue('');
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      if (next >= 0) {
        setHistoryIndex(next);
        setValue(history[next]);
      }
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setValue(next >= 0 ? history[next] : '');
    }
  };

  return (
    <div
      className="h-full cursor-text bg-[#0c0c0e] font-mono text-[12.5px] leading-relaxed text-[#d6d6d6]"
      onClick={() => inputRef.current?.focus()}
    >
      <div ref={viewportRef} className="h-full overflow-y-auto scroll-thin px-4 py-3">
        {lines.map((line) => (
          <pre
            key={line.id}
            className={`whitespace-pre-wrap break-words ${
              line.kind === 'input'
                ? 'mt-1 text-[#7fd7ff]'
                : line.kind === 'error'
                  ? 'text-[#ff8f8f]'
                  : line.kind === 'system'
                    ? 'text-[#9aa4b2]'
                    : 'text-[#d6d6d6]'
            }`}
          >
            {line.text || ' '}
          </pre>
        ))}

        <label className="mt-1 flex items-center gap-2">
          <span className="text-[#4cc2ff]">PS C:\Users\Kartik&gt;</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command"
            className="min-w-0 flex-1 bg-transparent text-[#f4f4f4] caret-[#4cc2ff] outline-none"
          />
        </label>
      </div>
    </div>
  );
}
