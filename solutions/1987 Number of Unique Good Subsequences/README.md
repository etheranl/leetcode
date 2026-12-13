# [1987. 不同的好子序列数目 (Number of Unique Good Subsequences)](https://leetcode.cn/problems/number-of-unique-good-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-unique-good-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-unique-good-subsequences/description/) | 源码：[JavaScript](./1987%20Number%20of%20Unique%20Good%20Subsequences.js) · [Go](./1987%20Number%20of%20Unique%20Good%20Subsequences.go) · [Rust](./1987%20Number%20of%20Unique%20Good%20Subsequences.rs)

## 题目描述

<p>给你一个二进制字符串&nbsp;<code>binary</code>&nbsp;。&nbsp;<code>binary</code>&nbsp;的一个 <strong>子序列</strong>&nbsp;如果是 <strong>非空</strong>&nbsp;的且没有 <b>前导</b>&nbsp;<strong>0</strong>&nbsp;（除非数字是 <code>"0"</code>&nbsp;本身），那么它就是一个 <strong>好</strong>&nbsp;的子序列。</p>

<p>请你找到&nbsp;<code>binary</code>&nbsp;<strong>不同好子序列</strong>&nbsp;的数目。</p>

<ul>
	<li>比方说，如果&nbsp;<code>binary = "001"</code>&nbsp;，那么所有 <strong>好</strong>&nbsp;子序列为&nbsp;<code>["0", "0", "1"]</code>&nbsp;，所以 <b>不同</b>&nbsp;的好子序列为&nbsp;<code>"0"</code> 和&nbsp;<code>"1"</code>&nbsp;。 注意，子序列&nbsp;<code>"00"</code>&nbsp;，<code>"01"</code>&nbsp;和&nbsp;<code>"001"</code>&nbsp;不是好的，因为它们有前导 0 。</li>
</ul>

<p>请你返回&nbsp;<code>binary</code>&nbsp;中&nbsp;<strong>不同好子序列</strong>&nbsp;的数目。由于答案可能很大，请将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong> 后返回。</p>

<p>一个 <strong>子序列</strong>&nbsp;指的是从原数组中删除若干个（可以一个也不删除）元素后，不改变剩余元素顺序得到的序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>binary = "001"
<b>输出：</b>2
<b>解释：</b>好的二进制子序列为 ["0", "0", "1"] 。
不同的好子序列为 "0" 和 "1" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>binary = "11"
<b>输出：</b>2
<b>解释：</b>好的二进制子序列为 ["1", "1", "11"] 。
不同的好子序列为 "1" 和 "11" 。</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>binary = "101"
<b>输出：</b>5
<b>解释：</b>好的二进制子序列为 ["1", "0", "1", "10", "11", "101"] 。
不同的好子序列为 "0" ，"1" ，"10" ，"11" 和 "101" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= binary.length &lt;= 10<sup>5</sup></code></li>
	<li><code>binary</code>&nbsp;只含有&nbsp;<code>'0'</code>&nbsp;和&nbsp;<code>'1'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 好子序列不以 $0$ 开头（单独的 $0$ 除外）。不同子序列若按集合计数，需避免重复拼接。
>
> $f$ 统计以 $1$ 结尾、 $g$ 统计以 $1$ 开头且以 $0$ 结尾的不同串。遇 $0$ 时旧串均可补 $0$ 更新 $g$；遇 $1$ 时可补在 $f$、 $g$ 之后或单开。
>
> 若出现过 $0$，答案再加单独的 $0$。

我们定义 $f$ 表示以 $1$ 结尾的不同好子序列的数目，定义 $g$ 表示以 $0$ 结尾的且以 $1$ 开头的不同好子序列的数目。初始时 $f = g = 0$。

对于一个二进制字符串，我们可以从左到右遍历每一位，假设当前位为 $c$，那么：

- 如果 $c = 0$，那么我们可以在 $f$ 和 $g$ 个不同的好子序列拼上 $c$，因此更新 $g = (g + f) \bmod (10^9 + 7)$；
- 如果 $c = 1$，那么我们可以在 $f$ 和 $g$ 个不同的好子序列拼上 $c$，同时还可以单独拼上 $c$，因此更新 $f = (f + g + 1) \bmod (10^9 + 7)$。

