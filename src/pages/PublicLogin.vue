<template>
    <div class="login-page" :class="{ dark: isDark }">
        <div class="bg-mesh" aria-hidden="true">
            <div class="mesh-orb orb-1"></div>
            <div class="mesh-orb orb-2"></div>
        </div>

        <div class="login-container">
            <router-link to="/" class="back-home">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5m7-7-7 7 7 7"/></svg>
                Back to home
            </router-link>

            <div class="login-card">
                <div class="login-header">
                    <img src="/icon.svg" width="48" height="48" alt="Logo" />
                    <h1>Welcome back</h1>
                    <p>Sign in to your monitoring dashboard</p>
                </div>

                <!-- Google OAuth -->
                <a href="/auth/google" class="google-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                    Continue with Google
                </a>

                <div class="divider"><span>or</span></div>

                <!-- Tab Switcher -->
                <div class="auth-tabs">
                    <button class="tab-btn" :class="{ active: authMode === 'otp' }" @click="authMode = 'otp'">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                        Email Code
                    </button>
                    <button class="tab-btn" :class="{ active: authMode === 'password' }" @click="authMode = 'password'">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        Password
                    </button>
                </div>

                <!-- Alerts -->
                <div v-if="errorMessage" class="alert alert-error">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>
                    {{ errorMessage }}
                </div>
                <div v-if="successMessage" class="alert alert-success">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>
                    {{ successMessage }}
                </div>

                <!-- OTP Mode -->
                <div v-if="authMode === 'otp'">
                    <!-- Step 1: Request OTP -->
                    <form v-if="otpStep === 1" @submit.prevent="sendOtp" class="login-form">
                        <div class="field">
                            <label>Email address</label>
                            <div class="input-wrap">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                                <input v-model="email" type="email" placeholder="you@example.com" required :disabled="loading" autofocus />
                            </div>
                            <span class="field-hint">We'll send a 6-digit verification code</span>
                        </div>
                        <button type="submit" class="btn-primary" :disabled="loading">
                            <span v-if="loading" class="spinner"></span>
                            <template v-else>Send Verification Code</template>
                        </button>
                    </form>

                    <!-- Step 2: Verify OTP -->
                    <form v-else-if="otpStep === 2" @submit.prevent="verifyOtp" class="login-form">
                        <div class="otp-info">
                            <span>Sent to <strong>{{ email }}</strong></span>
                            <button type="button" class="link-btn" @click="otpStep = 1">Change</button>
                        </div>
                        <div class="field">
                            <label>6-digit code</label>
                            <div class="input-wrap">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                                <input v-model="otpCode" type="text" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" placeholder="000000" required :disabled="loading" autofocus class="otp-input" />
                            </div>
                        </div>
                        <button type="submit" class="btn-primary" :disabled="loading">
                            <span v-if="loading" class="spinner"></span>
                            <template v-else>Verify & Sign In</template>
                        </button>
                        <div class="resend-row">
                            <button type="button" class="link-btn" @click="resendOtp" :disabled="resendCooldown > 0">
                                {{ resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend code' }}
                            </button>
                        </div>
                    </form>
                </div>

                <!-- Password Mode -->
                <form v-else @submit.prevent="loginWithPassword" class="login-form">
                    <div class="field">
                        <label>Email address</label>
                        <div class="input-wrap">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                            <input v-model="email" type="email" placeholder="you@example.com" required :disabled="loading" />
                        </div>
                    </div>
                    <div class="field">
                        <label>Password</label>
                        <div class="input-wrap">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                            <input v-model="password" type="password" placeholder="Enter password" required :disabled="loading" />
                        </div>
                    </div>
                    <button type="submit" class="btn-primary" :disabled="loading">
                        <span v-if="loading" class="spinner"></span>
                        <template v-else>Sign In</template>
                    </button>
                </form>
            </div>

            <p class="login-footer">0Code Monit &mdash; Open source uptime monitoring</p>
        </div>
    </div>
</template>

<script>
import axios from "axios";

export default {
    name: "PublicLogin",
    data() {
        return {
            authMode: "otp",
            email: "",
            password: "",
            otpCode: "",
            otpStep: 1,
            loading: false,
            errorMessage: "",
            successMessage: "",
            resendCooldown: 0,
            cooldownTimer: null,
        };
    },
    computed: {
        isDark() {
            return this.$root?.theme === "dark";
        },
    },
    beforeUnmount() {
        if (this.cooldownTimer) clearInterval(this.cooldownTimer);
    },
    methods: {
        async sendOtp() {
            this.errorMessage = "";
            this.successMessage = "";
            this.loading = true;
            try {
                const res = await axios.post("/api/public/request-login-otp", { email: this.email });
                if (res.data?.success) {
                    this.otpStep = 2;
                    this.startCooldown();
                } else {
                    this.errorMessage = res.data?.error || "Failed to send verification code.";
                }
            } catch (err) {
                this.errorMessage = err.response?.data?.error || err.message || "Failed to send verification code.";
            } finally {
                this.loading = false;
            }
        },
        async verifyOtp() {
            this.errorMessage = "";
            this.successMessage = "";
            this.loading = true;
            try {
                const res = await axios.post("/api/public/verify-login-otp", { email: this.email, otp: this.otpCode });
                if (res.data?.token) {
                    localStorage.setItem("publicToken", res.data.token);
                    this.successMessage = "Login successful! Redirecting...";
                    setTimeout(() => this.$router.push("/public-dashboard"), 500);
                } else {
                    this.errorMessage = res.data?.error || "Invalid verification code.";
                }
            } catch (err) {
                this.errorMessage = err.response?.data?.error || err.message || "Verification failed.";
            } finally {
                this.loading = false;
            }
        },
        async resendOtp() {
            if (this.resendCooldown > 0) return;
            await this.sendOtp();
        },
        startCooldown() {
            this.resendCooldown = 60;
            if (this.cooldownTimer) clearInterval(this.cooldownTimer);
            this.cooldownTimer = setInterval(() => {
                this.resendCooldown--;
                if (this.resendCooldown <= 0) clearInterval(this.cooldownTimer);
            }, 1000);
        },
        async loginWithPassword() {
            this.errorMessage = "";
            this.successMessage = "";
            this.loading = true;
            try {
                const res = await axios.post("/api/public/password-login", { email: this.email, password: this.password });
                if (res.data?.token) {
                    localStorage.setItem("publicToken", res.data.token);
                    this.successMessage = "Login successful! Redirecting...";
                    setTimeout(() => this.$router.push("/public-dashboard"), 500);
                } else {
                    this.errorMessage = res.data?.error || "Invalid credentials.";
                }
            } catch (err) {
                this.errorMessage = err.response?.data?.error || err.message || "Login failed.";
            } finally {
                this.loading = false;
            }
        },
    },
};
</script>

<style scoped>
.login-page {
    --bg: #f5f7fa;
    --surface: #ffffff;
    --surface2: #f1f3f5;
    --border: #e5e7eb;
    --text: #111827;
    --text2: #6b7280;
    --text3: #9ca3af;
    --accent: #0097a7;
    --accent2: #007d8a;
    --accent-glow: rgba(0, 151, 167, 0.1);
    --error: #dc2626;
    --error-bg: #fef2f2;
    --success: #16a34a;
    --success-bg: #f0fdf4;
    --shadow: 0 8px 32px rgba(0,0,0,0.08);
    --radius: 16px;
    --radius-sm: 10px;
    --ease: cubic-bezier(0.32, 0.72, 0, 1);
    --font: 'Inter', system-ui, -apple-system, sans-serif;
}

.login-page.dark {
    --bg: #0a0e14;
    --surface: #151b25;
    --surface2: #1a2230;
    --border: #1e2a3a;
    --text: #e5e7eb;
    --text2: #9ca3af;
    --text3: #6b7280;
    --accent: #00d4e6;
    --accent2: #0097a7;
    --accent-glow: rgba(0, 212, 230, 0.1);
    --error: #f87171;
    --error-bg: rgba(220, 38, 38, 0.1);
    --success: #4ade80;
    --success-bg: rgba(22, 163, 74, 0.1);
    --shadow: 0 8px 32px rgba(0,0,0,0.3);
}

.login-page {
    font-family: var(--font);
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    transition: background 0.4s var(--ease), color 0.4s var(--ease);
}

.bg-mesh {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
}

.mesh-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
}

.orb-1 {
    width: 500px; height: 500px;
    top: -150px; right: -100px;
    background: var(--accent-glow);
    animation: float 20s ease-in-out infinite;
}

.orb-2 {
    width: 400px; height: 400px;
    bottom: -100px; left: -80px;
    background: rgba(99, 102, 241, 0.06);
    animation: float 25s ease-in-out infinite reverse;
}

.dark .orb-1 { opacity: 0.4; }
.dark .orb-2 { opacity: 0.3; }

@keyframes float { 0%, 100% { transform: translate(0,0); } 50% { transform: translate(-30px, 20px); } }

.login-container {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 420px;
    padding: 24px;
}

.back-home {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: var(--text2);
    text-decoration: none;
    margin-bottom: 24px;
    transition: color 0.2s;
}

.back-home:hover { color: var(--accent); }

.login-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 36px 32px;
    box-shadow: var(--shadow);
}

