import React, { useState, useLayoutEffect } from 'react';
import { Navbar, ActiveTab } from './components/Navbar';
import { ActivityList } from './components/ActivityList';
import { ActivityDetailModal } from './components/ActivityDetailModal';
import { WorksheetsView } from './components/WorksheetsView';
import { AILabsView } from './components/AILabsView';
import { AnswerKeysView } from './components/AnswerKeysView';
import { GlossaryView } from './components/GlossaryView';
import { QuizView } from './components/QuizView';
import { LessonPlannerView } from './components/LessonPlannerView';
import { ClassroomHubView } from './components/ClassroomHubView';
import { ClassroomPresentationModal } from './components/ClassroomPresentationModal';
import { PdfViewerModal } from './components/PdfViewerModal';
import { ThemePickerModal } from './components/ThemePickerModal';
import { Activity, BOOK_METADATA } from './data/curriculumData';
import { ThemeId, applyAppTheme } from './data/themesData';
import {
  ActivityProgressRecord,
  TeachingStatus,
  loadProgressMap,
  saveProgressMap,
  loadTeachingActivityDates,
  saveTeachingActivityDates,
  recordTeachingActivityDate,
  loadAppThemeId,
  saveAppThemeId,
} from './utils/storage';
import { toLocalDateKey } from './utils/streak';
import { ExternalLink } from 'lucide-react';

