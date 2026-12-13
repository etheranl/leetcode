# [4102. 统计有效子字符串 I (Count Valid Substrings I)](https://leetcode.cn/problems/count-valid-substrings-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-valid-substrings-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-valid-substrings-i/description/) | 源码：[JavaScript](./4102%20Count%20Valid%20Substrings%20I.js) · [Go](./4102%20Count%20Valid%20Substrings%20I.go) · [Rust](./4102%20Count%20Valid%20Substrings%20I.rs)

## 题目描述

<p>给你一个仅由字符 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code> 组成的字符串 <code>s</code>。</p>

<p>如果一个字符串不包含 <code>"abc"</code> 作为&nbsp;<strong><span data-keyword="substring-nonempty">子串</span>&nbsp;</strong>，那么它被称为&nbsp;<strong>有效的&nbsp;</strong>。</p>

<p>返回 <code>s</code> 中&nbsp;<strong>有效子串&nbsp;</strong>的数量。起始或结束下标不同的子串分别计数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abac"</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<p>以下子串不包含 <code>"abc"</code> 作为子串：</p>

<ul>
	<li><code>s[0..0] = "a"</code></li>
	<li><code>s[0..1] = "ab"</code></li>
	<li><code>s[0..2] = "aba"</code></li>
	<li><code>s[0..3] = "abac"</code></li>
	<li><code>s[1..1] = "b"</code></li>
	<li><code>s[1..2] = "ba"</code></li>
	<li><code>s[1..3] = "bac"</code></li>
	<li><code>s[2..2] = "a"</code></li>
	<li><code>s[2..3] = "ac"</code></li>
	<li><code>s[3..3] = "c"</code></li>
</ul>

<p>因此，答案是 10。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc"</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>以下子串不包含 <code>"abc"</code> 作为子串：</p>

<ul>
	<li><code>s[0..0] = "a"</code></li>
	<li><code>s[0..1] = "ab"</code></li>
	<li><code>s[1..1] = "b"</code></li>
	<li><code>s[1..2] = "bc"</code></li>
	<li><code>s[2..2] = "c"</code>​​​​​​​</li>
</ul>

<p>因此，答案是 5。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "ac"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code> 中的所有子串都不包含 <code>"abc"</code> 作为子串​​​​​​​。因此，答案是 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code>​​​​​​​</li>
	<li><code>s</code> 仅由字符 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 统计不含子串 `"abc"` 的有效子串个数，只需按右端点 $i$ 从左到右计数。
>
> 对固定的右端点 $i$，设在 $i$ 及其之前最后一次出现的 `"abc"` 的起始下标为 $\textit{last}$（尚未出现则记为 $-1$）。子串 $s[l..i]$ 不含 `"abc"`，当且仅当左端点 $l$ 严格大于 $\textit{last}$，否则该子串就会完整包含 $s[\textit{last}..\textit{last}+2]$。
>
> 因此以 $i$ 结尾的有效子串左端点恰好可以取 $[\textit{last} + 1, i]$ 中的任意下标，共有 $i - \textit{last}$ 个。

初始化答案 $\textit{result} = 0$，以及最近一次出现的 `"abc"` 起始下标 $\textit{last} = -1$。

从 $i = 0$ 到 $n - 1$ 遍历字符串 $s$：

1. 若 $i \ge 2$ 且 $s[i - 2] = \text{'a'}$、$s[i - 1] = \text{'b'}$、$s[i] = \text{'c'}$，说明在 $[i - 2, i]$ 处出现了新的 `"abc"`，更新 $\textit{last} = i - 2$。
2. 将以 $i$ 结尾的有效子串个数 $i - \textit{last}$ 累加到 $\textit{result}$ 中。