.login-header {
    text-align: center;
    margin-bottom: 28px;
}

.login-header img { margin-bottom: 12px; }

.login-header h1 {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.02em;
    margin: 0 0 6px;
}

.login-header p {
    font-size: 14px;
    color: var(--text2);
    margin: 0;
}

/* Google Button */
.google-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    padding: 12px;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    background: var(--surface);
    color: var(--text);
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.25s var(--ease);
    font-family: var(--font);
}

.google-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 16px rgba(0,0,0,0.06);
    border-color: var(--border2, #d1d5db);
}

.dark .google-btn:hover {
    box-shadow: 0 4px 16px rgba(0,0,0,0.3);
}

/* Divider */
.divider {
    display: flex;
    align-items: center;
    gap: 16px;
    margin: 4px 0;
    color: var(--text3);
    font-size: 12px;
}

.divider::before, .divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
}

/* Tabs */
.auth-tabs {
    display: flex;
    gap: 4px;
    padding: 4px;
    background: var(--surface2);
    border-radius: var(--radius-sm);
    margin-bottom: 24px;
}

.tab-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: var(--text2);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.25s var(--ease);
    font-family: var(--font);
}

.tab-btn.active {
    background: var(--surface);
    color: var(--text);
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    font-weight: 600;
}

.dark .tab-btn.active { box-shadow: 0 1px 3px rgba(0,0,0,0.3); }

