import { useEffect, useMemo, useState } from "react";
import type { User } from "firebase/auth";
import { TopBar, type AppView } from "./components/TopBar";
import { StudentGate } from "./components/StudentGate";
import { ExamWorkspace } from "./components/ExamWorkspace";
import { SubmissionsLedger } from "./components/SubmissionsLedger";
import { LESSON_MAP, prepareExamLesson } from "./data/lessons";
import {
  clearAllSubmissions,
  deleteSubmissionById,
  exportSubmissionsCsv,
  loadSubmissions,
  saveSubmission
} from "./utils/storage";
import {
  clearCachedAccessToken,
  getCachedAccessToken,
  GoogleAuthError,
  googleLogout,
  googleSignIn,
  initGoogleAuth
} from "./utils/googleAuth";
import {
  checkIsTeacherAdmin,
  clearSubmissionsFromFirestore,
  deleteSubmissionFromFirestore,
  saveSubmissionToFirestore,
  subscribeSubmissionsFromFirestore
} from "./utils/firestoreSubmissions";
import type { GradeKey, LessonDefinition, SubmissionRecord } from "./types/curriculum";

export default function App() {
  const [view, setView] = useState<AppView>("gate");
  const [selectedGrade, setSelectedGrade] = useState<GradeKey | "">("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedLessonId, setSelectedLessonId] = useState("");
  const [assessmentPassword, setAssessmentPassword] = useState("");
  const [gateError, setGateError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [activeLesson, setActiveLesson] = useState<LessonDefinition | null>(null);
  const [examSessionId, setExamSessionId] = useState(0);
  const [localSubmissions, setLocalSubmissions] = useState<SubmissionRecord[]>(() =>
    loadSubmissions()
  );
  const [cloudSubmissions, setCloudSubmissions] = useState<SubmissionRecord[]>([]);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [isLoadingCloud, setIsLoadingCloud] = useState(false);
  const [cloudSyncError, setCloudSyncError] = useState("");

  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [googleAccessToken, setGoogleAccessToken] = useState<string | null>(() =>
    getCachedAccessToken()
  );
  const [isSigningInGoogle, setIsSigningInGoogle] = useState(false);
  const [googleAuthError, setGoogleAuthError] = useState("");
  const [unauthorizedDomain, setUnauthorizedDomain] = useState("");

  useEffect(() => {
    const unsubscribe = initGoogleAuth(
      (user, token) => {
        setGoogleUser(user);
        setGoogleAccessToken(token);
        setGoogleAuthError("");
        setUnauthorizedDomain("");
      },
      (user) => {
        setGoogleUser(user);
        setGoogleAccessToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!googleUser) {
      setCloudSubmissions([]);
      setIsAdminUser(false);
      setIsLoadingCloud(false);
      setCloudSyncError("");
      return;
    }

    let cancelled = false;
    let unsubscribeSnapshot: (() => void) | null = null;
    setIsLoadingCloud(true);
    setCloudSyncError("");

    void (async () => {
      const admin = await checkIsTeacherAdmin(googleUser);
      if (cancelled) return;
      setIsAdminUser(admin);

      unsubscribeSnapshot = subscribeSubmissionsFromFirestore(
        googleUser,
        admin,
        (records) => {
          if (cancelled) return;
          setCloudSubmissions(records);
          setIsLoadingCloud(false);
          setCloudSyncError("");
        },
        (err) => {
          if (cancelled) return;
          setIsLoadingCloud(false);
          setCloudSyncError(
            err.message.includes("Missing or insufficient permissions")
              ? "Tài khoản hiện tại chưa được cấp quyền xem toàn bộ kết quả trên máy chủ."
              : "Không thể tải dữ liệu trực tuyến từ máy chủ. Vui lòng kiểm tra kết nối mạng."
          );
        }
      );
    })();

    return () => {
      cancelled = true;
      unsubscribeSnapshot?.();
    };
  }, [googleUser]);

  const submissions = useMemo(() => {
    const map = new Map<string, SubmissionRecord>();
    for (const item of cloudSubmissions) {
      map.set(item.id, item);
    }
    for (const item of localSubmissions) {
      if (!map.has(item.id)) {
        map.set(item.id, item);
      }
    }
    return [...map.values()].sort(
      (a, b) =>
        new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime()
    );
  }, [cloudSubmissions, localSubmissions]);

  const handleGoogleSignIn = async () => {
    setGoogleAuthError("");
    setUnauthorizedDomain("");
    setIsSigningInGoogle(true);
    try {
      const res = await googleSignIn();
      setGoogleUser(res.user);
      setGoogleAccessToken(res.accessToken);
    } catch (err) {
      if (err instanceof GoogleAuthError && err.code === "auth/unauthorized-domain") {
        setUnauthorizedDomain(err.hostname);
      }
      const msg =
        err instanceof Error
          ? err.message
          : "Đăng nhập Google không thành công. Vui lòng thử lại.";
      setGoogleAuthError(msg);
    } finally {
      setIsSigningInGoogle(false);
    }
  };

  const handleGoogleLogout = async () => {
    setGoogleAuthError("");
    try {
      await googleLogout();
      setGoogleUser(null);
      setGoogleAccessToken(null);
      setCloudSubmissions([]);
      setIsAdminUser(false);
    } catch {
      setGoogleAuthError("Không thể đăng xuất tài khoản Google lúc này.");
    }
  };

  const handleGoogleTokenExpired = () => {
    clearCachedAccessToken();
    setGoogleAccessToken(null);
    setGoogleAuthError(
      "Phiên cấp quyền Google đã hết hạn. Vui lòng bấm Kết nối lại với Google."
    );
  };

  const handleSelectGrade = (grade: GradeKey | "") => {
    setSelectedGrade(grade);
    setSelectedClass("");
    setSelectedStudent("");
    setSelectedLessonId("");
    setAssessmentPassword("");
    setGateError("");
    setPasswordError("");
  };

  const handleSelectClass = (className: string) => {
    setSelectedClass(className);
    setSelectedStudent("");
    setGateError("");
  };

  const handleSelectStudent = (studentName: string) => {
    setSelectedStudent(studentName);
    setGateError("");
  };

  const handleSelectLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    setAssessmentPassword("");
    setGateError("");
    setPasswordError("");
  };

  const handleStartExam = () => {
    setGateError("");
    setPasswordError("");

    if (!selectedGrade || !selectedClass || !selectedStudent) {
      setGateError("Vui lòng chọn đầy đủ khối, lớp và họ tên học sinh.");
      return;
    }

    if (!selectedLessonId) {
      setGateError("Vui lòng chọn một bài học hoặc bài kiểm tra để bắt đầu.");
      return;
    }

    const lessonMeta = LESSON_MAP[selectedLessonId];
    if (!lessonMeta) {
      setGateError("Không tìm thấy dữ liệu bài học đã chọn.");
      return;
    }

    if (
      lessonMeta.isAssessment &&
      lessonMeta.assessmentPassword &&
      assessmentPassword.trim() !== lessonMeta.assessmentPassword
    ) {
      setPasswordError("Mật khẩu mở đề chưa chính xác. Vui lòng kiểm tra lại.");
      return;
    }

    const prepared = prepareExamLesson(selectedLessonId);
    setActiveLesson(prepared);
    setExamSessionId((prev) => prev + 1);
    setView("exam");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleResetExam = () => {
    if (!activeLesson) return;
    const prepared = prepareExamLesson(activeLesson.id);
    setActiveLesson(prepared);
    setExamSessionId((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmitResult = async (
    record: SubmissionRecord
  ): Promise<{ ok: boolean; cloudSaved: boolean; reason?: string }> => {
    const res = saveSubmission(record);
    setLocalSubmissions(res.records);

    try {
      await saveSubmissionToFirestore(record);
      return { ok: true, cloudSaved: true };
    } catch {
      return {
        ok: res.ok,
        cloudSaved: false,
        reason: res.ok
          ? "Đã lưu trên thiết bị, nhưng chưa đồng bộ được lên máy chủ trực tuyến. Vui lòng kiểm tra mạng và bấm Gửi lại."
          : res.reason || "Không thể lưu kết quả."
      };
    }
  };

  const handleRetryCloudSave = async (
    record: SubmissionRecord
  ): Promise<boolean> => {
    try {
      await saveSubmissionToFirestore(record);
      return true;
    } catch {
      return false;
    }
  };

  const handleDeleteRecord = async (id: string) => {
    setLocalSubmissions(deleteSubmissionById(id));
    if (isAdminUser) {
      try {
        await deleteSubmissionFromFirestore(id);
      } catch {
        setCloudSyncError("Không thể xóa bản ghi này trên máy chủ.");
      }
    }
  };

  const handleClearSavedData = async () => {
    const cloudIds = cloudSubmissions.map((item) => item.id);
    setLocalSubmissions(clearAllSubmissions());
    if (isAdminUser && cloudIds.length > 0) {
      try {
        await clearSubmissionsFromFirestore(cloudIds);
      } catch {
        setCloudSyncError("Không thể xóa toàn bộ dữ liệu trên máy chủ.");
      }
    }
    setGateError("Đã xóa dữ liệu bài làm đã lưu.");
  };

  const handleNavigate = (target: AppView) => {
    setGateError("");
    setView(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleTopBarAction = () => {
    if (view === "gate") {
      handleStartExam();
    } else if (view === "exam") {
      handleNavigate("gate");
    } else {
      exportSubmissionsCsv(submissions);
    }
  };

  const canStartExam = Boolean(
    selectedGrade && selectedClass && selectedStudent && selectedLessonId
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#132A20]">
      <TopBar
        currentView={view}
        submissionCount={submissions.length}
        canStartExam={canStartExam}
        onNavigate={handleNavigate}
        onPrimaryAction={handleTopBarAction}
      />

      <main className="flex-1">
        {view === "gate" && (
          <StudentGate
            selectedGrade={selectedGrade}
            selectedClass={selectedClass}
            selectedStudent={selectedStudent}
            selectedLessonId={selectedLessonId}
            assessmentPassword={assessmentPassword}
            gateError={gateError}
            passwordError={passwordError}
            submissionCount={submissions.length}
            googleEmail={googleUser?.email || null}
            isGoogleConnected={Boolean(googleUser && googleAccessToken)}
            onSelectGrade={handleSelectGrade}
            onSelectClass={handleSelectClass}
            onSelectStudent={handleSelectStudent}
            onSelectLesson={handleSelectLesson}
            onPasswordChange={(val) => {
              setAssessmentPassword(val);
              setPasswordError("");
            }}
            onStartExam={handleStartExam}
            onClearSavedData={() => void handleClearSavedData()}
            onOpenLedger={() => handleNavigate("ledger")}
          />
        )}

        {view === "exam" && activeLesson && selectedGrade && (
          <ExamWorkspace
            key={`${activeLesson.id}-${selectedStudent}-${examSessionId}`}
            lesson={activeLesson}
            grade={selectedGrade}
            studentClass={selectedClass}
            studentName={selectedStudent}
            allSubmissions={submissions}
            googleUser={googleUser}
            googleAccessToken={googleAccessToken}
            isSigningInGoogle={isSigningInGoogle}
            googleAuthError={googleAuthError}
            unauthorizedDomain={unauthorizedDomain}
            onGoogleSignIn={handleGoogleSignIn}
            onGoogleLogout={handleGoogleLogout}
            onGoogleTokenExpired={handleGoogleTokenExpired}
            onBackToGate={() => handleNavigate("gate")}
            onResetExam={handleResetExam}
            onSubmitResult={handleSubmitResult}
            onRetryCloudSave={handleRetryCloudSave}
          />
        )}

        {view === "ledger" && (
          <SubmissionsLedger
            records={submissions}
            googleUser={googleUser}
            googleAccessToken={googleAccessToken}
            isSigningInGoogle={isSigningInGoogle}
            googleAuthError={googleAuthError}
            unauthorizedDomain={unauthorizedDomain}
            isAdminUser={isAdminUser}
            isLoadingCloud={isLoadingCloud}
            cloudSyncError={cloudSyncError}
            onGoogleSignIn={handleGoogleSignIn}
            onGoogleLogout={handleGoogleLogout}
            onGoogleTokenExpired={handleGoogleTokenExpired}
            onExportCsv={() => exportSubmissionsCsv(submissions)}
            onDeleteRecord={(id) => void handleDeleteRecord(id)}
            onClearAll={() => void handleClearSavedData()}
            onBackToGate={() => handleNavigate("gate")}
          />
        )}
      </main>

      <footer className="border-t border-[#DCE5DF] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-2 px-4 py-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:px-6">
          <span>Hệ Thống Hỗ Trợ Môn Tin Học · Trường THPT Trần Phú</span>
          <span className="font-medium text-[#143D2B]">
            Giáng Sinh An Lành · Ôn tập kiến thức và đánh giá thường xuyên Khối 10, 11, 12
          </span>
        </div>
      </footer>
    </div>
  );
}
