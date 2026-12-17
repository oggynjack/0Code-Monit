<template>
    <div class="home" :class="{ dark: isDark }">
        <!-- Animated background mesh -->
        <div class="bg-mesh" aria-hidden="true">
            <div class="mesh-orb orb-1"></div>
            <div class="mesh-orb orb-2"></div>
            <div class="mesh-orb orb-3"></div>
            <div class="grain-overlay"></div>
        </div>

        <!-- Navigation -->
        <nav class="nav-glass">
            <div class="nav-inner">
                <router-link to="/" class="nav-brand">
                    <img src="/icon.svg" width="36" height="36" alt="Logo" />
                    <span class="brand-text">0Code Monit</span>
                </router-link>
                <div class="nav-links">
                    <router-link to="/docs" class="nav-link-item">Docs</router-link>
                    <router-link to="/pricing" class="nav-link-item">Pricing</router-link>
                    <router-link to="/support" class="nav-link-item">Support</router-link>
                    <router-link to="/public-login" class="nav-btn-primary">
                        <span>Sign In</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
                    </router-link>
                </div>
                <button class="mobile-toggle" @click="mobileOpen = !mobileOpen" aria-label="Menu">
                    <svg v-if="!mobileOpen" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
                    <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
                </button>
            </div>
            <!-- Mobile menu -->
            <div v-if="mobileOpen" class="mobile-menu">
                <router-link to="/docs" class="mobile-link" @click="mobileOpen = false">Docs</router-link>
                <router-link to="/pricing" class="mobile-link" @click="mobileOpen = false">Pricing</router-link>
                <router-link to="/support" class="mobile-link" @click="mobileOpen = false">Support</router-link>
                <router-link to="/public-login" class="mobile-link primary" @click="mobileOpen = false">Sign In</router-link>
            </div>
        </nav>

        <!-- Hero -->
        <section class="hero">
            <div class="hero-inner">
                <div class="hero-badge">
                    <span class="pulse-dot"></span>
                    All systems operational
                </div>
                <h1 class="hero-title">
                    Know when your<br/>
                    <span class="accent-text">services go down.</span>
                </h1>
                <p class="hero-sub">
                    Professional uptime monitoring with instant alerts, beautiful status pages, and real-time analytics. Open source. Self-hosted. Privacy first.
                </p>
                <div class="hero-ctas">
                    <router-link to="/public-login" class="cta-primary">
                        Get Started Free
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
                    </router-link>
                    <router-link to="/docs" class="cta-ghost">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>
                        Read the Docs
                    </router-link>
                </div>

                <!-- Live monitor preview -->
                <div class="monitor-preview">
                    <div class="monitor-frame">
                        <div class="monitor-topbar">
                            <div class="window-dots">
                                <span class="dot red"></span>
                                <span class="dot yellow"></span>
                                <span class="dot green"></span>
                            </div>
                            <span class="monitor-url">dashboard.0code.uk</span>
                        </div>
                        <div class="monitor-body">
                            <div class="monitor-sidebar">
                                <div class="sb-item active">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
                                    Dashboard
                                </div>
                                <div class="sb-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                    Monitors
                                </div>
                                <div class="sb-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
                                    Analytics
                                </div>
                            </div>
                            <div class="monitor-content">
                                <div class="mc-stats">
                                    <div class="mc-stat up">
                                        <span class="mc-val">99.98%</span>
                                        <span class="mc-label">Uptime</span>
                                    </div>
                                    <div class="mc-stat">
                                        <span class="mc-val">142ms</span>
                                        <span class="mc-label">Avg Response</span>
                                    </div>
                                    <div class="mc-stat">
                                        <span class="mc-val">12</span>
                                        <span class="mc-label">Monitors</span>
                                    </div>
                                    <div class="mc-stat warn">
                                        <span class="mc-val">2</span>
                                        <span class="mc-label">Incidents</span>
                                    </div>
                                </div>
                                <div class="mc-chart">
                                    <svg viewBox="0 0 400 80" class="sparkline">
                                        <polyline :points="sparkPoints" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
                                        <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.3"/>
                                            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
                                        </linearGradient>
                                        <polygon :points="sparkAreaPoints" fill="url(#sparkGrad)"/>
                                    </svg>
                                </div>
                                <div class="mc-monitors">
                                    <div v-for="m in mockMonitors" :key="m.name" class="mc-row">
                                        <span class="mc-dot" :class="m.status"></span>
                                        <span class="mc-name">{{ m.name }}</span>
                                        <span class="mc-ping">{{ m.ping }}</span>
                                        <span class="mc-uptime">{{ m.uptime }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Features -->
        <section class="features">
            <div class="section-inner">
                <div class="section-head">
                    <span class="section-tag">Features</span>
                    <h2>Everything you need to<br/><span class="accent-text">stay online.</span></h2>
                    <p>From simple uptime checks to advanced SSL and domain monitoring — all in one place.</p>
                </div>
                <div class="features-grid">
                    <div v-for="(f, i) in features" :key="i" class="feature-card" :style="{ '--d': i * 80 + 'ms' }">
                        <div class="fc-icon" :class="f.color">
                            <div v-html="f.icon"></div>
                        </div>
                        <h3>{{ f.title }}</h3>
                        <p>{{ f.desc }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- How it works -->
        <section class="how-it-works">
            <div class="section-inner">
                <div class="section-head">
                    <span class="section-tag">How it works</span>
                    <h2>Up and running<br/><span class="accent-text">in 3 steps.</span></h2>
                </div>
                <div class="steps-grid">
                    <div v-for="(s, i) in steps" :key="i" class="step-card">
                        <div class="step-num">{{ String(i + 1).padStart(2, '0') }}</div>
                        <h3>{{ s.title }}</h3>
                        <p>{{ s.desc }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Pricing -->
        <section class="pricing">
            <div class="section-inner">
                <div class="section-head">
                    <span class="section-tag">Pricing</span>
                    <h2>Simple, transparent<br/><span class="accent-text">pricing.</span></h2>
                    <p>Start free. Upgrade when you need more.</p>
                </div>
                <div class="pricing-grid">
                    <div class="price-card">
                        <div class="price-tag">Free</div>
                        <div class="price-amount">$0<span>/mo</span></div>
                        <p class="price-desc">For personal projects and small sites.</p>
                        <ul class="price-features">
                            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg> 20 monitors</li>
                            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg> 1-minute intervals</li>
                            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg> Status pages</li>
                            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg> Basic notifications</li>
                        </ul>
                        <router-link to="/public-login" class="cta-outline">Get Started</router-link>
                    </div>
                    <div class="price-card featured">
                        <div class="featured-badge">Most Popular</div>
                        <div class="price-tag">Pro</div>
                        <div class="price-amount">$9<span>/mo</span></div>
                        <p class="price-desc">For businesses that need reliability.</p>
                        <ul class="price-features">
                            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg> Unlimited monitors</li>
                            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg> 30-second intervals</li>
                            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg> Custom domains</li>
                            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg> All notification channels</li>
                            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg> Priority support</li>
                        </ul>
                        <router-link to="/public-login" class="cta-primary">Get Pro</router-link>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="footer">
            <div class="footer-inner">
                <div class="footer-top">
                    <div class="footer-brand">
                        <img src="/icon.svg" width="28" height="28" alt="Logo" />
                        <span>0Code Monit</span>
                    </div>
                    <div class="footer-cols">
                        <div class="footer-col">
                            <h4>Product</h4>
                            <router-link to="/docs">Documentation</router-link>
                            <router-link to="/pricing">Pricing</router-link>
                            <router-link to="/support">Support</router-link>
                        </div>
                        <div class="footer-col">
                            <h4>Community</h4>
                            <a href="https://github.com/oggynjack/0Code-Monit" target="_blank">GitHub</a>
                            <a href="#">Discord</a>
                            <a href="#">Twitter</a>
                        </div>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; {{ year }} 0Code Monit. All rights reserved.</p>
                    <router-link to="/dashboard" class="admin-link">Admin Panel</router-link>
                </div>
            </div>
        </footer>
    </div>
</template>

<script>
export default {
    name: "HomePage",
    data() {
        return {
            mobileOpen: false,
            year: new Date().getFullYear(),
            sparkPoints: "",
            sparkAreaPoints: "",
            mockMonitors: [
                { name: "api.0code.uk", status: "up", ping: "42ms", uptime: "99.99%" },
                { name: "dashboard.0code.uk", status: "up", ping: "128ms", uptime: "99.97%" },
                { name: "status.0code.uk", status: "up", ping: "31ms", uptime: "100%" },
                { name: "mail.0code.uk", status: "warn", ping: "890ms", uptime: "99.81%" },
            ],
            features: [
                {
                    title: "Real-time Monitoring",
                    desc: "Check your endpoints every 30 seconds. Get notified instantly when something goes wrong.",
                    color: "blue",
                    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
                },
                {
                    title: "Status Pages",
                    desc: "Beautiful, customizable status pages for your users. Hosted or self-hosted.",
                    color: "green",
                    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
                },
                {
                    title: "Smart Notifications",
                    desc: "Alerts via Email, Slack, Discord, Telegram, Webhooks, and 20+ integrations.",
                    color: "purple",
                    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
                },
                {
                    title: "SSL & Domain",
                    desc: "Track certificate expiry dates and domain renewals before they become critical.",
                    color: "orange",
                    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
                },
                {
                    title: "Group Monitoring",
                    desc: "Organize monitors into groups. Manage teams and assign responsibilities.",
                    color: "cyan",
                    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
                },
                {
                    title: "API Access",
                    desc: "Full REST API for programmatic access. Automate everything.",
                    color: "pink",
                    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
                },
            ],
            steps: [
                { title: "Deploy in minutes", desc: "Docker one-liner or npm install. Works on any VPS, Raspberry Pi, or cloud provider." },
                { title: "Add your monitors", desc: "Paste a URL, set intervals, choose alert channels. HTTP, TCP, DNS, Docker — we support it all." },
                { title: "Stay informed", desc: "Get instant alerts when downtime hits. Beautiful status pages keep your users in the loop." },
            ],
        };
    },
    computed: {
        isDark() {
            const t = this.$root?.theme;
            return t === "dark";
        },
    },
    mounted() {
        this.genSparkline();
    },
    methods: {
        genSparkline() {
            const w = 400, h = 80, pts = 50;
            let p = [];
            let val = 30 + Math.random() * 20;
            for (let i = 0; i < pts; i++) {
                val += (Math.random() - 0.5) * 8;
                val = Math.max(10, Math.min(65, val));
                p.push(`${(i / (pts - 1)) * w},${h - val}`);
            }
            this.sparkPoints = p.join(" ");
            this.sparkAreaPoints = `0,${h} ${p.join(" ")} ${w},${h}`;
        },
    },
};
</script>

<style scoped>
/* ======================== TOKENS ======================== */
.home {
    --bg: #ffffff;
    --bg2: #f8f9fb;
    --surface: #ffffff;
    --surface2: #f1f3f5;
    --border: #e5e7eb;
    --border2: #d1d5db;
    --text: #111827;
    --text2: #6b7280;
    --text3: #9ca3af;
    --accent: #0097a7;
    --accent2: #0096a3;
    --accent-glow: rgba(0, 184, 204, 0.15);
    --accent-glow2: rgba(0, 184, 204, 0.08);
    --glass: rgba(255, 255, 255, 0.72);
    --glass-border: rgba(255, 255, 255, 0.5);
    --shadow-sm: 0 1px 2px rgba(0,0,0,0.04);
    --shadow-md: 0 4px 16px rgba(0,0,0,0.06);
    --shadow-lg: 0 12px 40px rgba(0,0,0,0.08);
    --shadow-xl: 0 24px 60px rgba(0,0,0,0.1);
    --radius-sm: 8px;
    --radius-md: 14px;
    --radius-lg: 20px;
    --radius-xl: 28px;
    --ease: cubic-bezier(0.32, 0.72, 0, 1);
    --font: 'Inter', system-ui, -apple-system, sans-serif;
}

.home.dark {
    --bg: #0a0e14;
    --bg2: #0d1117;
    --surface: #151b25;
    --surface2: #1a2230;
    --border: #1e2a3a;
    --border2: #263244;
    --text: #e5e7eb;
    --text2: #9ca3af;
    --text3: #6b7280;
    --accent: #00d4e6;
        --accent2: #0097a7;
    --accent-glow: rgba(0, 229, 255, 0.12);
    --accent-glow2: rgba(0, 229, 255, 0.06);
    --glass: rgba(13, 17, 23, 0.75);
    --glass-border: rgba(30, 42, 58, 0.6);
    --shadow-sm: 0 1px 2px rgba(0,0,0,0.2);
    --shadow-md: 0 4px 16px rgba(0,0,0,0.3);
    --shadow-lg: 0 12px 40px rgba(0,0,0,0.4);
    --shadow-xl: 0 24px 60px rgba(0,0,0,0.5);
}

.home {
    font-family: var(--font);
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    overflow-x: hidden;
    transition: background 0.4s var(--ease), color 0.4s var(--ease);
}

/* ======================== BACKGROUND MESH ======================== */
.bg-mesh {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
}

.mesh-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
    opacity: 0.5;
}

.orb-1 {
    width: 600px; height: 600px;
    top: -200px; right: -100px;
    background: var(--accent-glow);
    animation: float1 20s ease-in-out infinite;
}

.orb-2 {
    width: 500px; height: 500px;
    bottom: -150px; left: -100px;
    background: rgba(99, 102, 241, 0.08);
    animation: float2 25s ease-in-out infinite;
}

.orb-3 {
    width: 400px; height: 400px;
    top: 40%; left: 50%;
    background: rgba(16, 185, 129, 0.06);
    animation: float3 18s ease-in-out infinite;
}

.dark .orb-1 { opacity: 0.3; }
.dark .orb-2 { opacity: 0.25; }
.dark .orb-3 { opacity: 0.2; }

.grain-overlay {
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
    background-size: 200px;
    opacity: 0.5;
}

@keyframes float1 { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(-40px, 30px) scale(1.05); } }
@keyframes float2 { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(30px, -40px) scale(1.08); } }
@keyframes float3 { 0%, 100% { transform: translate(-50%, 0) scale(1); } 50% { transform: translate(-50%, -20px) scale(1.04); } }

