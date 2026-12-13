# [2472. 不重叠回文子字符串的最大数目 (Maximum Number of Non-overlapping Palindrome Substrings)](https://leetcode.cn/problems/maximum-number-of-non-overlapping-palindrome-substrings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`双指针`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-non-overlapping-palindrome-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-non-overlapping-palindrome-substrings/description/) | 源码：[JavaScript](./2472%20Maximum%20Number%20of%20Non-overlapping%20Palindrome%20Substrings.js) · [Go](./2472%20Maximum%20Number%20of%20Non-overlapping%20Palindrome%20Substrings.go) · [Rust](./2472%20Maximum%20Number%20of%20Non-overlapping%20Palindrome%20Substrings.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个 <strong>正</strong> 整数 <code>k</code> 。</p>

<p>从字符串 <code>s</code> 中选出一组满足下述条件且 <strong>不重叠</strong> 的子字符串：</p>

<ul>
	<li>每个子字符串的长度 <strong>至少</strong> 为 <code>k</code> 。</li>
	<li>每个子字符串是一个 <strong>回文串</strong> 。</li>
</ul>

<p>返回最优方案中能选择的子字符串的 <strong>最大</strong> 数目。</p>

<p><strong>子字符串</strong> 是字符串中一个连续的字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1 ：</strong></p>

<pre>
<strong>输入：</strong>s = "abaccdbbd", k = 3
<strong>输出：</strong>2
<strong>解释：</strong>可以选择 s = "<em><strong>aba</strong></em>cc<em><strong>dbbd</strong></em>" 中斜体加粗的子字符串。"aba" 和 "dbbd" 都是回文，且长度至少为 k = 3 。
可以证明，无法选出两个以上的有效子字符串。
</pre>

<p><strong>示例 2 ：</strong></p>

<pre>
<strong>输入：</strong>s = "adbcda", k = 2
<strong>输出：</strong>0
<strong>解释：</strong>字符串中不存在长度至少为 2 的回文子字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= s.length &lt;= 2000</code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 动态规划

> **思考**
>
> 要选出尽量多条长度至少为 $k$ 且互不重叠的回文子串。 $n \le 2000$，按切分方案搜索状态过多。子串是否回文可以先用区间 DP 在 $O(n^2)$ 内全部算好，记在 $g[i][j]$。剩下只是在这些合法区间里做不重叠选取：从位置 $i$ 出发，要么丢掉 $s[i]$，要么选一条以 $i$ 开头、长度至少为 $k$ 的回文再跳到它的右端点之后。从右往左填 $f[i]$，每个位置的决策只依赖更大的下标。

我们先预处理字符串 $s$，得到 $g[i][j]$ 表示子串 $s[i..j]$ 是否为回文串。

然后定义 $f[i]$ 表示从字符串 $s[i..]$ 中能选出的不重叠回文子串的最大个数。初始时 $f[n] = 0$。对于 $i$ 从 $n - 1$ 倒序遍历到 $0$，可以选择跳过 $s[i]$，即 $f[i] = f[i + 1]$；也可以枚举结束位置 $j$（ $j \ge i + k - 1$），若 $g[i][j]$ 为真，则可以选中该回文串，并从 $j + 1$ 继续。即：

$$
\begin{aligned}
f[i] &= \begin{cases}
0, & i \geq n \\
\max\bigl\{f[i + 1],\ \max\limits_{\substack{j \ge i + k - 1 \\ g[i][j]}} \{f[j + 1] + 1\}\bigr\}, & i < n
\end{cases}
\end{aligned}
$$

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + Dynamic Programming

> **Thinking**
>
> We want as many non-overlapping palindromes of length at least $k$ as possible. With $n \le 2000$, enumerating partitions is too slow. Whether $s[i..j]$ is a palindrome can be precomputed in $O(n^2)$ as $g[i][j]$. The remaining choice at index $i$ is to skip $s[i]$, or take a palindrome starting at $i$ with length at least $k$ and continue after its right end. Filling $f[i]$ from the right makes each transition look only at larger indices.

