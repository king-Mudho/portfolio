import { ArrowUpRight, Github, Lock } from 'lucide-react';
import type { Project } from '../data/content';

export default function ProjectLinks({ p, size = 'sm' }: { p: Project; size?: 'sm' | 'md' }) {
  const cls = size === 'md' ? 'btn-ghost' : 'btn-ghost !px-3.5 !py-2 text-xs';
  return (
    <div className="flex flex-wrap gap-2">
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener noreferrer" className={size === 'md' ? 'btn-primary' : 'btn-primary !px-3.5 !py-2 text-xs'}>
          Live site <ArrowUpRight size={14} />
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noopener noreferrer" className={cls}>
          <Github size={14} /> Code
        </a>
      )}
      {p.isPrivate && (
        <span className={`${cls} cursor-default text-muted hover:!bg-transparent`}>
          <Lock size={13} /> Private repository
        </span>
      )}
    </div>
  );
}
