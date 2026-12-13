# [2712. 使所有字符相等的最小成本 (Minimum Cost to Make All Characters Equal)](https://leetcode.cn/problems/minimum-cost-to-make-all-characters-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-make-all-characters-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-make-all-characters-equal/description/) | 源码：[JavaScript](./2712%20Minimum%20Cost%20to%20Make%20All%20Characters%20Equal.js) · [Go](./2712%20Minimum%20Cost%20to%20Make%20All%20Characters%20Equal.go) · [Rust](./2712%20Minimum%20Cost%20to%20Make%20All%20Characters%20Equal.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的二进制字符串 <code>s</code> ，你可以对其执行两种操作：</p>

<ul>
	<li>选中一个下标 <code>i</code> 并且反转从下标 <code>0</code> 到下标 <code>i</code>（包括下标 <code>0</code> 和下标 <code>i</code> ）的所有字符，成本为 <code>i + 1</code> 。</li>
	<li>选中一个下标 <code>i</code> 并且反转从下标 <code>i</code> 到下标 <code>n - 1</code>（包括下标 <code>i</code> 和下标 <code>n - 1</code> ）的所有字符，成本为 <code>n - i</code> 。</li>
</ul>

<p>返回使字符串内所有字符 <strong>相等</strong> 需要的 <strong>最小成本</strong> 。</p>

<p><strong>反转</strong> 字符意味着：如果原来的值是 '0' ，则反转后值变为 '1' ，反之亦然。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "0011"
<strong>输出：</strong>2
<strong>解释：</strong>执行第二种操作，选中下标 <code>i = 2</code> ，可以得到 <code>s = "0000" ，成本为 2</code> 。可以证明 2 是使所有字符相等的最小成本。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "010101"
<strong>输出：</strong>9
<strong>解释：</strong>执行第一种操作，选中下标 i = 2 ，可以得到 s = "101101" ，成本为 3 。
执行第一种操作，选中下标 i = 1 ，可以得到 s = "011101" ，成本为 2 。
执行第一种操作，选中下标 i = 0 ，可以得到 s = "111101" ，成本为 1 。
执行第二种操作，选中下标 i = 4 ，可以得到 s = "111110" ，成本为 2 。
执行第二种操作，选中下标 i = 5 ，可以得到 s = "111111" ，成本为 1 。
使所有字符相等的总成本等于 9 。可以证明 9 是使所有字符相等的最小成本。 </pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length == n &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 为 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 一次操作反转某个前缀或后缀，费用为该段长度。若枚举每次反转的位置，序列长度 $10^5$ 下不可行。
>
> 相邻两位不同时，这一分界必须被某次前缀或后缀反转恰好覆盖奇数次。把分界 $i$ 交给前缀的费用是 $i$，交给后缀是 $n-i$，取较小者累加，各分界独立决策后即得最小费用。

根据题目描述，如果 $s[i] \neq s[i - 1]$，那么一定要执行操作，否则无法使所有字符相等。

我们要么选择将 $s[0..i-1]$ 的字符全部反转，反转的成本为 $i$；要么选择将 $s[i..n-1]$ 的字符全部反转，反转的成本为 $n - i$。取两者中的最小值即可。

我们遍历字符串 $s$，将所有需要反转的字符的成本相加，即可得到最小成本。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> An operation flips a prefix or a suffix and costs its length. Searching the sequence of flips is impossible at length $10^5$.
>
> Each adjacent mismatch must be covered an odd number of times by some prefix or suffix flip. Assigning the cut at $i$ to a prefix costs $i$, to a suffix costs $n-i$. Taking the cheaper option at every cut is optimal because the cuts do not interact.

According to the problem description, if $s[i] \neq s[i - 1]$, an operation must be performed; otherwise, it's impossible to make all characters equal.

We can either choose to reverse all characters from $s[0..i-1]$, with a cost of $i$, or reverse all characters from $s[i..n-1]$, with a cost of $n - i$. We take the minimum of the two.

By iterating through the string $s$ and summing up the costs of all characters that need to be reversed, we can obtain the minimum cost.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s"]) --> A["初始化代价 ans = 0，遍历分界 i = 1..n-1"]
    A --> B{"s[i] ≠ s[i - 1]?"}
    B -->|"是"| C["累加较小反转代价 min(i, n - i) 到 ans"]
    B -->|"否"| D["无需翻转继续检查下一位"]
    C --> E{"已遍历到末尾?"}
    D --> E
    E -->|"否"| A
    E -->|"是"| Z(["返回最小总成本 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2712 Minimum Cost to Make All Characters Equal.js](./2712%20Minimum%20Cost%20to%20Make%20All%20Characters%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-make-all-characters-equal/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimumCost(s) {
    let ans = 0;
    const n = s.length;
    for(let i = 1; i < n; ++i){
        if (s[i] !== s[i - 1]) {
            ans += Math.min(i, n - i);
        }
    }
    return ans;
}
```

### Go

> 源码：[2712 Minimum Cost to Make All Characters Equal.go](./2712%20Minimum%20Cost%20to%20Make%20All%20Characters%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-make-all-characters-equal/description/

func minimumCost(s string) (ans int64) {
	n := len(s)
	for i := 1; i < n; i++ {
		if s[i] != s[i-1] {
			ans += int64(min(i, n-i))
		}
	}
	return
}
```

### Rust

> 源码：[2712 Minimum Cost to Make All Characters Equal.rs](./2712%20Minimum%20Cost%20to%20Make%20All%20Characters%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-make-all-characters-equal/description/

impl Solution {
    pub fn minimum_cost(s: String) -> i64 {
        let mut ans = 0;
        let n = s.len();
        let s = s.as_bytes();
        for i in 1..n {
            if s[i] != s[i - 1] {
                ans += i.min(n - i);
            }
        }
        ans as i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2712](https://leetcode.cn/problems/minimum-cost-to-make-all-characters-equal/description/) · [LeetCode #2712](https://leetcode.com/problems/minimum-cost-to-make-all-characters-equal/description/)。
