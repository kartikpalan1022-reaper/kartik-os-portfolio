import { APPS_META } from './meta';
import ComputerApp from './ComputerApp';
import AboutApp from './AboutApp';
import ProjectsApp from './ProjectsApp';
import SkillsApp from './SkillsApp';
import ResumeApp from './ResumeApp';
import ContactApp from './ContactApp';
import GithubApp from './GithubApp';
import LeetCodeApp from './LeetCodeApp';
import LinkedInApp from './LinkedInApp';
import CameraApp from './CameraApp';
import TerminalApp from './TerminalApp';
import SettingsApp from './SettingsApp';

const COMPONENTS = {
  computer: ComputerApp,
  about: AboutApp,
  projects: ProjectsApp,
  skills: SkillsApp,
  resume: ResumeApp,
  contact: ContactApp,
  github: GithubApp,
  leetcode: LeetCodeApp,
  linkedin: LinkedInApp,
  camera: CameraApp,
  terminal: TerminalApp,
  settings: SettingsApp,
};

export const APPS = Object.fromEntries(
  Object.entries(APPS_META).map(([id, meta]) => [id, { ...meta, component: COMPONENTS[id] }])
);

export const APP_LIST = Object.values(APPS);

export const DESKTOP_ORDER = [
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
  'terminal',
];

export const TASKBAR_PINNED = ['computer', 'projects', 'terminal', 'contact', 'settings'];
