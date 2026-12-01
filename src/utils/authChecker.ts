export interface User {
  id: number;
  name?: string;
  mobile?: string;
  email: string;
  dob?: string;
}

const CURRENT_USER_KEY = "foodie_current_user";

const authChecker = async (): Promise<User | null> => {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
};

export default authChecker;
