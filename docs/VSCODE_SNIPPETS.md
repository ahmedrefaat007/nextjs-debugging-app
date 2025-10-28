# VS Code Snippets

Location: `.vscode/snippets/`

This document lists the project snippets and how to use them.

Available snippet files:
- `react-components.code-snippets`
  - rfc-tsx — TypeScript React functional component scaffold
  - rfc-jsx — JavaScript React functional component scaffold
  - rmemo — TypeScript React memo component
- `typescript-interfaces.code-snippets`
  - ts-interface — Basic TypeScript interface
  - ts-type — Type alias
  - ts-enum — Enum scaffold
  - ts-props — Props interface with readonly/optional examples
- `hooks.code-snippets`
  - use-state — typed useState
  - use-effect — useEffect with cleanup
  - use-ref — typed useRef
  - use-callback — useCallback scaffold
  - use-memo — useMemo scaffold
  - use-fetch — typed useFetch custom hook scaffold

Usage:
1. Open a file with the matching language (e.g., `.tsx` for `rfc-tsx`).
2. Type the snippet prefix (e.g., `rfc-tsx`) and press Tab.
3. Tab through placeholders to fill values.

Notes:
- Snippets include inline placeholders and are intentionally minimal — adapt them to project conventions as needed.
- Add or update snippets by editing the JSON files in `.vscode/snippets/`.