/* ======================== NAVIGATION ======================== */
.nav-glass {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    backdrop-filter: blur(20px) saturate(1.4);
    -webkit-backdrop-filter: blur(20px) saturate(1.4);
    background: var(--glass);
    border-bottom: 1px solid var(--glass-border);
}

.nav-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.nav-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: var(--text);
}

.brand-text {
    font-weight: 700;
    font-size: 17px;
    letter-spacing: -0.02em;
}

.nav-links {
    display: flex;
    align-items: center;
    gap: 4px;
}

.nav-link-item {
    padding: 8px 16px;
    border-radius: var(--radius-sm);
    text-decoration: none;
    color: var(--text2);
    font-size: 14px;
    font-weight: 500;
    transition: all 0.2s var(--ease);
}

.nav-link-item:hover {
    color: var(--text);
    background: var(--surface2);
}

.nav-btn-primary {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 20px;
    border-radius: var(--radius-sm);
    background: var(--accent);
    color: #ffffff;
    border: 1px solid var(--accent2);
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    margin-left: 12px;
    transition: all 0.25s var(--ease);
}

.nav-btn-primary:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 20px var(--accent-glow);
}

.mobile-toggle {
    display: none;
    background: none;
    border: none;
    color: var(--text);
    cursor: pointer;
    padding: 8px;
}

