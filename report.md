# TRP 1 - MCP Setup Challenge Report

**Name:** Abenezer  
**IDE:** VS Code with GitHub Copilot  
**Date:** February 02, 2026  
**Repo:** https://github.com/Yellaletscode/Trp1-challenge

I put real effort into this 1-hour challenge to set up a good AI-assisted coding environment and show I can research + improve how the agent works with me.

## 1. What I Did
- Used VS Code (my daily driver) and made sure GitHub Copilot + Copilot Chat were set up and signed in.
- For MCP setup: Created `.vscode/mcp.json` with a basic http config (placeholder URL/auth since I couldn't access the exact Tenx MCP Analysis Documentation publicly — assumed standard MCP pattern from VS Code/GitHub docs). Ran "MCP: Add Server" and "MCP: List Servers" commands. Kept Copilot active for all prompts so interactions could log if connected.
- Researched Boris Cherny's workflow thread on X (main one from Jan 31, 2026 — he posted ~10 tips from the Claude Code team). Key ideas I pulled: always start in plan mode, update rules after mistakes to build "memory", add verification steps, use parallel/subagents thinking, keep rules concise + example-heavy.
- Updated `.github/copilot-instructions.md`: Started with my project-specific rules for the quiz website (HTML/CSS/JS standards, accessibility, etc.), then added a new "Agent Workflow Rules" section inspired by Boris. Tested multiple times — asked Copilot the same quiz feature prompt (e.g., "Help implement scoring and feedback") before and after updates to compare.
- Pushed everything to my public repo, including this report.

Final rules file is in `.github/copilot-instructions.md` (added workflow section at top).

## 2. What Worked
- Rules changes had clear impact: Before, Copilot gave direct code. After adding plan mode + verification from Boris, it started outlining steps first and suggesting checks (e.g., "Verify with empty questions" or "Test accessibility"). This made outputs more reliable and closer to how I think (step-by-step, catch bugs early).
- Project rules stayed strong — Copilot respected semantic HTML, BEM, error handling when I prompted for quiz parts.
- Copilot Chat responded well overall; MCP commands showed up in some tests.

## 3. What Didn't Work (Challenges & Fixes)
- Tenx MCP: Couldn't fully connect/log to 10 Academy's server (no public docs found for exact URL/key — tried http type, headers placeholder, restarted VS Code). Troubleshot by checking syntax, searching for similar MCP setups, keeping Copilot open anyway for live interactions.
- First rules version was a bit long — Copilot sometimes skipped parts. Shortened + added examples (like Boris recommends).
- No easy parallel sessions in VS Code Copilot (unlike Boris's git worktrees + multiple Claudes) — used separate chat tabs instead.

## 4. Insights Gained
Rules make the AI feel more like a partner that understands my style. Adding Boris's plan-first + verification ideas shifted behavior from "just code" to "think + check + code" — exactly what I want for clean, accessible projects like this quiz app. It aligns with my thought pattern: careful planning reduces bugs, and self-updates prevent repeating errors. Even partial MCP showed how agents could get better with external tools/logs.

This was fun and eye-opening  made me want to keep experimenting with rules and agent workflows.

Thanks!
Abenezer
