import defaultUsers from "../data/users.json";
import type {
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  LoginResponse,
  LogoutResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
} from "../types/auth";

const USERS_STORAGE_KEY = "foodie_users";
const CURRENT_USER_KEY = "foodie_current_user";
const PENDING_OTP_KEY = "foodie_pending_otp";

interface StoredUser {
  id: number;
  name: string;
  mobile: string;
  email: string;
  dob: string;
  otp?: string;
}

const getStoredUsers = (): StoredUser[] => {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // ignore storage errors
  }
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(defaultUsers));
  return defaultUsers as StoredUser[];
};

const saveStoredUsers = (users: StoredUser[]) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
};

export const registerUser = async (
  data: RegisterRequest
): Promise<RegisterResponse> => {
  const users = getStoredUsers();
  const normalizedEmail = data.email.trim().toLowerCase();

  let user = users.find((u) => u.email.toLowerCase() === normalizedEmail);
  const generatedOtp = 123456;

  if (user) {
    user = { ...user, ...data, email: normalizedEmail };
    saveStoredUsers(
      users.map((u) => (u.email.toLowerCase() === normalizedEmail ? user! : u))
    );
  } else {
    user = {
      id: Date.now(),
      name: data.name,
      mobile: data.mobile,
      email: normalizedEmail,
      dob: data.dob,
      otp: String(generatedOtp),
    };
    saveStoredUsers([...users, user]);
  }

  localStorage.setItem(
    PENDING_OTP_KEY,
    JSON.stringify({ email: normalizedEmail, otp: String(generatedOtp) })
  );

  return {
    success: true,
    data: {
      id: user.id,
      name: user.name,
      mobile: user.mobile,
      email: user.email,
      dob: user.dob,
      otp: generatedOtp,
    },
  };
};

export const loginUser = async (
  data: LoginRequest
): Promise<LoginResponse> => {
  const users = getStoredUsers();
  const normalizedEmail = data.email.trim().toLowerCase();
  let user = users.find((u) => u.email.toLowerCase() === normalizedEmail);

  // Auto-create a frontend session user if not yet registered so any email works seamlessly
  if (!user) {
    const nameFromEmail = normalizedEmail.split("@")[0] || "Foodie Guest";
    user = {
      id: Date.now(),
      name: nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1),
      mobile: "9876543210",
      email: normalizedEmail,
      dob: "2000-01-01",
      otp: "123456",
    };
    saveStoredUsers([...users, user]);
  }

  localStorage.setItem(
    PENDING_OTP_KEY,
    JSON.stringify({ email: normalizedEmail, otp: "123456" })
  );

  return {
    success: true,
    message: "OTP sent successfully (use any 6 digits, e.g. 123456).",
    data: {
      id: user.id,
      name: user.name,
      mobile: user.mobile,
      email: user.email,
      dob: user.dob,
    },
  };
};

export const verifyOtp = async (
  data: VerifyOtpRequest
): Promise<VerifyOtpResponse> => {
  const users = getStoredUsers();
  const normalizedEmail = data.email.trim().toLowerCase();

  if (!/^\d{6}$/.test(data.otp)) {
    return {
      success: false,
      message: "Please enter a valid 6-digit OTP.",
    };
  }

  let user = users.find((u) => u.email.toLowerCase() === normalizedEmail);
  if (!user) {
    user = {
      id: Date.now(),
      name: normalizedEmail.split("@")[0] || "Foodie Guest",
      mobile: "9876543210",
      email: normalizedEmail,
      dob: "2000-01-01",
    };
    saveStoredUsers([...users, user]);
  }

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  localStorage.removeItem(PENDING_OTP_KEY);
  window.dispatchEvent(new Event("foodie-auth-changed"));

  return {
    success: true,
    message: "OTP verified successfully.",
    data: {
      id: user.id,
      email: user.email,
    },
  };
};

export const logout = async (): Promise<LogoutResponse> => {
  localStorage.removeItem(CURRENT_USER_KEY);
  window.dispatchEvent(new Event("foodie-auth-changed"));
  return {
    success: true,
    message: "Logged out successfully.",
  };
};