.mobile-menu {
    display: none;
    flex-direction: column;
    padding: 8px 24px 16px;
    gap: 4px;
}

.mobile-link {
    padding: 12px 16px;
    border-radius: var(--radius-sm);
    text-decoration: none;
    color: var(--text2);
    font-size: 15px;
    font-weight: 500;
    transition: background 0.2s;
}

.mobile-link:hover { background: var(--surface2); color: var(--text); }
.mobile-link.primary { color: var(--accent); font-weight: 600; }

@media (max-width: 768px) {
    .nav-links { display: none; }
    .mobile-toggle { display: block; }
    .mobile-menu { display: flex; }
}

/* ======================== HERO ======================== */
.hero {
    position: relative;
    z-index: 1;
    padding: 140px 24px 80px;
    text-align: center;
}

.hero-inner {
    max-width: 1200px;
    margin: 0 auto;
}

.hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 16px 6px 12px;
    border-radius: 100px;
    background: var(--surface);
    border: 1px solid var(--border);
    font-size: 13px;
    font-weight: 500;
    color: var(--text2);
    margin-bottom: 28px;
    animation: fadeInUp 0.6s var(--ease) both;
}

.pulse-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: #10b981;
    animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }

.hero-title {
    font-size: clamp(36px, 6vw, 72px);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -0.03em;
    margin: 0 0 20px;
    animation: fadeInUp 0.6s var(--ease) 0.1s both;
}

