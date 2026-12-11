# Architecture

```text
Browser / installed PWA
       |
       +-- language selector and bill form
       |
       +-- local JavaScript validation and calculations
       |
       +-- local explanation templates (offline fallback)
       |
       +-- POST /api/explain (when online)
                  |
                  +-- Python validation/calculation
                  +-- optional AI provider (API key on server only)
                  +-- local explanation fallback
```

## Design decisions

- Calculations are deterministic and do not depend on an AI model.
- AI is used only to simplify/explain already-calculated facts.
- The offline path does not call a network service.
- The app does not collect personal account identifiers.
- The server binds to localhost by default for safe local demonstration.
