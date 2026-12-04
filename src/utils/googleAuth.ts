import { getApp, getApps, initializeApp } from "firebase/app";
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User
} from "firebase/auth";
import firebaseConfig from "../../firebase-applet-config.json";

export const GOOGLE_SCOPES = [
  "https://www.googleapis.com/auth/spreadsheets",
  "https://www.googleapis.com/auth/spreadsheets.readonly",
  "https://www.googleapis.com/auth/drive.file",
  "https://www.googleapis.com/auth/drive.readonly",
  "https://www.googleapis.com/auth/drive"
];

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

function buildGoogleProvider(): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  for (const scope of GOOGLE_SCOPES) {
    provider.addScope(scope);
  }
  provider.setCustomParameters({
    prompt: "select_account"
  });
  return provider;
}

// Keep the OAuth access token strictly in memory (never localStorage/sessionStorage).
let cachedAccessToken: string | null = null;
let isSigningIn = false;

export function initGoogleAuth(
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: (user: User | null) => void
): () => void {
  return onAuthStateChanged(auth, (user) => {
    if (user && cachedAccessToken) {
      onAuthSuccess?.(user, cachedAccessToken);
      return;
    }

    if (!user) {
      cachedAccessToken = null;
      onAuthFailure?.(null);
      return;
    }

    if (!isSigningIn) {
      cachedAccessToken = null;
      onAuthFailure?.(user);
    }
  });
}

export class GoogleAuthError extends Error {
  code: string;
  hostname: string;

  constructor(code: string, message: string, hostname = "") {
    super(message);
    this.name = "GoogleAuthError";
    this.code = code;
    this.hostname = hostname;
  }
}

export async function googleSignIn(): Promise<{
  user: User;
  accessToken: string;
}> {
  isSigningIn = true;
  try {
    const provider = buildGoogleProvider();
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new GoogleAuthError(
        "auth/missing-access-token",
        "Không lấy được mã truy cập Google Sheets từ tài khoản vừa đăng nhập."
      );
    }
    cachedAccessToken = credential.accessToken;
    return {
      user: result.user,
      accessToken: cachedAccessToken
    };
  } catch (err: unknown) {
    if (err instanceof GoogleAuthError) {
      throw err;
    }
    const firebaseErr = err as { code?: string; message?: string };
    const code = firebaseErr?.code || "auth/unknown";
    const hostname =
      typeof window !== "undefined" ? window.location.hostname : "";

    if (code === "auth/unauthorized-domain") {
      throw new GoogleAuthError(
        code,
        `Tên miền hiện tại (${hostname}) chưa được cấp quyền đăng nhập Google trong cấu hình Firebase Authentication.`,
        hostname
      );
    }
    if (code === "auth/popup-blocked") {
      throw new GoogleAuthError(
        code,
        "Trình duyệt đang chặn cửa sổ bật lên (pop-up) đăng nhập Google. Vui lòng cho phép pop-up cho trang web này rồi thử lại.",
        hostname
      );
    }
    if (
      code === "auth/popup-closed-by-user" ||
      code === "auth/cancelled-popup-request"
    ) {
      throw new GoogleAuthError(
        code,
        "Bạn đã đóng cửa sổ đăng nhập Google trước khi hoàn tất.",
        hostname
      );
    }
    throw new GoogleAuthError(
      code,
      firebaseErr?.message ||
        "Đăng nhập Google không thành công. Vui lòng thử lại.",
      hostname
    );
  } finally {
    isSigningIn = false;
  }
}

export function getCachedAccessToken(): string | null {
  return cachedAccessToken;
}

export function clearCachedAccessToken(): void {
  cachedAccessToken = null;
}

export async function googleLogout(): Promise<void> {
  cachedAccessToken = null;
  await signOut(auth);
}
