import {
  ArrowDownWideNarrow,
  Braces,
  Database,
  GitBranch,
  GitFork,
  Hash,
  Link2,
  List,
  Network,
  Quote,
  Search,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Boxes,
} from "lucide-react";
import { FaAws } from "react-icons/fa6";
import {
  SiCplusplus,
  SiDocker,
  SiFastapi,
  SiGithubactions,
  SiGit,
  SiGrafana,
  SiLinux,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPrometheus,
  SiPytest,
  SiPython,
  SiReact,
  SiRedis,
} from "react-icons/si";
import type { IconType } from "react-icons";

const brandIcons: Record<string, IconType> = {
  cplusplus: SiCplusplus,
  python: SiPython,
  fastapi: SiFastapi,
  nodejs: SiNodedotjs,
  react: SiReact,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  redis: SiRedis,
  aws: FaAws,
  docker: SiDocker,
  linux: SiLinux,
  git: SiGit,
  githubactions: SiGithubactions,
  pytest: SiPytest,
  prometheus: SiPrometheus,
  grafana: SiGrafana,
};

const conceptIcons: Record<string, IconType> = {
  sql: Database,
  api: Server,
  cicd: GitBranch,
  genai: Sparkles,
  agentic: Workflow,
  crewai: Boxes,
  oop: Boxes,
  dbms: Database,
  os: Terminal,
  network: Network,
  array: List,
  string: Quote,
  link: Link2,
  tree: GitFork,
  hash: Hash,
  search: Search,
  sort: ArrowDownWideNarrow,
  dsa: Braces,
};

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const Icon = brandIcons[name] ?? conceptIcons[name] ?? Terminal;
  return <Icon className={className ?? "h-4 w-4"} aria-hidden="true" />;
}
