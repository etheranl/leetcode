# [2450. 应用操作后不同二进制字符串的数量 (Number of Distinct Binary Strings After Applying Operations) 🔒](https://leetcode.cn/problems/number-of-distinct-binary-strings-after-applying-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-distinct-binary-strings-after-applying-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-distinct-binary-strings-after-applying-operations/description/) | 源码：[JavaScript](./2450%20Number%20of%20Distinct%20Binary%20Strings%20After%20Applying%20Operations.js) · [Go](./2450%20Number%20of%20Distinct%20Binary%20Strings%20After%20Applying%20Operations.go) · [Rust](./2450%20Number%20of%20Distinct%20Binary%20Strings%20After%20Applying%20Operations.rs)

## 题目描述

<p>给定一个&nbsp;<strong>二进制&nbsp;</strong>字符串 <code>s</code> 和一个正整数 <code>k</code>。</p>

<p>你可以对字符串应用以下操作&nbsp;<strong>任意&nbsp;</strong>次数:</p>

<ul>
	<li>从 <code>s</code> 中选择任何大小为 <code>k</code> 的子字符串，将其所有字符&nbsp;<strong>翻转</strong>，即将所有 <code>1</code>&nbsp;都变成 <code>0</code>，所有 <code>0</code>&nbsp;都变成 <code>1</code>。</li>
</ul>

<p>返回<em>您可以获得的&nbsp;<strong>不同&nbsp;</strong>字符串的数量。</em>因为答案可能太大，所以对 <code>10<sup>9</sup> + 7</code>&nbsp;<strong>取模&nbsp;</strong>后返回。</p>

<p><b>注意</b>:</p>

<ul>
	<li>二进制字符串是&nbsp;<strong>仅由&nbsp;</strong>字符 <code>0</code> 和 <code>1</code> 组成的字符串。</li>
	<li>
	<p data-group="1-1">子字符串是字符串的连续部分。</p>
	</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> s = "1001", k = 3
<strong>输出:</strong> 4
<strong>解释:</strong> 我们可以获得以下字符串:
- 对字符串不应用任何操作将得到 s = "1001"。
- 对从下标 0 开始的子字符串应用一个操作，得到 s = "<u><strong>011</strong></u>1"。
- 对从下标 1 开始的子字符串应用一个操作，得到 s = "1<u><strong>110</strong></u>"。
- 对从下标 0 和 1 开始的两个子字符串都应用一个操作，得到 s = "<u><strong>0000</strong></u>"。
可以证明，我们不能获得任何其他字符串，所以答案是 4。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> s = "10110", k = 5
<strong>输出:</strong> 2
<strong>解释:</strong> 我们可以获得以下字符串:
- 对字符串不执行任何操作，将得到 s = "10110"。
- 对整个字符串应用一个操作将得到 s = "01001"。
可以证明，我们不能获得任何其他字符串，所以答案是 2。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code>&nbsp;是&nbsp;<code>0</code> 或&nbsp;<code>1</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 长度为 $k$ 的窗口翻转 $0/1$ 互不影响最终可区分的串，每个窗口有选或不选两种。长度为 $n$ 时这样的窗口有 $n-k+1$ 个，且不同翻转集合给出不同串，故答案为 $2^{n-k+1}$ 取模。

假设字符串 $s$ 长度为 $n$，那么长度为 $k$ 的子串共有 $n - k + 1$ 个，每个子串都可以翻转，因此共有 $2^{n - k + 1}$ 种翻转方式。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Flipping a length-$k$ window is an independent yes/no choice, and different subsets yield different strings. There are $n-k+1$ windows, so the count is $2^{n-k+1}$ modulo $10^9+7$.

Assume the length of the string $s$ is $n$. Then there are $n - k + 1$ substrings of length $k$, and each substring can be flipped, so there are $2^{n - k + 1}$ ways to flip.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制字符串 s 与窗口长 k"]) --> A["计算长度为 k 的可独立翻转窗口数 n = s.length - k + 1"]
    A --> B["每个窗口可独立选择翻转或不翻转，初始化 result = 1"]
    B --> C{"剩余窗口数 n 大于 0?"}
    C -->|"是"| D["result = (result × 2) mod (10^9 + 7)，n 减 1"]
    D --> C
    C -->|"否"| Z(["返回不同二进制字符串总数 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2450 Number of Distinct Binary Strings After Applying Operations.js](./2450%20Number%20of%20Distinct%20Binary%20Strings%20After%20Applying%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-distinct-binary-strings-after-applying-operations/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countDistinctStrings = function(s, k) {
  if (s.length <= 0) {
    return -1;
  }

  const MOD = 1e9 + 7;
  let n = s.length - k + 1;
  let result = 1;

  while (n > 0) {
    result = (result << 1) % MOD;
    n--;
  }

  return result;
};
```

### Go

> 源码：[2450 Number of Distinct Binary Strings After Applying Operations.go](./2450%20Number%20of%20Distinct%20Binary%20Strings%20After%20Applying%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/number-of-distinct-binary-strings-after-applying-operations/description/

func countDistinctStrings(s string, k int) int {
	const mod int = 1e9 + 7
	ans := 1
	for i := 0; i < len(s)-k+1; i++ {
		ans = (ans * 2) % mod
	}
	return ans
}
```

### Rust

> 源码：[2450 Number of Distinct Binary Strings After Applying Operations.rs](./2450%20Number%20of%20Distinct%20Binary%20Strings%20After%20Applying%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-distinct-binary-strings-after-applying-operations/description/

impl Solution {
    pub fn count_distinct_strings(s: String, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut ans = 1i64;
        let steps = s.len() - k as usize + 1;
        for _ in 0..steps {
            ans = (ans * 2) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2450](https://leetcode.cn/problems/number-of-distinct-binary-strings-after-applying-operations/description/) · [LeetCode #2450](https://leetcode.com/problems/number-of-distinct-binary-strings-after-applying-operations/description/)。
