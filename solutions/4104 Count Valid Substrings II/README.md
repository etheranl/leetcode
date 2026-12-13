# [4104. 统计有效子字符串 II (Count Valid Substrings II)](https://leetcode.cn/problems/count-valid-substrings-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-valid-substrings-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-valid-substrings-ii/description/) | 源码：[JavaScript](./4104%20Count%20Valid%20Substrings%20II.js) · [Go](./4104%20Count%20Valid%20Substrings%20II.go) · [Rust](./4104%20Count%20Valid%20Substrings%20II.rs)

## 题目描述

<p>给你一个仅由字符 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code> 组成的字符串 <code>s</code>。</p>

<p>如果一个字符串不包含 <code>"abc"</code> 作为&nbsp;<strong><span data-keyword="subsequence-string">子序列</span>&nbsp;</strong>，那么它被称为&nbsp;<strong>有效的&nbsp;</strong>。</p>

<p>返回 <code>s</code> 中&nbsp;<strong>有效<span data-keyword="substring-nonempty">子串</span>&nbsp;</strong>的数量。起始或结束下标不同的子串分别计数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abac"</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>以下子串不包含 <code>"abc"</code> 作为子序列：</p>

<ul>
	<li><code>s[0..0] = "a"</code></li>
	<li><code>s[0..1] = "ab"</code></li>
	<li><code>s[0..2] = "aba"</code></li>
	<li><code>s[1..1] = "b"</code></li>
	<li><code>s[1..2] = "ba"</code></li>
	<li><code>s[1..3] = "bac"</code></li>
	<li><code>s[2..2] = "a"</code></li>
	<li><code>s[2..3] = "ac"</code></li>
	<li><code>s[3..3] = "c"</code></li>
</ul>

<p>因此，答案是 9。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc"</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>以下子串不包含 <code>"abc"</code> 作为子序列：</p>

<ul>
	<li><code>s[0..0] = "a"</code></li>
	<li><code>s[0..1] = "ab"</code></li>
	<li><code>s[1..1] = "b"</code></li>
	<li><code>s[1..2] = "bc"</code></li>
	<li><code>s[2..2] = "c"</code></li>
</ul>

<p>因此，答案是 5。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "ac"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code> 中的所有子串都不包含 <code>"abc"</code>​​​​​​​ 作为子序列。因此，答案是 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code>​​​​​​​</li>
	<li><code>s</code> 仅由字符 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（维护最晚左端点）

> **思考**
>
> 若直接枚举所有子串再判断是否包含子序列 `"abc"`，需要 $O(n^2)$ 时间，而 $n \le 10^5$ 要求线性算法。
>
> 考虑固定子串右端点 $i$：若已知使得子串 $s[l..i]$ 包含子序列 `"abc"` 的**最大**左端点 $\textit{dp}_2$，那么所有左端点 $l \in [\textit{dp}_2 + 1, i]$ 的子串都不包含 `"abc"`，共有 $i - \textit{dp}_2$ 个。
>
> 要递推 $\textit{dp}_2$，只需顺带维护子序列 `"a"` 和 `"ab"` 对应的最大左端点 $\textit{dp}_0$ 与 $\textit{dp}_1$，一次遍历即可全部更新。

从左到右遍历下标 $i$，维护三个状态（初始均为 $-1$，表示尚未出现对应子序列）：

- $\textit{dp}_0$：使得 $s[l..i]$ 包含子序列 `"a"` 的最大左端点 $l$（即最近一次出现 `'a'` 的下标）；
- $\textit{dp}_1$：使得 $s[l..i]$ 包含子序列 `"ab"` 的最大左端点 $l$；
- $\textit{dp}_2$：使得 $s[l..i]$ 包含子序列 `"abc"` 的最大左端点 $l$。

由于包含 `"abc"` 必然先包含 `"ab"`，包含 `"ab"` 必然先包含 `"a"`，因此在整个过程中始终满足不变式 $\textit{dp}_2 \le \textit{dp}_1 \le \textit{dp}_0$。据此，遇到字符 $s[i]$ 时的转移可直接写作：

- 若 $s[i] = \text{'a'}$，则 $\textit{dp}_0 = i$；
- 若 $s[i] = \text{'b'}$，任何以 $i$ 结尾的 `"ab"` 最大左端点就是当前的 $\textit{dp}_0$，而 $\textit{dp}_0 \ge \textit{dp}_1$，故直接令 $\textit{dp}_1 = \textit{dp}_0$；
- 若 $s[i] = \text{'c'}$，同理 $\textit{dp}_1 \ge \textit{dp}_2$，直接令 $\textit{dp}_2 = \textit{dp}_1$。