.accent-text {
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    filter: brightness(0.85);
}
.dark .accent-text {
    filter: brightness(1.1);
}

.hero-sub {
    max-width: 580px;
    margin: 0 auto 36px;
    font-size: 17px;
    line-height: 1.7;
    color: var(--text2);
    animation: fadeInUp 0.6s var(--ease) 0.2s both;
}

.hero-ctas {
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 60px;
    animation: fadeInUp 0.6s var(--ease) 0.3s both;
}

.cta-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 14px 32px;
    border-radius: var(--radius-md);
    background: var(--accent);
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
    text-decoration: none;
    transition: all 0.3s var(--ease);
    border: 1px solid var(--accent2);
    text-shadow: 0 1px 2px rgba(0,0,0,0.15);
}

.cta-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px var(--accent-glow);
}

.cta-ghost {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 14px 32px;
    border-radius: var(--radius-md);
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--text);
    font-size: 15px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s var(--ease);
}

.cta-ghost:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
    border-color: var(--border2);
}

@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

/* ======================== MONITOR PREVIEW ======================== */
.monitor-preview {
    animation: fadeInUp 0.8s var(--ease) 0.4s both;
    max-width: 960px;
    margin: 0 auto;
}

.monitor-frame {
    border-radius: var(--radius-lg);
    border: 1px solid var(--border);
    background: var(--surface);
    box-shadow: var(--shadow-xl);
    overflow: hidden;
}

