import React, { useState } from 'react';
import { X, Upload, CalendarClock, Sparkles, Save, Image as ImageIcon } from 'lucide-react';
import { api } from '../api';
import type { ScheduleAnalysis, UserProfile } from '../types';

interface ScheduleModalProps {
  profile: UserProfile;
  geminiKey?: string;
  onClose: () => void;
  onSaveProfile: (nextProfile: UserProfile) => Promise<void>;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({
  profile,
  geminiKey,
  onClose,
  onSaveProfile,
}) => {
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(profile.hoursPerWeek || 10);
  const [scheduleNotes, setScheduleNotes] = useState<string>(profile.scheduleNotes || '');
  const [imageName, setImageName] = useState<string>(profile.scheduleImageName || '');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [analysis, setAnalysis] = useState<ScheduleAnalysis | null>(
    profile.scheduleSummary
      ? {
          usedGemini: false,
          estimatedHoursPerWeek: profile.hoursPerWeek || 10,
          recommendedSlots: [],
          summary: profile.scheduleSummary,
        }
      : null
  );
  const [analyzing, setAnalyzing] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      const res = await api.analyzeSchedule(
        {
          scheduleNotes,
          imageDataUrl: imagePreview,
          hoursPerWeek,
        },
        geminiKey
      );
      setAnalysis(res);
      setHoursPerWeek(res.estimatedHoursPerWeek);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveProfile({
        ...profile,
        hoursPerWeek,
        scheduleNotes: scheduleNotes.trim(),
        scheduleImageName: imageName,
        scheduleSummary: analysis?.summary || profile.scheduleSummary || '',
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CalendarClock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              My Schedule &amp; Roadmap Timeline Pacing
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Upload your timetable/schedule image and/or describe your weekly availability to adapt roadmap timelines.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Upload Schedule Image */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Upload Schedule / Timetable Image (Optional)
            </label>
            <label className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-dashed border-indigo-300 dark:border-indigo-500/40 bg-indigo-50/50 dark:bg-indigo-500/5 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 cursor-pointer transition">
              <div className="flex items-center gap-2.5 min-w-0">
                <Upload className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span className="text-xs text-slate-700 dark:text-slate-300 truncate">
                  {imageName ? `Selected: ${imageName}` : 'Choose schedule screenshot or photo (PNG, JPG, WebP)'}
                </span>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-300 shrink-0">
                Browse
              </span>
              <input type="file" accept="image/*" onChange={handleImagePick} className="hidden" />
            </label>

            {imagePreview && (
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mb-1.5">
                  <ImageIcon className="w-3.5 h-3.5" />
                  Schedule Preview
                </div>
                <img
                  src={imagePreview}
                  alt="Uploaded schedule preview"
                  className="max-h-44 w-full object-contain rounded-lg"
                />
              </div>
            )}
          </div>

          {/* Schedule Textbox */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Schedule &amp; Availability Notes (Textbox)
            </label>
            <textarea
              rows={3}
              value={scheduleNotes}
              onChange={(e) => setScheduleNotes(e.target.value)}
              placeholder="e.g., College classes Mon–Fri 9am to 4pm. Free evenings after 6:30pm and weekends. Can study ~10 hrs/week."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Weekly Hours Slider/Input + Analyze Button */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Available Study Hours / Week:{' '}
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">{hoursPerWeek} hrs/week</span>
              </label>
              <button
                type="button"
                disabled={analyzing || (!scheduleNotes.trim() && !imagePreview)}
                onClick={handleAnalyze}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {analyzing ? 'Analyzing...' : 'Analyze Schedule'}
              </button>
            </div>

            <input
              type="range"
              min={2}
              max={35}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>2 hrs/wk (Light)</span>
              <span>10 hrs/wk (Standard)</span>
              <span>20+ hrs/wk (Intensive)</span>
            </div>

            {analysis && (
              <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/25 text-xs space-y-1.5">
                <div className="font-bold text-indigo-800 dark:text-indigo-200">
                  {analysis.usedGemini ? 'Gemini Schedule Extraction' : 'Schedule Plan Summary'}
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{analysis.summary}</p>
                {analysis.recommendedSlots.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {analysis.recommendedSlots.map((slot) => (
                      <span
                        key={slot}
                        className="text-[11px] px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-200 font-medium"
                      >
                        {slot}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? 'Updating Timelines...' : 'Save & Adapt Roadmaps'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
