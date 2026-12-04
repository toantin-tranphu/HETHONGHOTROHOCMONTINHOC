import { useEffect, useState } from "react";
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
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>(() =>
    loadSubmissions()
  );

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
    setView("exam");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmitResult = (record: SubmissionRecord) => {
    const res = saveSubmission(record);
    setSubmissions(res.records);
    return { ok: res.ok, reason: res.reason };
  };

  const handleDeleteRecord = (id: string) => {
    setSubmissions(deleteSubmissionById(id));
  };

  const handleClearSavedData = () => {
    setSubmissions(clearAllSubmissions());
    setGateError("Đã xóa toàn bộ dữ liệu đã lưu trên thiết bị.");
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
            onClearSavedData={handleClearSavedData}
            onOpenLedger={() => handleNavigate("ledger")}
          />
        )}

        {view === "exam" && activeLesson && selectedGrade && (
          <ExamWorkspace
            key={`${activeLesson.id}-${selectedStudent}`}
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
            onSubmitResult={handleSubmitResult}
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
            onGoogleSignIn={handleGoogleSignIn}
            onGoogleLogout={handleGoogleLogout}
            onGoogleTokenExpired={handleGoogleTokenExpired}
            onExportCsv={() => exportSubmissionsCsv(submissions)}
            onDeleteRecord={handleDeleteRecord}
            onClearAll={handleClearSavedData}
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