/* Alerts */
.alert {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    margin-bottom: 20px;
}

.alert-error { background: var(--error-bg); color: var(--error); }
.alert-success { background: var(--success-bg); color: var(--success); }

/* Form */
.login-form { display: flex; flex-direction: column; gap: 16px; }

.field { display: flex; flex-direction: column; gap: 6px; }

.field label {
    font-size: 13px;
    font-weight: 600;
    color: var(--text);
}

.input-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 14px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    transition: border-color 0.2s, box-shadow 0.2s;
}

.input-wrap:focus-within {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-glow);
}

.input-wrap svg { color: var(--text3); flex-shrink: 0; }

.input-wrap input {
    flex: 1;
    padding: 12px 0;
    border: none;
    background: transparent;
    color: var(--text);
    font-size: 14px;
    font-family: var(--font);
    outline: none;
}

.input-wrap input::placeholder { color: var(--text3); }

.otp-input {
    font-size: 20px !important;
    letter-spacing: 0.2em;
    font-weight: 600;
    font-family: 'SF Mono', 'Fira Code', monospace !important;
}

.field-hint {
    font-size: 12px;
    color: var(--text3);
}

/* Buttons */
.btn-primary {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    padding: 13px;
    border: none;
    border-radius: var(--radius-sm);
    background: var(--accent);
    color: #ffffff;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.25s var(--ease);
    font-family: var(--font);
}

.btn-primary:hover:not(:disabled) {
    background: var(--accent2);
    transform: translateY(-1px);
    box-shadow: 0 4px 16px var(--accent-glow);
}

.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }

.spinner {
    width: 16px; height: 16px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.otp-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    color: var(--text2);
}

.link-btn {
    background: none;
    border: none;
    color: var(--accent);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    padding: 0;
    font-family: var(--font);
    transition: opacity 0.2s;
}

.link-btn:disabled { opacity: 0.4; cursor: not-allowed; }

.resend-row { text-align: center; }

.login-footer {
    text-align: center;
    font-size: 12px;
    color: var(--text3);
    margin-top: 24px;
}
</style>