遍历结束后返回 $\textit{result}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> To count valid substrings that do not contain the substring `"abc"`, we simply scan the right endpoint $i$ from left to right.
>
> For a fixed right endpoint $i$, let $\textit{last}$ be the starting index of the latest occurrence of `"abc"` ending at or before $i$ ($-1$ if none has appeared yet). A substring $s[l..i]$ excludes `"abc"` if and only if its left endpoint $l$ is strictly greater than $\textit{last}$; otherwise the substring would fully contain $s[\textit{last}..\textit{last}+2]$.
>
> Hence the valid left endpoints for substrings ending at $i$ can be any index in $[\textit{last} + 1, i]$, giving $i - \textit{last}$ valid substrings.

Initialize the answer $\textit{result} = 0$ and the starting index of the most recent occurrence of `"abc"` as $\textit{last} = -1$.

Traverse the string $s$ from $i = 0$ to $n - 1$:

1. If $i \ge 2$ and $s[i - 2] = \text{'a'}$, $s[i - 1] = \text{'b'}$, and $s[i] = \text{'c'}$, a new `"abc"` appears at $[i - 2, i]$, so update $\textit{last} = i - 2$.
2. Add $i - \textit{last}$, the number of valid substrings ending at $i$, to $\textit{result}$.

Return $\textit{result}$ after the traversal completes.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化结果 result = 0 与最近 abc 起点 last = -1"]
    A --> B["从左到右遍历右端点下标 i"]
    B --> C{"s[i-2..i] 恰好为 abc?"}
    C -->|"是"| D["更新 last = i - 2"]
    C -->|"否"| E["累加不含 abc 的有效左端点数 result += i - last"]
    D --> E
    E --> B
    B -->|"遍历结束"| Z(["返回 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4102 Count Valid Substrings I.js](./4102%20Count%20Valid%20Substrings%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-valid-substrings-i/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countValidSubstrings = function(s) {
  let result = 0;
  let last = -1;
  for (let i = 0; i < s.length; i++) {
    if (i >= 2 && s[i - 2] === 'a' && s[i - 1] === 'b' && s[i] === 'c') {
      last = i - 2;
    }
    result += i - last;
  }
  return result;
};
```

### Go

> 源码：[4102 Count Valid Substrings I.go](./4102%20Count%20Valid%20Substrings%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-valid-substrings-i/description/

func countValidSubstrings1(s string) (ans int64) {
	prev := make([][3]int, len(s)+1)
	last := [3]int{}
	for i, ch := range s {
		i++              // 下标从 1 开始，这样可以用 0 表示不存在
		last[ch-'a'] = i // 维护最近的每种字母的下标
		prev[i] = last
		left := prev[prev[last[2]][1]][0] // 最近的 'c' 的最近的 'b' 的最近的 'a' 的下标
		ans += int64(i - left)            // 子串左端点最小值为 left+1
	}
	return
}

func countValidSubstrings(s string) (ans int64) {
	lastA, lastAB, lastABC := -1, -1, -1
	for i, ch := range s {
		if ch == 'a' {
			lastA = i
		} else if ch == 'b' {
			lastAB = lastA
		} else {
			lastABC = lastAB
		}
		ans += int64(i - lastABC) // 子串左端点最小值为 lastABC+1
	}
	return
}
```

### Rust

> 源码：[4102 Count Valid Substrings I.rs](./4102%20Count%20Valid%20Substrings%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-valid-substrings-i/description/

impl Solution {
    pub fn count_valid_substrings(s: String) -> i64 {
        let mut expected = b'a';
        let mut length = 0;
        let mut result = 0;

        for c in s.bytes() {
            'block: {
                if c == expected {
                    if c == b'c' {
                        expected = b'a';
                        length = 2;

                        break 'block;
                    }

                    expected += 1;
                } else {
                    expected = if c == b'a' { b'b' } else { b'a' };
                }

                length += 1;
            }

            result += length;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4102](https://leetcode.cn/problems/count-valid-substrings-i/description/) · [LeetCode #4102](https://leetcode.com/problems/count-valid-substrings-i/description/)。