First, preprocess the string $s$ to get $g[i][j]$, which represents whether the substring $s[i..j]$ is a palindrome.

Then, define $f[i]$ as the maximum number of non-overlapping palindrome substrings that can be selected from $s[i..]$. Initially, $f[n] = 0$. For $i$ from $n - 1$ down to $0$, we can skip $s[i]$, i.e., $f[i] = f[i + 1]$; we can also enumerate the ending index $j$ ($j \ge i + k - 1$), and if $g[i][j]$ is true, we take this palindrome and continue from $j + 1$. That is,

$$
\begin{aligned}
f[i] &= \begin{cases}
0, & i \geq n \\
\max\bigl\{f[i + 1],\ \max\limits_{\substack{j \ge i + k - 1 \\ g[i][j]}} \{f[j + 1] + 1\}\bigr\}, & i < n
\end{cases}
\end{aligned}
$$

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与最小长度 k"]) --> A["区间 DP 预处理所有子串回文表 g[i][j]"]
    A --> B["初始化一维 DP 数组 f[0..n] = 0"]
    B --> C["从右往左或从左往右状态转移 f[i]"]
    C --> D["分支 1：跳过当前字符继承 f[i+1]"]
    D --> E["分支 2：枚举 j ≥ i + k - 1 若 g[i][j] 为真取 f[j+1] + 1"]
    E --> F["取两种分支最大值存入 f[i]"]
    F --> Z(["返回最大不重叠回文子串数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2472 Maximum Number of Non-overlapping Palindrome Substrings.js](./2472%20Maximum%20Number%20of%20Non-overlapping%20Palindrome%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-non-overlapping-palindrome-substrings/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function maxPalindromes(s, k) {
    const n = s.length;
    const g = Array.from({
        length: n
    }, ()=>Array(n).fill(true));
    for(let i = n - 1; ~i; --i){
        for(let j = i + 1; j < n; ++j){
            g[i][j] = s[i] === s[j] && g[i + 1][j - 1];
        }
    }
    const f = Array(n + 1).fill(0);
    for(let i = n - 1; ~i; --i){
        f[i] = f[i + 1];
        for(let j = i + k - 1; j < n; ++j){
            if (g[i][j]) {
                f[i] = Math.max(f[i], 1 + f[j + 1]);
            }
        }
    }
    return f[0];
}
```

### Go

> 源码：[2472 Maximum Number of Non-overlapping Palindrome Substrings.go](./2472%20Maximum%20Number%20of%20Non-overlapping%20Palindrome%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-non-overlapping-palindrome-substrings/description/

func maxPalindromes(s string, k int) int {
	n := len(s)
	g := make([][]bool, n)
	for i := range g {
		g[i] = make([]bool, n)
		for j := range g[i] {
			g[i][j] = true
		}
	}
	for i := n - 1; i >= 0; i-- {
		for j := i + 1; j < n; j++ {
			g[i][j] = s[i] == s[j] && g[i+1][j-1]
		}
	}
	f := make([]int, n+1)
	for i := n - 1; i >= 0; i-- {
		f[i] = f[i+1]
		for j := i + k - 1; j < n; j++ {
			if g[i][j] {
				f[i] = max(f[i], 1+f[j+1])
			}
		}
	}
	return f[0]
}
```

### Rust

> 源码：[2472 Maximum Number of Non-overlapping Palindrome Substrings.rs](./2472%20Maximum%20Number%20of%20Non-overlapping%20Palindrome%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-non-overlapping-palindrome-substrings/description/

impl Solution {
    pub fn max_palindromes(s: String, k: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2472](https://leetcode.cn/problems/maximum-number-of-non-overlapping-palindrome-substrings/description/) · [LeetCode #2472](https://leetcode.com/problems/maximum-number-of-non-overlapping-palindrome-substrings/description/)。
