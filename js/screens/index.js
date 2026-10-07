import { Home, System, FileView, Changes } from './overview.js';
import { Runs } from './runs.js';
import { Literature, Survey, Downloads } from './lit.js';
import { Projects, Project } from './project.js';
import { Forest, Forest3D, Forest2D } from './forest.js';
import { Papers } from './papers.js';
import { Panorama } from './panorama.js';
import { Board, Events } from './flow.js';
import { Agents } from './agents.js';
import { Playbook } from './playbook.js';
import { Usage } from './usage.js';
import { Ideas } from './ideas.js';
import { LitForest } from './litforest.js';
import { Deadlines } from './deadlines.js';

export const SCREENS = {
  home: Home,
  literature: Literature, survey: Survey, downloads: Downloads,
  projects: Projects, project: Project, forest: Forest, papers: Papers, panorama: Panorama, forest3d: Forest3D, forest2d: Forest2D, board: Board, events: Events,
  agents: Agents, playbook: Playbook, usage: Usage, ideas: Ideas, litforest: LitForest, deadlines: Deadlines, system: System, runs: Runs, changes: Changes, file: FileView,
};
