import { supabase } from "../lib/supabaseClient";

export class AuthService {
    static async signInWithEmail(email: string, password: string) {
        try {
            if (!email || !password) {
                return {
                    success: false,
                    error: {
                        message: "Email and password are required."
                    }
                }
            }
            const {error} = await supabase.auth.signInWithPassword({email, password});
            if (error) {
                return {
                    success: false,
                    error: {
                        message: error.message
                    }
                }
            }
            return {
                success: true
            }
        } catch (error) {
            return {
                success: false,
                error: {
                    message: "An error occurred while signing in."
                }
            }
        }
    }

    static async signUpWithEmail(email: string, password: string, name: string) {
        try {
            if (!email || !password || !name) { 
                return {
                    success: false,
                    error: {
                        message: "Email, password and name are required."
                    }
                }
            }
            const {error} = await supabase.auth.signUp({email, password, options: {data: {full_name: name}}});
            if (error) {
                return {
                    success: false,
                    error: {
                        message: error.message
                    }
                }
            }
            return {
                success: true
            }
        } catch (error) {
            return {
                success: false,
                error: {
                    message: "An error occurred while signing up."
                }
            }
        }
    }

    static async signOut() {
        try {
            const {error} = await supabase.auth.signOut();
            if (error) {
                return {
                    success: false,
                    error: {
                        message: error.message
                    }
                }
            }
            return {
                success: true
            }
        } catch (error) {
            return {
                success: false,
                error: {
                    message: "An error occurred while signing out."
                }
            }
        }
    }

    static async getCurrentUser() {
        try {
            const data = await supabase.auth.getUser();
            if (data.error) {
                return {
                    success: false,
                    error: {
                        message: data.error.message
                    }
                }
            }
            return {
                success: true,
                user: data.data.user
            }
        } catch (error) {
            return {
                success: false,
                error: {
                    message: "An error occurred while fetching the current user."
                }
            }
        }
    }










    // static async signInWithOtp(phone: string) {
    //     try {
    //         if (!phone) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: "Phone number is required"
    //                 }
    //             }
    //         }
    //         const {error} = await supabase.auth.signInWithOtp({ phone });
    //         if (error) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: error.message
    //                 }
    //             }
    //         }
    //         return {
    //             success: true
    //         }
    //     } catch (error) {
    //         return {
    //             success: false,
    //             error: {
    //                 message: "An error occurred while sending the OTP."
    //             }
    //         }
            
    //     }
    // }

    // static async signUpWithOtp(phone: string, name: string) {
    //     try {
    //         if (!phone || !name) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: "Phone number and name are required"
    //                 }
    //             }
    //         }
    //         const {error} = await supabase.auth.signInWithOtp({phone, options: {data: {name: name, phone: phone}}});
    //         if (error) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: error.message
    //                 }
    //             }
    //         }
    //         return {
    //             success: true
    //         }
    //     } catch (error) {
    //         return {
    //             success: false,
    //             error: {
    //                 message: "An error occured while sending tthe OTP."
    //             }
    //         }
    //     }
    // }

    // static async verifyOtp(phone: string, token: string) {
    //     try {
    //         if (!phone || !token) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: "Phone number and token are required"
    //                 }
    //             }
    //         }

    //         if (token.length !== 6) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: "Invalid OTP format"
    //                 }
    //             }
    //         }
    //         const {error} = await supabase.auth.verifyOtp({phone, token , type: "sms"});
    //         if (error) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: error.message
    //                 }
    //             }
    //         }
    //         return {
    //             success: true
    //         }
    //     } catch (error) {
    //         return {
    //             success: false,
    //             error: {
    //                 message: "An error occurred while verifying the OTP."
    //             }
    //         }
    //     }
    // }

    // static async signOut() {
    //     try {
    //         const {error} = await supabase.auth.signOut();
    //         if (error) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: error.message
    //                 }
    //             }
    //         }
    //         return {
    //             success: true
    //         }
    //     } catch (error) {
    //         return {
    //             success: false,
    //             error: {
    //                 message: "An error occurred while signing out."
    //             }
    //         }
    //     }
    // }

    // static async updatePhoneNumber(newPhone: string) {
    //     try {
    //         if (!newPhone) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: "New phone number is required"
    //                 }
    //             }
    //         }
    //         const {error} = await supabase.auth.updateUser({phone: newPhone});
    //         if (error) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: error.message
    //                 }
    //             }
    //         }
    //         return {
    //             success: true
    //         }
    //     } catch (error) {
    //         return {
    //             success: false,
    //             error: {
    //                 message: "An error occurred while updating the phone number."
    //             }
    //         }
    //     }
    // }

    // static async verifyPhoneChange(phone: string, token: string) {
    //     try {
    //         if (!phone || !token) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: "Phone number and token are required"
    //                 }
    //             }
    //         }
    //         if (token.length !== 6) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: "Invalid OTP format"
    //                 }
    //             }
    //         }
    //         const {error} = await supabase.auth.verifyOtp({phone, token, type: "phone_change"});
    //         if (error) {
    //             return {
    //                 success: false,
    //                 error: {
    //                     message: error.message
    //                 }
    //             }
    //         }
    //         return {
    //             success: true
    //         }
    //     } catch (error) {
    //         return {
    //             success: false,
    //             error: {
    //                 message: "An error occurred while verifying the phone number change."
    //             }
    //         }
    //     }
    // }

    // static async resendPhoneChange(phone: string) {
    //     const {error} = await supabase.auth.resend({type: "phone_change", phone});
    //     return error ? {
    //         success: false,
    //         error: {
    //             message: error.message
    //         }
    //     } : {
    //         success: true
    //     }
    // }
}