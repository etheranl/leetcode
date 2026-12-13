# [132. 分割回文串 II (Palindrome Partitioning II)](https://leetcode.cn/problems/palindrome-partitioning-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/palindrome-partitioning-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindrome-partitioning-ii/description/) | 源码：[JavaScript](./132%20Palindrome%20Partitioning%20II.js) · [Go](./132%20Palindrome%20Partitioning%20II.go) · [Rust](./132%20Palindrome%20Partitioning%20II.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，请你将 <code>s</code> 分割成一些子串，使每个子串都是<span data-keyword="palindrome-string">回文串</span>。</p>

<p>返回符合要求的 <strong>最少分割次数</strong> 。</p>

<div class="original__bRMd">
<div>
<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aab"
<strong>输出：</strong>1
<strong>解释：</strong>只需一次分割就可将&nbsp;<em>s </em>分割成 ["aa","b"] 这样两个回文子串。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "a"
<strong>输出：</strong>0
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "ab"
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 2000</code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 只要最少切几刀，不必列出方案。 $n\le 2000$，回溯所有分割不可行。与上一题一样先预处理回文区间。 $f[i]$ 表示前缀 $s[0..i]$ 的最少刀数：枚举最后一个回文段 $s[j..i]$，由 $f[j-1]+1$ 转移；整段已是回文则 $0$ 刀。

我们先预处理得到字符串 $s$ 的每一个子串 $s[i..j]$ 是否为回文串，记录在二维数组 $g[i][j]$ 中，其中 $g[i][j]$ 表示子串 $s[i..j]$ 是否为回文串。

接下来，我们定义 $f[i]$ 表示字符串 $s[0..i-1]$ 的最少分割次数，初始时 $f[i]=i$。

接下来，我们考虑 $f[i]$ 如何进行状态转移。我们可以枚举上一个分割点 $j$，如果子串 $s[j..i]$ 是一个回文串，那么 $f[i]$ 就可以从 $f[j]$ 转移而来。如果 $j=0$，那么说明 $s[0..i]$ 本身就是一个回文串，此时不需要进行分割，即 $f[i]=0$。因此，状态转移方程如下：

$$
f[i]=\min_{0\leq j \leq i}\begin{cases} f[j-1]+1, & \text{if }g[j][i]=\textit{True} \\ 0, & \text{if }g[0][i]=\textit{True} \end{cases}
$$

答案即为 $f[n]$，其中 $n$ 是字符串 $s$ 的长度。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> We only need the fewest cuts, not the partitions. $n\le 2000$, so enumerating them is impossible. Precompute palindromic spans as before. $f[i]$ is the min cuts of $s[0..i]$: try a last palindrome $s[j..i]$ and take $f[j-1]+1$; if the whole prefix is a palindrome, the answer is $0$.

First, we preprocess the string $s$ to determine whether each substring $s[i..j]$ is a palindrome, and record this in a 2D array $g[i][j]$, where $g[i][j]$ indicates whether the substring $s[i..j]$ is a palindrome.

Next, we define $f[i]$ to represent the minimum number of cuts needed for the substring $s[0..i-1]$. Initially, $f[i] = i$.

Next, we consider how to transition the state for $f[i]$. We can enumerate the previous cut point $j$. If the substring $s[j..i]$ is a palindrome, then $f[i]$ can be transitioned from $f[j]$. If $j = 0$, it means that $s[0..i]$ itself is a palindrome, and no cuts are needed, i.e., $f[i] = 0$. Therefore, the state transition equation is as follows:

$$
f[i] = \min_{0 \leq j \leq i} \begin{cases} f[j-1] + 1, & \text{if }g[j][i] = \textit{True} \\ 0, & \text{if }g[0][i] = \textit{True} \end{cases}
$$

The answer is $f[n]$, where $n$ is the length of the string $s$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化最小分割数 cut[i] = i - 1"]
    A --> B["枚举回文中心向两侧双指针扩展 (l, r)"]
    B --> C{"l, r 合法且 s[l] 等于 s[r]?"}
    C -->|"是"| D["松弛更新 cut[r+1] = min(cut[r+1], cut[l] + 1)"]
    D --> E["继续外扩 l--, r++"]
    E --> C
    C -->|"否"| F{"中心遍历完成?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最少分割次数 cut[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[132 Palindrome Partitioning II.js](./132%20Palindrome%20Partitioning%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindrome-partitioning-ii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minCut = function (s) {
  const n = s.length;
  const cut = Array.from({ length: n + 1 }, (_, i) => i - 1);
  for (let center = 0; center < n; center++) {
    for (let l = center, r = center; l >= 0 && r < n && s[l] === s[r]; l--, r++) cut[r + 1] = Math.min(cut[r + 1], cut[l] + 1);
    for (let l = center, r = center + 1; l >= 0 && r < n && s[l] === s[r]; l--, r++) cut[r + 1] = Math.min(cut[r + 1], cut[l] + 1);
  }
  return cut[n];
};
```

### Go

> 源码：[132 Palindrome Partitioning II.go](./132%20Palindrome%20Partitioning%20II.go)

```go
// @desc see:https://leetcode.com/problems/palindrome-partitioning-ii/description/

func minCut(s string) int {
	n := len(s)
	g := make([][]bool, n)
	f := make([]int, n)
	for i := range g {
		g[i] = make([]bool, n)
		f[i] = i
		for j := range g[i] {
			g[i][j] = true
		}
	}
	for i := n - 1; i >= 0; i-- {
		for j := i + 1; j < n; j++ {
			g[i][j] = s[i] == s[j] && g[i+1][j-1]
		}
	}
	for i := 1; i < n; i++ {
		for j := 0; j <= i; j++ {
			if g[j][i] {
				if j == 0 {
					f[i] = 0
				} else {
					f[i] = min(f[i], f[j-1]+1)
				}
			}
		}
	}
	return f[n-1]
}
```

### Rust

> 源码：[132 Palindrome Partitioning II.rs](./132%20Palindrome%20Partitioning%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/palindrome-partitioning-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_cut(s: String) -> i32 {
        let s = s.into_bytes();
        let mut palindromes = (0..s.len()).map(|i| (i, vec![i + 1])).collect::<HashMap<_, _>>();

        for i in 1..s.len() {
            let (left, right) = s.split_at(i);

            for (j, _) in left
                .iter()
                .rev()
                .zip(right)
                .take_while(|(lhs, rhs)| lhs == rhs)
                .enumerate()
            {
                palindromes.get_mut(&(i - 1 - j)).unwrap().push(i + 1 + j);
            }

            for (j, _) in left
                .iter()
                .rev()
                .zip(&right[1..])
                .take_while(|(lhs, rhs)| lhs == rhs)
                .enumerate()
            {
                palindromes.get_mut(&(i - 1 - j)).unwrap().push(i + 2 + j);
            }
        }

        let mut cache = vec![0; s.len()];

        for i in (0..s.len() - 1).rev() {
            cache[i] = palindromes[&i]
                .iter()
                .map(|j| cache.get(*j).map_or(0, |x| x + 1))
                .min()
                .unwrap();
        }

        cache[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #132](https://leetcode.cn/problems/palindrome-partitioning-ii/description/) · [LeetCode #132](https://leetcode.com/problems/palindrome-partitioning-ii/description/)。
