# MBTI RPG Application - Version 1.2 Specification
**Date:** 2026-01-19
**Version:** 1.2 (Stable)

## Overview
An MBTI assessment application themed as a retro RPG "Adventurer Registration". Users answer 16 questions to determine their job class (MBTI type) and stats.

## Core Features

### 1. Title Screen
- **Elements:**
  - Game Title Logo.
  - "Start Journey" Button (Starts the diagnosis).
  - "Job Dictionary" (役職図鑑) Button (Always visible, opens the Job Dictionary).
  - Traveler Counter (Simulated).
- **Audio:** Plays opening BGM (`op`).

### 2. Scenario (Diagnosis)
- **Structure:** 16 Questions total (4 stages).
- **Navigation:**
  - **Stage Transitions:** Occur before Q1, Q5, Q9, Q13. Shows stage title and narrative.
  - **Progress Bar:** Visual indicator of current question number.
- **Audio:**
  - Different BGM for each stage (Stage 1-4).
  - Selection SE (`se_select.mp3`) on answering.

### 3. Loading Screen (New in v1.2)
- **Trigger:** Appears immediately after answering the 16th question.
- **Duration:** 3 seconds fixed delay.
- **Visuals:**
  - **Image:** `hero_umako_normal.png` (bouncing animation).
  - **Text:** "あなたの回答を元にジョブを確定しています…" (pulsing animation).
- **Purpose:** Builds suspense before result reveal.

### 4. Result Screen
- **Logic:**
  - Calculates MBTI based on standard dichotomies (E/I, S/N, T/F, J/P).
  - Calculates Base Stats + Bonus Stats (max 5.0).
  - Tie-breaking logic prioritizes: I > E, S > N, T > F, J > P.
- **UI Layout:**
  - **Left:** Character Image, Stats Bar Graph (Base + Bonus).
  - **Right:** Job Title, Description, Battle Style, Compatibility (Best/Caution partners).
  - **Buttons:**
    - "Return to Title"
    - "Reincarnate to Real World" (Opens Real World Overlay).

### 5. Real World Skill Report (Overlay)
- **Design (v1.2):**
  - Full-screen modal overlay (Black background with opacity).
  - **Scrollable Page:** The entire overlay scrolls (no internal small scrollbox).
- **Content:**
  - **Header:** "REAL WORLD SKILL REPORT".
  - **Ability Analysis:** Maps RPG stats to Real World Traits with Star Ratings (e.g., STR -> Execution).
  - **Traits:** List of personality traits.
  - **Strengths:** List of key strengths.
  - **Work Style:** Description of preferred working environment.
  - **Partnership:** Advice on how to leverage compatibility.

### 6. Thank You Screen
- **Trigger:** Accessible from the "Return to Title" button on the Result Screen (simulates game clear).
- **Content (Simplified in v1.2):**
  - **Image:** `princess_unmasked.png` (Princess revealed).
  - **Message:** "Thank You For Playing!" and quote "あなたの選択した道が、輝かしいものでありますように。"
  - **Action:** Button to return to Title Screen (Full Reset).
- **Note:** All detailed text has been removed in favor of a clean, visual ending.

## Technical Details
- **Tech Stack:** React, TypeScript, Vite.
- **State Management:** `App.tsx` handles `gameState` transitions.
- **Assets:** Images in `/assets`, Audio in `/assets/audio`.
- **Backup Location:** `_backups/ver1.2` (Full source snapshot).

## Rollback Instructions
To rollback to this version:
1. Delete current content of `src`, `public`, etc.
2. Copy contents from `_backups/ver1.2` back to the root directory.