更新完毕后，以 $i$ 结尾的有效子串左端点恰好为 $[\textit{dp}_2 + 1, i]$，数量为 $i - \textit{dp}_2$。将其累加到答案中即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 `s` 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Maintaining Latest Left Endpoints)

> **Thinking**
>
> Enumerating every substring and checking whether it contains `"abc"` as a subsequence takes $O(n^2)$ time, whereas $n \le 10^5$ requires a linear-time algorithm.
>
> Fix the right endpoint $i$ of the substring: if we know the **largest** left endpoint $\textit{dp}_2$ such that $s[l..i]$ contains `"abc"` as a subsequence, then every substring with left endpoint $l \in [\textit{dp}_2 + 1, i]$ does not contain `"abc"`, giving $i - \textit{dp}_2$ valid substrings.
>
> To transition $\textit{dp}_2$, we only need to maintain the largest left endpoints $\textit{dp}_0$ and $\textit{dp}_1$ for subsequences `"a"` and `"ab"`, updating all three states in a single pass.

Traverse index $i$ from left to right and maintain three states (all initialized to $-1$, indicating that the corresponding subsequence has not appeared yet):

- $\textit{dp}_0$: the largest left endpoint $l$ such that $s[l..i]$ contains `"a"` as a subsequence (i.e., the most recent index of `'a'`);
- $\textit{dp}_1$: the largest left endpoint $l$ such that $s[l..i]$ contains `"ab"` as a subsequence;
- $\textit{dp}_2$: the largest left endpoint $l$ such that $s[l..i]$ contains `"abc"` as a subsequence.

Since containing `"abc"` requires first containing `"ab"`, and containing `"ab"` requires first containing `"a"`, the invariant $\textit{dp}_2 \le \textit{dp}_1 \le \textit{dp}_0$ holds throughout. Accordingly, when processing $s[i]$, the transitions are:

- If $s[i] = \text{'a'}$, set $\textit{dp}_0 = i$;
- If $s[i] = \text{'b'}$, the largest left endpoint of any `"ab"` ending at $i$ is the current $\textit{dp}_0$, and since $\textit{dp}_0 \ge \textit{dp}_1$, directly set $\textit{dp}_1 = \textit{dp}_0$;
- If $s[i] = \text{'c'}$, similarly $\textit{dp}_1 \ge \textit{dp}_2$, so directly set $\textit{dp}_2 = \textit{dp}_1$.

After updating, the valid left endpoints for substrings ending at $i$ are exactly $[\textit{dp}_2 + 1, i]$, giving a count of $i - \textit{dp}_2$. Accumulate this into the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string `s`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化最晚起点 dp0 = dp1 = dp2 = -1 与 result = 0"]
    A --> B["遍历下标 i 与字符 ch = s[i]"]
    B --> C{"判断字符 ch 类型?"}
    C -->|"ch == a"| D["更新 dp0 = i"]
    C -->|"ch == b"| E["更新 dp1 = dp0"]
    C -->|"ch == c"| F["更新 dp2 = dp1"]
    D --> G["累加不含子序列 abc 的子串数 result += i - dp2"]
    E --> G
    F --> G
    G --> B
    B -->|"遍历完成"| Z(["返回 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4104 Count Valid Substrings II.js](./4104%20Count%20Valid%20Substrings%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-valid-substrings-ii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countValidSubstrings = function(s) {
  let result = 0;
  let dp0 = -1, dp1 = -1, dp2 = -1;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === 'a') dp0 = i;
    else if (ch === 'b') dp1 = dp0;
    else if (ch === 'c') dp2 = dp1;
    result += i - dp2;
  }
  return result;
};
```

### Go

> 源码：[4104 Count Valid Substrings II.go](./4104%20Count%20Valid%20Substrings%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-valid-substrings-ii/description/

func countValidSubstrings(s string) int64 {
	var result int64
	dp0, dp1, dp2 := -1, -1, -1
	for i := 0; i < len(s); i++ {
		switch s[i] {
		case 'a':
			dp0 = i
		case 'b':
			dp1 = dp0
		case 'c':
			dp2 = dp1
		}
		result += int64(i - dp2)
	}
	return result
}
```

### Rust

> 源码：[4104 Count Valid Substrings II.rs](./4104%20Count%20Valid%20Substrings%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-valid-substrings-ii/description/

impl Solution {
    pub fn count_valid_substrings(s: String) -> i64 {
        let mut a = 0;
        let mut ab = 0;
        let mut abc = 0;
        let mut result = 0;

        (1..).zip(s.bytes()).for_each(|(i, c)| {
            match c {
                b'a' => a = i,
                b'b' => ab = a,
                _ => abc = ab,
            }

            result += i - abc;
        });

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4104](https://leetcode.cn/problems/count-valid-substrings-ii/description/) · [LeetCode #4104](https://leetcode.com/problems/count-valid-substrings-ii/description/)。
