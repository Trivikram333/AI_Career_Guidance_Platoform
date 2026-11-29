import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, Sparkles, Check, Plus } from 'lucide-react';
import type { RoleCatalogItem } from '../types';

interface RoleSelectorProps {
  roles: RoleCatalogItem[];
  value: string;
  onChange: (roleTitle: string) => void;
  placeholder?: string;
  allowCustom?: boolean;
  compact?: boolean;
}

export const RoleSelector: React.FC<RoleSelectorProps> = ({
  roles,
  value,
  onChange,
  placeholder = 'Search & select a tech role...',
  allowCustom = true,
  compact = false,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return roles;
    return roles.filter(
      (r) =>
        r.roleTitle.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        (r.recommendedStack || '').toLowerCase().includes(q)
    );
  }, [roles, query]);

  const exactMatch = roles.some(
    (r) => r.roleTitle.toLowerCase() === query.trim().toLowerCase()
  );

  const handleSelect = (roleTitle: string) => {
    onChange(roleTitle);
    setOpen(false);
    setQuery('');
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between gap-2 rounded-xl border text-left transition cursor-pointer ${
          compact ? 'px-3 py-1.5 text-xs' : 'px-3 py-2.5 text-sm'
        } bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-indigo-400 dark:hover:border-indigo-500`}
      >
        <span className={`truncate ${value ? 'font-medium' : 'text-slate-400 dark:text-slate-500'}`}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute z-50 mt-1.5 w-full min-w-[280px] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden">
          <div className="p-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 14+ roles (e.g. Mobile, Security, PM)..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto p-1.5 space-y-1">
            {filtered.map((role) => {
              const selected = value.toLowerCase() === role.roleTitle.toLowerCase();
              return (
                <button
                  key={role.roleTitle}
                  type="button"
                  onClick={() => handleSelect(role.roleTitle)}
                  className={`w-full text-left px-3 py-2 rounded-xl transition flex items-start justify-between gap-2 cursor-pointer ${
                    selected
                      ? 'bg-indigo-50 dark:bg-indigo-600/20 text-indigo-950 dark:text-white'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-bold">{role.roleTitle}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">
                        {role.category}
                      </span>
                    </div>
                    {role.recommendedStack && (
                      <div className="text-[11px] text-indigo-600 dark:text-indigo-300 truncate mt-0.5 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 shrink-0" />
                        Best Stack: {role.recommendedStack}
                      </div>
                    )}
                  </div>
                  {selected && (
                    <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}

            {filtered.length === 0 && !allowCustom && (
              <div className="px-3 py-4 text-center text-xs text-slate-500">
                No matching roles found.
              </div>
            )}

            {allowCustom && query.trim() && !exactMatch && (
              <button
                type="button"
                onClick={() => handleSelect(query.trim())}
                className="w-full text-left px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-500/10 dark:hover:bg-amber-500/20 text-amber-900 dark:text-amber-200 text-xs font-semibold flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 shrink-0" />
                Use custom role: &quot;{query.trim()}&quot;
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
