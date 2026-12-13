# Contributing / 参与贡献

Thank you for contributing to this repository! / 感谢为本项目贡献力量！

## Guidelines / 贡献规范

1. **Zero-dependency JavaScript / 零外部依赖纯 JS**
   - All `.js` solutions must run cleanly in standalone Node.js (`>= 18`) and on LeetCode without relying on platform-injected globals (`PriorityQueue`, `MinPriorityQueue`, `MaxPriorityQueue`, `AvlTree`, `_`).
   - Reusable helpers are available in [templates/](templates/).

2. **Watch JavaScript Pitfalls / 注意 JS 常见陷阱**
   - Use `BigInt` when multiplying values modulo `10^9 + 7` (products exceed `Number.MAX_SAFE_INTEGER`).
   - Avoid 32-bit bitwise operators (`| 0`, `>> 1`, `<< 1`) on numbers that may exceed `2^31 - 1`.
   - Always supply a numeric comparator `(a, b) => a - b` when sorting numbers.

3. **Documentation & Diagrams / 题解文档与图示**
   - Every problem directory under `solutions/XXXX Title/` contains a `README.md` with Chinese statement, bilingual (CN/EN) explanation, a GitHub-safe Mermaid diagram (`flowchart TD` / `LR` with quoted labels and no raw `<`/`>`), embedded code, and attributions.

4. **Verify Before Opening a PR / 提交前校验**
   ```bash
   npm test
   ```
   If you have cached statements in `.cache/q/`, you can also verify against LeetCode examples:
   ```bash
   node scripts/lc.js test <problem-id>
   ```
