# [1678. 设计 Goal 解析器 (Goal Parser Interpretation)](https://leetcode.cn/problems/goal-parser-interpretation/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/goal-parser-interpretation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/goal-parser-interpretation/description/) | 源码：[JavaScript](./1678%20Goal%20Parser%20Interpretation.js) · [Go](./1678%20Goal%20Parser%20Interpretation.go) · [Rust](./1678%20Goal%20Parser%20Interpretation.rs)

## 题目描述

<p>请你设计一个可以解释字符串 <code>command</code> 的 <strong>Goal 解析器</strong> 。<code>command</code> 由 <code>"G"</code>、<code>"()"</code> 和/或 <code>"(al)"</code> 按某种顺序组成。Goal 解析器会将 <code>"G"</code> 解释为字符串 <code>"G"</code>、<code>"()"</code> 解释为字符串 <code>"o"</code> ，<code>"(al)"</code> 解释为字符串 <code>"al"</code> 。然后，按原顺序将经解释得到的字符串连接成一个字符串。</p>

<p>给你字符串 <code>command</code> ，返回<em> </em><strong>Goal<em><strong> </strong></em>解析器 </strong>对<em> </em><code>command</code> 的解释结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>command = "G()(al)"
<strong>输出：</strong>"Goal"
<strong>解释：</strong>Goal 解析器解释命令的步骤如下所示：
G -&gt; G
() -&gt; o
(al) -&gt; al
最后连接得到的结果是 "Goal"
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>command = "G()()()()(al)"
<strong>输出：</strong>"Gooooal"
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>command = "(al)G(al)()()G"
<strong>输出：</strong>"alGalooG"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= command.length &lt;= 100</code></li>
	<li><code>command</code> 由 <code>"G"</code>、<code>"()"</code> 和/或 <code>"(al)"</code> 按某种顺序组成</li>
</ul>

## 解题思路（中文）

### 方法一：字符串替换

> **思考**
>
> 命令只由 `G`、`()`、`(al)` 拼成，长度不超过 $100$。把 `()` 换成 `o`、`(al)` 换成 `al` 即完成解析。

根据题意，只需要将字符串 $\textit{command}$ 中的 `"()"` 替换为 `'o'`，`"(al)"` 替换为 `"al"` 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $\textit{command}$ 的长度。

## Solution Explanation (English)

### Solution 1: String Replacement

> **Thinking**
>
> The command is only `G`, `()`, and `(al)`, length at most $100$. Replacing `()` with `o` and `(al)` with `al` is the parse.

According to the problem, we only need to replace `"()"` with `'o'` and `"(al)"` with `"al"` in the string `command`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入命令字符串 command"]) --> A["扫描字符串解析指令片段"]
    A --> B{"匹配当前片段类型"}
    B -->|"G"| C["保留字符 G"]
    B -->|"()"| D["替换为字符 o"]
    B -->|"(al)"| E["替换为子串 al"]
    C --> Z(["拼接所有替换结果返回"])
    D --> Z
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1678 Goal Parser Interpretation.js](./1678%20Goal%20Parser%20Interpretation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/goal-parser-interpretation/description/
 */

/**
 * @param {string} command
 * @return {string}
 */
function interpret(command) {
    return command.replace(/\(\)/g, 'o').replace(/\(al\)/g, 'al');
}
```

### Go

> 源码：[1678 Goal Parser Interpretation.go](./1678%20Goal%20Parser%20Interpretation.go)

```go
// @desc see:https://leetcode.com/problems/goal-parser-interpretation/description/

func interpret(command string) string {
	command = strings.ReplaceAll(command, "()", "o")
	command = strings.ReplaceAll(command, "(al)", "al")
	return command
}
```

### Rust

> 源码：[1678 Goal Parser Interpretation.rs](./1678%20Goal%20Parser%20Interpretation.rs)

```rust
// @desc see:https://leetcode.com/problems/goal-parser-interpretation/description/

impl Solution {
    pub fn interpret(command: String) -> String {
        command.replace("()", "o").replace("(al)", "al")
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1678](https://leetcode.cn/problems/goal-parser-interpretation/description/) · [LeetCode #1678](https://leetcode.com/problems/goal-parser-interpretation/description/)。
