# [3084. 统计以给定字符开头和结尾的子字符串总数 (Count Substrings Starting and Ending with Given Character)](https://leetcode.cn/problems/count-substrings-starting-and-ending-with-given-character/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-substrings-starting-and-ending-with-given-character/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/description/) | 源码：[JavaScript](./3084%20Count%20Substrings%20Starting%20and%20Ending%20with%20Given%20Character.js) · [Go](./3084%20Count%20Substrings%20Starting%20and%20Ending%20with%20Given%20Character.go) · [Rust](./3084%20Count%20Substrings%20Starting%20and%20Ending%20with%20Given%20Character.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个字符 <code>c </code>。返回在字符串 <code>s</code> 中并且以 <code>c</code> 字符开头和结尾的<span data-keyword="substring-nonempty">非空子字符串</span>的总数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">s = "abada", c = "a"</span></p>

<p><strong>输出：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">6</span></p>

<p><strong>解释：</strong>以 <code>"a"</code> 开头和结尾的子字符串有： <code>"<strong><u>a</u></strong>bada"</code>、<code>"<u><strong>aba</strong></u>da"</code>、<code>"<u><strong>abada</strong></u>"</code>、<code>"ab<u><strong>a</strong></u>da"</code>、<code>"ab<u><strong>ada</strong></u>"</code>、<code>"abad<u><strong>a</strong></u>"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">s = "zzz", c = "z"</span></p>

<p><strong>输出：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">6</span></p>

<p><strong>解释：</strong>字符串 <code>s</code> 中总共有 <code>6</code> 个子字符串，并且它们都以 <code>"z"</code> 开头和结尾。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 和 <code>c</code> 均由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 子串须以同一给定字符起止。 $n \le 10^5$，不能枚举两端。
>
> 每个 $c$ 都可作左端或右端：单独一个 $c$ 是合法子串，任意两个 $c$ 又确定唯一一段。
>
> 若 $c$ 出现 $\textit{cnt}$ 次，答案为 $\textit{cnt}+\textit{cnt}(\textit{cnt}-1)/2$。

我们可以先统计字符串 $s$ 中字符 $c$ 的个数，记为 $\textit{cnt}$。

每个 $c$ 字符可以单独作为一个子字符串，所以有 $\textit{cnt}$ 个子字符串满足条件。每个 $c$ 字符可以和其他 $c$ 字符组成一个满足条件的子字符串，所以有 $\frac{\textit{cnt} \times (\textit{cnt} - 1)}{2}$ 个子字符串满足条件。

所以答案为 $\textit{cnt} + \frac{\textit{cnt} \times (\textit{cnt} - 1)}{2}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> A substring must start and end with the same given character. $n \le 10^5$, so we cannot enumerate ends.
>
> Every occurrence of $c$ is a singleton, and every pair of occurrences determines one more substring.
>
> If $c$ appears $\textit{cnt}$ times the answer is $\textit{cnt}+\textit{cnt}(\textit{cnt}-1)/2$.

First, we can count the number of character $c$ in string $s$, denoted as $\textit{cnt}$.

Each character $c$ can form a substring on its own, so there are $\textit{cnt}$ substrings that meet the condition. Each character $c$ can form a substring with other $c$ characters, so there are $\frac{\textit{cnt} \times (\textit{cnt} - 1)}{2}$ substrings that meet the condition.

Therefore, the answer is $\textit{cnt} + \frac{\textit{cnt} \times (\textit{cnt} - 1)}{2}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与字符 c"]) --> A["遍历 s 统计字符 c 的出现次数 cnt"]
    A --> B["单字符子串共 cnt 个"]
    B --> C["任选两处 c 配对共 cnt*(cnt-1)/2 个"]
    C --> D["求和 ans = cnt + cnt*(cnt-1)/2"]
    D --> Z(["返回子字符串总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3084 Count Substrings Starting and Ending with Given Character.js](./3084%20Count%20Substrings%20Starting%20and%20Ending%20with%20Given%20Character.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/description/
 */

/**
 * @param {string} s
 * @param {character} c
 * @return {number}
 */
function countSubstrings(s, c) {
    const cnt = s.split('').filter((ch)=>ch === c).length;
    return cnt + Math.floor(cnt * (cnt - 1) / 2);
}
```

### Go

> 源码：[3084 Count Substrings Starting and Ending with Given Character.go](./3084%20Count%20Substrings%20Starting%20and%20Ending%20with%20Given%20Character.go)

```go
// @desc see:https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/description/

func countSubstrings(s string, c byte) int64 {
	cnt := int64(strings.Count(s, string(c)))
	return cnt + cnt*(cnt-1)/2
}
```

### Rust

> 源码：[3084 Count Substrings Starting and Ending with Given Character.rs](./3084%20Count%20Substrings%20Starting%20and%20Ending%20with%20Given%20Character.rs)

```rust
// @desc see:https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/description/

impl Solution {
    pub fn count_substrings(s: String, c: char) -> i64 {
        let c = c as u8;
        let count = u64::from(s.bytes().fold(0, |sum, x| sum + u32::from(x == c)));

        (count * (count + 1) / 2).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3084](https://leetcode.cn/problems/count-substrings-starting-and-ending-with-given-character/description/) · [LeetCode #3084](https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/description/)。
