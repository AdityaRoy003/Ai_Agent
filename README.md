# 💎 Deterministic UI Architect (Claude-Code Style)

An advanced, multi-agent AI workbench designed to convert natural language descriptions into high-fidelity React interfaces using a strictly **Deterministic Component Library**. This system ensures 100% reproducibility, architectural safety, and professional-grade iterative refinement.

![Architecture Layout](file:///C:/Users/adity/.gemini/antigravity/brain/78fc5089-a562-449e-988a-3389351ea682/ui_orchestration_verify.webp)

---

## ✨ Key Features

### 1. Claude-Style 3-Pane Workspace
*   **AI Chat & Architect's Plan (Left)**: Full visibility into the Agent's reasoning, including the internal logical blueprint.
*   **Editable Blueprint (Middle)**: A high-performance, syntax-highlighted editor that syncs in real-time with the live environment.
*   **Live Preview (Right)**: A sandboxed, interactive environment for immediate visual feedback.

### 2. Multi-Agent Orchestration
*   **Planner**: Analyzes intent and drafts a structured JSON blueprint using the fixed library.
*   **Generator**: Performs **Surgical Updates** on the source code, preserving existing logic while adding new features.
*   **Explainer**: Provides plain-English analysis of architectural decisions.

### 3. Safety & Determinism
*   **Component Whitelisting**: Strictly enforced via static analysis to prevent non-deterministic code.
*   **No Arbitrary Styling**: Forbids inline styles and custom CSS to maintain a unified design system.
*   **Interactivity Support**: Built-in support for React hooks (`useState`, `useEffect`) and functional event handlers.

### 4. Version History & Rollback
*   **Architectural Timeline**: Every generation is versioned and clickable. Revert to any previous state instantly without losing context.

---

## 🚀 Technical Stack

- **Framework**: Next.js 15 (App Router / Turbopack)
- **Styling**: Tailwind CSS v4 (Modern @theme architecture)
- **AI Core**: OpenAI SDK 
- **Transpilation**: Babel Standalone (In-browser rendering logic)
- **Animations**: Framer Motion

---

## 🛠️ Environment Setup

1.  **Clone & Install**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env.local` file with the following:
    ```env
    OPENAI_API_KEY=your_key_here
    API_BASE_URL=https://api.bytez.com/v1
    API_MODEL=meta-llama/Meta-Llama-3.1-8B-Instruct
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

---

## 🛡️ Safety Enforcement

The system uses a custom **Static Analysis Validator** that scans AI code before rendering:
1.  **Whitelist Check**: Only components like `Button`, `Sidebar`, `Table`, etc., are allowed.
2.  **Style Check**: Rejects `style={{...}}` and arbitrary Tailwind tokens like `bg-[#hex]`.
3.  **Type Check**: Inclusive of all common DOM/React types (`HTMLFormElement`, `MouseEvent`, etc.) for stable type annotations.

---

## 📈 Future Roadmap
- [ ] Real-time token streaming for chat responses.
- [ ] Multi-file architectural generation.
- [ ] Integrated unit testing for generated components.
- [ ] Visual diff comparison between versions.

---