.monitor-topbar {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: var(--surface2);
    border-bottom: 1px solid var(--border);
}

.window-dots {
    display: flex;
    gap: 6px;
}

.dot {
    width: 10px; height: 10px;
    border-radius: 50%;
}

.dot.red { background: #ff5f57; }
.dot.yellow { background: #febc2e; }
.dot.green { background: #28c840; }

.monitor-url {
    font-size: 12px;
    color: var(--text3);
    font-family: 'SF Mono', 'Fira Code', monospace;
    background: var(--bg);
    padding: 4px 12px;
    border-radius: 6px;
    border: 1px solid var(--border);
}

.monitor-body {
    display: flex;
    min-height: 340px;
}

.monitor-sidebar {
    width: 180px;
    padding: 12px 8px;
    border-right: 1px solid var(--border);
    flex-shrink: 0;
}

.sb-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 13px;
    color: var(--text2);
    cursor: pointer;
    transition: all 0.2s;
}

.sb-item.active {
    background: var(--accent-glow);
    color: var(--accent);
    font-weight: 600;
}

.monitor-content {
    flex: 1;
    padding: 16px 20px;
    overflow: hidden;
}

.mc-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    margin-bottom: 16px;
}

.mc-stat {
    padding: 12px;
    border-radius: var(--radius-sm);
    background: var(--surface2);
    border: 1px solid var(--border);
}

.mc-stat.up { border-left: 3px solid #10b981; }
.mc-stat.warn { border-left: 3px solid #f59e0b; }

.mc-val { display: block; font-size: 20px; font-weight: 700; letter-spacing: -0.02em; }
.mc-label { display: block; font-size: 11px; color: var(--text3); text-transform: uppercase; letter-spacing: 0.04em; margin-top: 2px; }

.mc-chart { margin-bottom: 16px; }

.sparkline {
    width: 100%;
    height: 60px;
}

.mc-monitors {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.mc-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 13px;
    transition: background 0.15s;
}

.mc-row:hover { background: var(--surface2); }

.mc-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
}

.mc-dot.up { background: #10b981; }
.mc-dot.warn { background: #f59e0b; }
.mc-dot.down { background: #ef4444; }

.mc-name { flex: 1; font-weight: 500; }
.mc-ping { color: var(--text3); font-family: 'SF Mono', 'Fira Code', monospace; font-size: 12px; }
.mc-uptime { color: var(--text3); font-size: 12px; }

@media (max-width: 768px) {
    .monitor-sidebar { display: none; }
    .mc-stats { grid-template-columns: repeat(2, 1fr); }
    .mc-ping, .mc-uptime { display: none; }
}

/* ======================== SECTIONS ======================== */
.section-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
}

.section-head {
    text-align: center;
    margin-bottom: 56px;
}

.section-tag {
    display: inline-block;
    padding: 4px 14px;
    border-radius: 100px;
    background: var(--accent-glow);
    color: var(--accent);
    font-size: 13px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 16px;
}

.section-head h2 {
    font-size: clamp(28px, 4vw, 44px);
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.15;
    margin: 0 0 12px;
}

.section-head p {
    max-width: 500px;
    margin: 0 auto;
    font-size: 16px;
    color: var(--text2);
    line-height: 1.6;
}

/* ======================== FEATURES ======================== */
.features {
    position: relative;
    z-index: 1;
    padding: 100px 0;
}

.features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.feature-card {
    padding: 28px;
    border-radius: var(--radius-lg);
    background: var(--surface);
    border: 1px solid var(--border);
    transition: all 0.35s var(--ease);
    animation: fadeInUp 0.5s var(--ease) var(--d, 0s) both;
}

.feature-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
    border-color: var(--accent);
}

.fc-icon {
    width: 48px; height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 18px;
}

.fc-icon.blue { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
.fc-icon.green { background: rgba(16, 185, 129, 0.1); color: #10b981; }
.fc-icon.purple { background: rgba(139, 92, 246, 0.1); color: #8b5cf6; }
.fc-icon.orange { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }
.fc-icon.cyan { background: rgba(0, 184, 204, 0.1); color: var(--accent); }
.fc-icon.pink { background: rgba(236, 72, 153, 0.1); color: #ec4899; }

.feature-card h3 {
    font-size: 17px;
    font-weight: 700;
    margin: 0 0 8px;
    letter-spacing: -0.01em;
}

.feature-card p {
    font-size: 14px;
    line-height: 1.6;
    color: var(--text2);
    margin: 0;
}

@media (max-width: 900px) {
    .features-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 600px) {
    .features-grid { grid-template-columns: 1fr; }
}

/* ======================== HOW IT WORKS ======================== */
.how-it-works {
    position: relative;
    z-index: 1;
    padding: 100px 0;
}

.steps-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
}

.step-card {
    padding: 32px;
    border-radius: var(--radius-lg);
    background: var(--surface);
    border: 1px solid var(--border);
    transition: all 0.35s var(--ease);
}

.step-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
}

.step-num {
    font-size: 48px;
    font-weight: 800;
    letter-spacing: -0.04em;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 16px;
    line-height: 1;
}

.step-card h3 {
    font-size: 18px;
    font-weight: 700;
    margin: 0 0 8px;
    letter-spacing: -0.01em;
}

.step-card p {
    font-size: 14px;
    line-height: 1.65;
    color: var(--text2);
    margin: 0;
}

@media (max-width: 768px) {
    .steps-grid { grid-template-columns: 1fr; }
}

/* ======================== PRICING ======================== */
.pricing {
    position: relative;
    z-index: 1;
    padding: 100px 0;
}

.pricing-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
    max-width: 720px;
    margin: 0 auto;
}

.price-card {
    padding: 36px;
    border-radius: var(--radius-lg);
    background: var(--surface);
    border: 1px solid var(--border);
    position: relative;
    transition: all 0.35s var(--ease);
}

.price-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
}

.price-card.featured {
    border-color: var(--accent);
    background: var(--accent-glow2);
}

.featured-badge {
    position: absolute;
    top: -12px;
    left: 50%;
    transform: translateX(-50%);
    padding: 4px 16px;
    border-radius: 100px;
    background: var(--accent);
    color: #ffffff;
    font-size: 12px;
    font-weight: 700;
    text-shadow: 0 1px 1px rgba(0,0,0,0.1);
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.price-tag {
    font-size: 14px;
    font-weight: 600;
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.04em;
    margin-bottom: 8px;
}

.price-amount {
    font-size: 48px;
    font-weight: 800;
    letter-spacing: -0.04em;
    line-height: 1;
    margin-bottom: 8px;
}

.price-amount span {
    font-size: 18px;
    font-weight: 500;
    color: var(--text3);
}

.price-desc {
    font-size: 14px;
    color: var(--text2);
    margin: 0 0 24px;
    line-height: 1.5;
}

.price-features {
    list-style: none;
    padding: 0;
    margin: 0 0 28px;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.price-features li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    color: var(--text2);
}

.price-features svg {
    color: var(--accent);
    flex-shrink: 0;
}

.cta-outline {
    display: block;
    text-align: center;
    padding: 12px 24px;
    border-radius: var(--radius-md);
    border: 1px solid var(--border);
    background: transparent;
    color: var(--text);
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.25s var(--ease);
}

.cta-outline:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
    border-color: var(--accent);
}

.price-card .cta-primary {
    display: block;
    text-align: center;
    padding: 12px 24px;
    border-radius: var(--radius-md);
}

@media (max-width: 600px) {
    .pricing-grid { grid-template-columns: 1fr; }
}

/* ======================== FOOTER ======================== */
.footer {
    position: relative;
    z-index: 1;
    padding: 60px 0 0;
    border-top: 1px solid var(--border);
    margin-top: 40px;
}

.footer-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
}

.footer-top {
    display: flex;
    justify-content: space-between;
    gap: 40px;
    padding-bottom: 40px;
}

.footer-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
    font-size: 16px;
}

.footer-cols {
    display: flex;
    gap: 60px;
}

.footer-col {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.footer-col h4 {
    font-size: 13px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--text3);
    margin: 0 0 4px;
}

.footer-col a {
    font-size: 14px;
    color: var(--text2);
    text-decoration: none;
    transition: color 0.2s;
}

.footer-col a:hover { color: var(--accent); }

.footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 0;
    border-top: 1px solid var(--border);
}

.footer-bottom p {
    font-size: 13px;
    color: var(--text3);
    margin: 0;
}

.admin-link {
    font-size: 13px;
    color: var(--text3);
    text-decoration: none;
    transition: color 0.2s;
}

.admin-link:hover { color: var(--accent); }

@media (max-width: 600px) {
    .footer-top { flex-direction: column; gap: 32px; }
    .footer-cols { gap: 32px; }
    .footer-bottom { flex-direction: column; gap: 8px; text-align: center; }
}
</style>
