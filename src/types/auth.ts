export type UserRole = "driver" | "moderator" | "admin";

export interface Profile {
  id: string;
  full_name: string;
  role: UserRole;
  section_id?: string | null;
  created_at: string;
  deleted_at?: string | null;
}

export interface AuthUser {
  id: string;
  email: string;
  email_confirmed_at?: string | null;
  user_metadata?: Record<string, any>;
}

export interface AuthContextType {
  user: AuthUser | null;
  profile: Profile | null;
  role: UserRole | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

export interface AuthError {
  message: string;
  code?: string;
}

// OTP Authentication Types
export type OTPChannel = "email" | "sms";

export interface OTPSession {
  phone?: string;
  email?: string;
  channel: OTPChannel;
  expiresAt?: number;
}

// More type-safe approach:
export type SignInWithOTPInput =
  | { email: string; phone?: never; channel?: "email" }
  | { phone: string; email?: never; channel?: "sms" };

export type VerifyOTPInput =
  | { email: string; phone?: never; token: string; channel?: "email" }
  | { phone: string; email?: never; token: string; channel?: "sms" };

// Similar for SignUpWithOTPInput and ResendOTPInput
export type SignUpWithOTPInput =
  | { email: string; phone?: never; fullName: string; channel?: "email" }
  | { phone: string; email?: never; fullName: string; channel?: "sms" };

export type ResendOTPInput =
  | { email: string; phone?: never; channel?: "email" }
  | { phone: string; email?: never; channel?: "sms" };