如果字符串包含 $0$，那么最终答案为 $f + g + 1$，否则答案为 $f + g$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串长度。

相似题目：

- [940. 不同的子序列 II](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0940.Distinct%20Subsequences%20II/README.md)

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Good subsequences do not start with $0$, except the singleton $0$. Counting distinct ones must not double-count appends.
>
> $f$ is the number ending with $1$; $g$ those that start with $1$ and end with $0$. A $0$ appends to both; a $1$ appends to both or starts a new sequence.
>
> If a $0$ ever appears we add the singleton $0$.

We define $f$ as the number of distinct good subsequences ending with $1$, and $g$ as the number of distinct good subsequences ending with $0$ and starting with $1$. Initially, $f = g = 0$.

For a binary string, we can traverse each bit from left to right. Suppose the current bit is $c$:

- If $c = 0$, we can append $c$ to the $f$ and $g$ distinct good subsequences, so update $g = (g + f) \bmod (10^9 + 7)$;
- If $c = 1$, we can append $c$ to the $f$ and $g$ distinct good subsequences, and also append $c$ alone, so update $f = (f + g + 1) \bmod (10^9 + 7)$.

If the string contains $0$, the final answer is $f + g + 1$, otherwise the answer is $f + g$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

Similar problems:

- [940. Distinct Subsequences II](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0940.Distinct%20Subsequences%20II/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 binary"]) --> A["初始化 f=0(1结尾), g=0(1开头0结尾), ans=0"]
    A --> B["逐字符遍历 binary 中的 c"]
    B --> C{"c == '0'?"}
    C -->|"是"| D["g = (g + f) mod M，标记出现过单独 '0'（ans = 1）"]
    C -->|"否"| E["f = (f + g + 1) mod M（追加或新开 '1'）"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回 (f + g + ans) mod M"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1987 Number of Unique Good Subsequences.js](./1987%20Number%20of%20Unique%20Good%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-unique-good-subsequences/description/
 */

/**
 * @param {string} binary
 * @return {number}
 */
function numberOfUniqueGoodSubsequences(binary) {
    let [f, g] = [
        0,
        0
    ];
    let ans = 0;
    const mod = 1e9 + 7;
    for (const c of binary){
        if (c === '0') {
            g = (g + f) % mod;
            ans = 1;
        } else {
            f = (f + g + 1) % mod;
        }
    }
    ans = (ans + f + g) % mod;
    return ans;
}
```

### Go

> 源码：[1987 Number of Unique Good Subsequences.go](./1987%20Number%20of%20Unique%20Good%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/number-of-unique-good-subsequences/description/

func numberOfUniqueGoodSubsequences(binary string) (ans int) {
	const mod int = 1e9 + 7
	f, g := 0, 0
	for _, c := range binary {
		if c == '0' {
			g = (g + f) % mod
			ans = 1
		} else {
			f = (f + g + 1) % mod
		}
	}
	ans = (ans + f + g) % mod
	return
}
```

### Rust

> 源码：[1987 Number of Unique Good Subsequences.rs](./1987%20Number%20of%20Unique%20Good%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-unique-good-subsequences/description/

impl Solution {
    fn add(lhs: u32, rhs: u32) -> u32 {
        let result = lhs + rhs;

        result.checked_sub(1_000_000_007).unwrap_or(result)
    }

    fn assign_add(target: &mut u32, value: u32) {
        *target = Self::add(*target, value);
    }

    pub fn number_of_unique_good_subsequences(binary: String) -> i32 {
        let n = binary.len() as u32;
        let mut iter = binary.into_bytes().into_iter();

        iter.position(|c| c == b'0').map_or(n, |i| {
            let mut zero = i as u32;
            let mut one = zero;

            for c in iter {
                if c == b'0' {
                    Self::assign_add(&mut zero, one);
                } else {
                    Self::assign_add(&mut one, zero + 1);
                }
            }

            Self::add(zero + 1, one)
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1987](https://leetcode.cn/problems/number-of-unique-good-subsequences/description/) · [LeetCode #1987](https://leetcode.com/problems/number-of-unique-good-subsequences/description/)。
