<template>
    <div class="not-found">
        <div class="bg-mesh" aria-hidden="true">
            <div class="mesh-orb orb-1"></div>
            <div class="mesh-orb orb-2"></div>
        </div>
        <div class="nf-card">
            <div class="nf-code">404</div>
            <h1>{{ $t("Page Not Found") }}</h1>
            <p>{{ $t("The resource is no longer available or there might be a typing error in the address.") }}</p>
            <div class="nf-actions">
                <button class="btn-primary" @click="goBack()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5m7-7-7 7 7 7"/></svg>
                    {{ $t("Go back") }}
                </button>
                <router-link to="/" class="btn-ghost">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                    {{ $t("Home page") }}
                </router-link>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    methods: {
        goBack() { history.back(); },
    },
};
</script>

<style scoped>
.not-found {
    --bg: #f5f7fa;
    --surface: #ffffff;
    --border: #e5e7eb;
    --text: #111827;
    --text2: #6b7280;
    --text3: #9ca3af;
    --accent: #0097a7;
    --accent2: #007d8a;
    --accent-glow: rgba(0, 151, 167, 0.08);
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
}

:deep(.dark) .not-found,
.not-found:has(:global(.dark)) {
    --bg: #0a0e14;
    --surface: #151b25;
    --border: #1e2a3a;
    --text: #e5e7eb;
    --text2: #9ca3af;
    --text3: #6b7280;
    --accent: #00d4e6;
    --accent2: #0097a7;
    --accent-glow: rgba(0, 212, 230, 0.06);
}

.bg-mesh { position: fixed; inset: 0; pointer-events: none; z-index: 0; }
.mesh-orb { position: absolute; border-radius: 50%; filter: blur(100px); }
.orb-1 { width: 400px; height: 400px; top: -100px; right: -80px; background: var(--accent-glow); }
.orb-2 { width: 350px; height: 350px; bottom: -80px; left: -60px; background: rgba(99, 102, 241, 0.05); }

.nf-card {
    position: relative;
    z-index: 1;
    text-align: center;
    padding: 48px 40px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.06);
    max-width: 440px;
}

.nf-code {
    font-size: 80px;
    font-weight: 800;
    letter-spacing: -0.04em;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1;
    margin-bottom: 16px;
}

.nf-card h1 {
    font-size: 22px;
    font-weight: 700;
    margin: 0 0 8px;
    letter-spacing: -0.02em;
}

.nf-card p {
    font-size: 14px;
    color: var(--text2);
    margin: 0 0 28px;
    line-height: 1.6;
}

.nf-actions {
    display: flex;
    gap: 10px;
    justify-content: center;
}

.btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 10px 24px;
    border: none;
    border-radius: 10px;
    background: var(--accent);
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.25s cubic-bezier(0.32, 0.72, 0, 1);
    font-family: inherit;
}

.btn-primary:hover { transform: translateY(-1px); box-shadow: 0 4px 16px var(--accent-glow); }

.btn-ghost {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 10px 24px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: transparent;
    color: var(--text);
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.25s cubic-bezier(0.32, 0.72, 0, 1);
    font-family: inherit;
}

.btn-ghost:hover { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(0,0,0,0.06); }
</style>
