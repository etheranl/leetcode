# Contributing / 参与贡献

Thank you for contributing to **Sieve — LeetCode Tri-Language Atlas (`JS · Go · Rust`)**!  
感谢为本项目贡献力量！

## Guidelines / 贡献规范

1. **Zero-Dependency JavaScript / 零外部依赖纯 JS**
   - All `.js` solutions must run cleanly in standalone Node.js (`>= 18`) and on LeetCode without relying on platform-injected globals (`PriorityQueue`, `MinPriorityQueue`, `MaxPriorityQueue`, `AvlTree`, `_`).
   - Watch JS pitfalls: use `BigInt` for `10^9 + 7` modular multiplication, avoid 32-bit bitwise truncation above `2^31 - 1`, and always pass `(a, b) => a - b` to `Array.prototype.sort`.

2. **Stdlib-Only Go / 纯标准库 Go**
   - All `.go` solutions must follow LeetCode's top-level function / struct signature (no `package main`), use only the Go standard library (no third-party `github.com/...` imports), and keep balanced syntax.
   - Reusable generic helpers are provided in [templates/go/templates.go](templates/go/templates.go).

3. **Stdlib-Only `rustc`-Verified Rust / 纯 `std` 可编译 Rust**
   - All `.rs` solutions must compile cleanly under `rustc --edition=2024` using only `std` (no external crates like `rand`).
   - Do not leave trailing `/** ... */` doc comments at end-of-file without a following item.
   - Reusable helpers & unit tests are provided in [templates/rust/templates.rs](templates/rust/templates.rs).

4. **Documentation & Diagrams / 题解文档与图示**
   - Every problem directory under `solutions/XXXX Title/` contains a `README.md` with Chinese statement, bilingual (CN/EN) explanation, a GitHub-safe Mermaid diagram (`flowchart TD` / `LR` with quoted labels and no raw `<`/`>`), embedded `JavaScript` / `Go` / `Rust` code blocks, and upstream attributions.

5. **Verify Before Opening a PR / 提交前校验**
   ```bash
   npm test
   rustc --edition=2024 --test templates/rust/templates.rs -o /tmp/rs_tpl && /tmp/rs_tpl && rm -f /tmp/rs_tpl
   ```
   If you have cached statements in `.cache/q/`, you can also test JS solutions against LeetCode examples:
   ```bash
   node scripts/lc.js test <problem-id>
   ```
