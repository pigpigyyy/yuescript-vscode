# Changelog
### $0.2.15$
    - Keep punctuation intact during rapid autocomplete and avoid duplicating the rest of an identifier.
    - Stop underlining whitespace after capitalized variable names.
### $0.2.14$
    - Add the `rewrite` option in `yueconfig.yue` to align generated Lua line numbers with the YueScript source on save, like `yue -r`.
### $0.2.13$
    - Improve syntax highlighting for function parameters, member parameters, commas, and default values.
    - Fix highlighting for nested function signatures and parameterless arrows.
### $0.2.12$
    - Add Enter indentation for block keywords and function arrows, with fixes for inline statements, quoted strings, comments, and nested return expressions.
    - Stop automatically closing `<` with `>` when typing comparisons.
### $0.2.11$
    - Remove unnecessary parentheses from control-flow and operator snippets.
### $0.2.10$
    - Hide the Yue and LuaLS subprocess console windows on Windows.
    - Fix syntax highlighting when identifiers begin with `and` or `or`.
    - Use lax Yue checks only for completion, signature help, and type inference fallbacks.
### $0.2.1$
    - Warn about undeclared global variables by enabling Yue's `lint_global` checks and surfacing them as editor diagnostics.
    - Support `cojson` (alongside `cjson`/`json`) for serializing messages between the extension and Yue runtime.
### $0.2.0$
    - Replaced the Bun-based LSP experiment with a lightweight `yue` subprocess that streams diagnostics while you edit.
    - Shipped a simplified runtime `server.yue` and removed generated parser artifacts to reduce the published bundle size.
### $0.1.1$
    - Introduced an experimental LSP client/server scaffold powered by Bun, including message transport helpers.
    - Added a Peggy-generated Yue parser, semantic highlighter utilities, and supporting build tooling.
### $0.1.0$
    - Greatly expanded snippet coverage for Lua/Yue standard libraries and control flow constructs.
    - Migrated the TextMate grammar to a JSON5 source with new generators and demo fixtures for validation.
### $0.0.7$
    Improved & added more snippets.
### $0.0.6$
    Added basic Snippets.
### $0.0.1$
    Initial release of the extension.
