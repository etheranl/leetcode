# [796. 旋转字符串 (Rotate String)](https://leetcode.cn/problems/rotate-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`字符串匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/rotate-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rotate-string/description/) | 源码：[JavaScript](./796%20Rotate%20String.js) · [Go](./796%20Rotate%20String.go) · [Rust](./796%20Rotate%20String.rs)

## 题目描述

<p>给定两个字符串, <code>s</code>&nbsp;和&nbsp;<code>goal</code>。如果在若干次旋转操作之后，<code>s</code>&nbsp;能变成&nbsp;<code>goal</code>&nbsp;，那么返回&nbsp;<code>true</code>&nbsp;。</p>

<p><code>s</code>&nbsp;的 <strong>旋转操作</strong> 就是将&nbsp;<code>s</code> 最左边的字符移动到最右边。&nbsp;</p>

<ul>
	<li>例如, 若&nbsp;<code>s = 'abcde'</code>，在旋转一次之后结果就是<code>'bcdea'</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcde", goal = "cdeab"</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>将 <code>s</code> 向左旋转 2 个位置，即可将 <code>"ab"</code> 移动到字符串末尾，得到 <code>"cdeab"</code>，与 <code>goal</code> 相等。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcde", goal = "abced"</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>无论对 <code>s</code> 进行多少次旋转，都无法得到 <code>"abced"</code>。由于字符的相对顺序不同，因此 <code>goal</code> 不是 <code>s</code> 的旋转结果。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length, goal.length &lt;= 100</code></li>
	<li><code>s</code>&nbsp;和&nbsp;<code>goal</code>&nbsp;由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 判断 $\textit{goal}$ 是否为 $s$ 的旋转。长度不同则否；否则 $\textit{goal}$ 必是 $s+s$ 的子串，一次查找即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Is $\textit{goal}$ a rotation of $s$? Unequal lengths fail; otherwise $\textit{goal}$ is a substring of $s+s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 goal"]) --> A{"s 与 goal 长度相等?"}
    A -->|"否"| Z1(["返回 false"])
    A -->|"是"| B["构造倍长字符串 s + s"]
    B --> C{"goal 是 s + s 的子串?"}
    C -->|"是"| Z2(["返回 true"])
    C -->|"否"| Z1
```

## 代码实现 / Implementation

### JavaScript

> 源码：[796 Rotate String.js](./796%20Rotate%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rotate-string/description/
 */

/**
 * @param {string} s
 * @param {string} goal
 * @return {boolean}
 */
function rotateString(s, goal) {
    return s.length === goal.length && (goal + goal).includes(s);
}
```

### Go

> 源码：[796 Rotate String.go](./796%20Rotate%20String.go)

```go
// @desc see:https://leetcode.com/problems/rotate-string/description/

func rotateString(s string, goal string) bool {
	return len(s) == len(goal) && strings.Contains(s+s, goal)
}
```

### Rust

> 源码：[796 Rotate String.rs](./796%20Rotate%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/rotate-string/description/

impl Solution {
    pub fn rotate_string(s: String, goal: String) -> bool {
        s.len() == goal.len() && (s.clone() + &s).contains(&goal)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #796](https://leetcode.cn/problems/rotate-string/description/) · [LeetCode #796](https://leetcode.com/problems/rotate-string/description/)。
