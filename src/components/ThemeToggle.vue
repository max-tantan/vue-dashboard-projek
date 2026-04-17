<script setup>
import { useTheme } from '../composables/useTheme'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <button class="theme-toggle" @click="toggleTheme" :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'">
    <span class="toggle-track">
      <span class="toggle-icons">
        <span class="icon icon--sun">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <circle cx="12" cy="12" r="5"/>
            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
          </svg>
        </span>
        <span class="icon icon--moon">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
          </svg>
        </span>
      </span>
      <span class="toggle-thumb"></span>
    </span>
    <span class="toggle-label">{{ isDark ? 'Mode Terang' : 'Mode Gelap' }}</span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.75rem 1rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.05);
  cursor: pointer;
  transition: background 0.2s ease;
}

.theme-toggle:hover {
  background: rgba(255, 255, 255, 0.1);
}

.toggle-track {
  position: relative;
  width: 56px;
  height: 30px;
  border-radius: 999px;
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  padding: 3px;
  transition: background 0.3s ease;
  box-shadow: 
    inset 0 2px 4px rgba(0, 0, 0, 0.2),
    0 1px 2px rgba(0, 0, 0, 0.1);
}

.toggle-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ffd166 0%, #ffb347 100%);
  box-shadow: 
    0 2px 8px rgba(255, 209, 102, 0.4),
    0 1px 2px rgba(0, 0, 0, 0.2);
  transition: transform 0.35s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

[data-theme="dark"] .toggle-thumb {
  transform: translateX(26px);
  background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%);
  box-shadow: 
    0 2px 8px rgba(226, 232, 240, 0.3),
    0 1px 2px rgba(0, 0, 0, 0.2);
}

.toggle-icons {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 6px;
  pointer-events: none;
}

.icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.icon--sun {
  color: #fbbf24;
  opacity: 0.5;
  transform: scale(0.8);
}

.icon--moon {
  color: #94a3b8;
  opacity: 0.5;
  transform: scale(0.8);
}

[data-theme="dark"] .icon--sun {
  opacity: 0.3;
}

[data-theme="dark"] .icon--moon {
  opacity: 1;
  transform: scale(1);
  color: #f1f5f9;
}

[data-theme="light"] .icon--sun {
  opacity: 1;
  transform: scale(1);
}

[data-theme="light"] .icon--moon {
  opacity: 0.3;
  transform: scale(0.8);
}

.toggle-label {
  font-size: 0.9rem;
  font-weight: 500;
  color: rgba(248, 250, 252, 0.85);
  transition: color 0.2s ease;
}

.theme-toggle:hover .toggle-label {
  color: #f8fafc;
}
</style>