// Apply persisted color theme immediately to avoid flash of default palette
applyAppTheme(loadAppThemeId());

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('curriculum');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [presentationActivity, setPresentationActivity] = useState<Activity | null>(null);
  const [pdfModalOpen, setPdfModalOpen] = useState<boolean>(false);
  const [pdfPage, setPdfPage] = useState<number>(1);
  const [themeModalOpen, setThemeModalOpen] = useState<boolean>(false);
  const [activeThemeId, setActiveThemeId] = useState<ThemeId>(() => loadAppThemeId());
  const [plannerActivityId, setPlannerActivityId] = useState<number>(1);
  const [plannerViewMode, setPlannerViewMode] = useState<'plan' | 'knowledge'>('plan');
  const [targetWorksheetId, setTargetWorksheetId] = useState<string>('1.1');
  const [worksheetsMode, setWorksheetsMode] = useState<'worksheets' | 'kits'>('worksheets');
  const [targetKitId, setTargetKitId] = useState<string | undefined>(undefined);
  const [labsMode, setLabsMode] = useState<'labs' | 'pictoblox'>('labs');
  const [targetPictoBloxProjectId, setTargetPictoBloxProjectId] = useState<string | undefined>(
    undefined
  );
  const [storageSyncVersion, setStorageSyncVersion] = useState<number>(0);
  const [progressMap, setProgressMap] = useState<Record<number, ActivityProgressRecord>>(() =>
    loadProgressMap()
  );
  const [teachingActivityDates, setTeachingActivityDates] = useState<string[]>(() =>
    loadTeachingActivityDates()
  );

  useLayoutEffect(() => {
    applyAppTheme(activeThemeId);
  }, [activeThemeId]);

  const handleSelectTheme = (themeId: ThemeId) => {
    const validId = saveAppThemeId(themeId);
    setActiveThemeId(validId);
    applyAppTheme(validId);
  };

  const handleOpenPdf = (page: number = 1) => {
    setPdfPage(page);
    setPdfModalOpen(true);
  };

  const handleGoToPlanner = (
    activityId: number,
    viewMode: 'plan' | 'knowledge' = 'plan'
  ) => {
    setPlannerActivityId(activityId);
    setPlannerViewMode(viewMode);
    setSelectedActivity(null);
    setActiveTab('planner');
  };

  const handleGoToWorksheets = (worksheetId?: string) => {
    if (worksheetId) {
      setTargetWorksheetId(worksheetId);
    }
    setWorksheetsMode('worksheets');
    setSelectedActivity(null);
    setActiveTab('worksheets');
  };

  const handleOpenUnpluggedKit = (kitId?: string) => {
    setSelectedActivity(null);
    setTargetKitId(kitId);
    setWorksheetsMode('kits');
    setActiveTab('worksheets');
  };

  const handleStartPresentation = (activity: Activity) => {
    setSelectedActivity(null);
    setPresentationActivity(activity);
  };

  const handleOpenPictoBlox = (projectId?: string) => {
    setSelectedActivity(null);
    setTargetPictoBloxProjectId(projectId);
    setLabsMode('pictoblox');
    setActiveTab('labs');
  };

  const handleDataRestored = () => {
    setProgressMap(loadProgressMap());
    setTeachingActivityDates(loadTeachingActivityDates());
    const restoredTheme = loadAppThemeId();
    setActiveThemeId(restoredTheme);
    applyAppTheme(restoredTheme);
    setStorageSyncVersion((v) => v + 1);
  };

  const logTodayStreak = () => {
    const updated = recordTeachingActivityDate(toLocalDateKey(new Date()));
    setTeachingActivityDates(updated);
  };

  const handleToggleStreakDate = (dateKey: string) => {
    setTeachingActivityDates((prev) => {
      const next = prev.includes(dateKey)
        ? prev.filter((d) => d !== dateKey)
        : [...prev, dateKey];
      return saveTeachingActivityDates(next);
    });
  };

  const handleUpdateStatus = (activityId: number, status: TeachingStatus) => {
    const todayKey = toLocalDateKey(new Date());
    setProgressMap((prev) => {
      const next = {
        ...prev,
        [activityId]: {
          ...prev[activityId],
          status,
          taughtDate:
            status === 'completed' || status === 'in_progress'
              ? prev[activityId]?.taughtDate || todayKey
              : prev[activityId]?.taughtDate,
        },
      };
      saveProgressMap(next);
      return next;
    });
    if (status === 'in_progress' || status === 'completed') {
      logTodayStreak();
    }
  };

  const handleUpdateProgress = (activityId: number, patch: Partial<ActivityProgressRecord>) => {
    const todayKey = toLocalDateKey(new Date());
    setProgressMap((prev) => {
      const existing = prev[activityId] || { status: 'not_started' as TeachingStatus };
      const mergedStatus = patch.status ?? existing.status;
      const next = {
        ...prev,
        [activityId]: {
          ...existing,
          ...patch,
          taughtDate:
            mergedStatus === 'completed' || mergedStatus === 'in_progress'
              ? patch.taughtDate || existing.taughtDate || todayKey
              : patch.taughtDate ?? existing.taughtDate,
        },
      };
      saveProgressMap(next);
      return next;
    });
    const hasMeaningfulProgress =
      patch.status === 'in_progress' ||
      patch.status === 'completed' ||
      Boolean(patch.postNoteSuccess?.trim()) ||
      Boolean(patch.postNoteIssue?.trim()) ||
      Boolean(patch.postNoteSuggestion?.trim());
    if (hasMeaningfulProgress) {
      logTodayStreak();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100/70 print:bg-white print:p-0 flex flex-col font-['Prompt',sans-serif]">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenPdf={handleOpenPdf}
        onOpenThemePicker={() => setThemeModalOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 py-8 print:p-0 print:m-0 print:max-w-none flex-1 w-full">
        {activeTab === 'curriculum' && (
          <ActivityList
            onSelectActivity={(act) => setSelectedActivity(act)}
            onOpenPdf={handleOpenPdf}
            onGoToWorksheets={handleGoToWorksheets}
            onStartPresentation={handleStartPresentation}
            progressMap={progressMap}
            onUpdateStatus={handleUpdateStatus}
          />
        )}

        {activeTab === 'worksheets' && (
          <WorksheetsView
            key={`ws-${storageSyncVersion}`}
            onOpenPdf={handleOpenPdf}
            initialWorksheetId={targetWorksheetId}
            initialMode={worksheetsMode}
            initialKitId={targetKitId}
            onModeChange={setWorksheetsMode}
            onGoToPlanner={(actId) => handleGoToPlanner(actId, 'plan')}
          />
        )}

        {activeTab === 'labs' && (
          <AILabsView
            initialMode={labsMode}
            initialPictoBloxProjectId={targetPictoBloxProjectId}
            onModeChange={setLabsMode}
            onGoToPlanner={(actId) => handleGoToPlanner(actId, 'plan')}
          />
        )}

        {activeTab === 'answers' && <AnswerKeysView />}

        {activeTab === 'glossary' && <GlossaryView />}

        {activeTab === 'quiz' && <QuizView key={`quiz-${storageSyncVersion}`} />}

        {activeTab === 'planner' && (
          <LessonPlannerView
            key={`planner-${storageSyncVersion}`}
            initialActivityId={plannerActivityId}
            initialViewMode={plannerViewMode}
            progressMap={progressMap}
            onUpdateProgress={handleUpdateProgress}
            onStartPresentation={handleStartPresentation}
          />
        )}

        {activeTab === 'classroom' && (
          <ClassroomHubView
            key={`hub-${storageSyncVersion}`}
            progressMap={progressMap}
            teachingActivityDates={teachingActivityDates}
            activeThemeId={activeThemeId}
            onDataRestored={handleDataRestored}
            onOpenPdf={handleOpenPdf}
            onOpenThemePicker={() => setThemeModalOpen(true)}
            onUpdateStatus={handleUpdateStatus}
            onGoToPlanner={handleGoToPlanner}
            onToggleStreakDate={handleToggleStreakDate}
          />
        )}
      </main>

      <ActivityDetailModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
        onOpenPdf={(page) => {
          setSelectedActivity(null);
          handleOpenPdf(page);
        }}
        onGoToPlanner={handleGoToPlanner}
        onGoToWorksheets={handleGoToWorksheets}
        onStartPresentation={handleStartPresentation}
        onOpenPictoBlox={handleOpenPictoBlox}
        onOpenUnpluggedKit={handleOpenUnpluggedKit}
      />

      <ClassroomPresentationModal
        activity={presentationActivity}
        onClose={() => setPresentationActivity(null)}
        onGoToLabs={() => {
          setLabsMode('labs');
          setActiveTab('labs');
        }}
        onGoToWorksheets={handleGoToWorksheets}
      />

      {pdfModalOpen && (
        <PdfViewerModal
          isOpen={pdfModalOpen}
          initialPage={pdfPage}
          onClose={() => setPdfModalOpen(false)}
        />
      )}

      <ThemePickerModal
        isOpen={themeModalOpen}
        activeThemeId={activeThemeId}
        onSelectTheme={handleSelectTheme}
        onClose={() => setThemeModalOpen(false)}
      />

      <footer className="print:hidden bg-white border-t border-slate-200 mt-16 py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
              AI
            </div>
            <div>
              <div className="font-semibold text-slate-800">{BOOK_METADATA.title}</div>
              <div className="text-slate-500">
                {BOOK_METADATA.publisher} · รวม 40 ชั่วโมง 15 กิจกรรม (หน้า 1–236)
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-500">
            <a
              href={BOOK_METADATA.officialResourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 flex items-center gap-1 transition"
            >
              <span>เว็บไซต์สื่อประกอบ สสวท.</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://pictoblox.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 flex items-center gap-1 transition"
            >
              <span>สื่อเสริม PictoBlox</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button onClick={() => handleOpenPdf(1)} className="hover:text-indigo-600 transition">
              เปิดไฟล์ PDF ต้นฉบับ
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
