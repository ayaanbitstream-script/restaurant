export interface RegisterRequest {
  name: string
  mobile: string
  email: string
  dob: string
}

export interface RegisterData {
  id: number
  name: string
  mobile: string
  email: string
  dob: string
  otp: number
}

export interface RegisterResponse {
  success: boolean
  data: RegisterData
}



export interface LoginRequest {
  email: string
}

export interface LoginData {
  id: number
  name: string
  mobile: string
  email: string
  dob: string
}

export interface LoginResponse {
  success: boolean
  message: string
  data: LoginData
}



export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface VerifyOtpResponse {
  success: boolean;
  message: string;
  data?: {
    id: number;
    email: string;
  };
}

export interface LogoutResponse{
  success: boolean
  message: string
}
