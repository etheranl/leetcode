# [1513. 仅含 1 的子串数 (Number of Substrings With Only 1s)](https://leetcode.cn/problems/number-of-substrings-with-only-1s/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-substrings-with-only-1s/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-substrings-with-only-1s/description/) | 源码：[JavaScript](./1513%20Number%20of%20Substrings%20With%20Only%201s.js) · [Go](./1513%20Number%20of%20Substrings%20With%20Only%201s.go) · [Rust](./1513%20Number%20of%20Substrings%20With%20Only%201s.rs)

## 题目描述

<p>给你一个二进制字符串 <code>s</code>（仅由 &#39;0&#39; 和 &#39;1&#39; 组成的字符串）。</p>

<p>返回所有字符都为 1 的子字符串的数目。</p>

<p>由于答案可能很大，请你将它对 10^9 + 7 取模后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;0110111&quot;
<strong>输出</strong>：9
<strong>解释：</strong>共有 9 个子字符串仅由 &#39;1&#39; 组成
&quot;1&quot; -&gt; 5 次
&quot;11&quot; -&gt; 3 次
&quot;111&quot; -&gt; 1 次</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;101&quot;
<strong>输出：</strong>2
<strong>解释：</strong>子字符串 &quot;1&quot; 在 s 中共出现 2 次
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;111111&quot;
<strong>输出：</strong>21
<strong>解释：</strong>每个子字符串都仅由 &#39;1&#39; 组成
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>s = &quot;000&quot;
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>s[i] == &#39;0&#39;</code> 或 <code>s[i] == &#39;1&#39;</code></li>
	<li><code>1 &lt;= s.length &lt;= 10^5</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历计数

> **思考**
>
> 统计全为 $1$ 的子串个数， $n\le 10^5$，不能枚举全部 $O(n^2)$ 个子串。被 $0$ 隔开的连续 $1$ 段彼此独立，只需对每段计数。
>
> 长度为 $k$ 的全 $1$ 段贡献 $k(k+1)/2$ 个子串，也等价于扫描时维护当前连续 $1$ 长度 $\textit{cur}$：每多一个 $1$， $\textit{cur}$ 加一并把 $\textit{cur}$ 累入答案；遇到 $0$ 则清零。这样不必预先切段。

我们遍历字符串 $s$，用一个变量 $\textit{cur}$ 记录当前连续的 1 的个数，用变量 $\textit{ans}$ 记录答案。当遍历到字符 $s[i]$ 时，如果 $s[i] = 0$，则 $\textit{cur}$ 置 0，否则 $\textit{cur}$ 自增 1，然后 $\textit{ans}$ 自增 $\textit{cur}$，并对 $10^9 + 7$ 取模。

遍历结束，返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

相似题目：

- [413. 等差数列划分](https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0413.Arithmetic%20Slices/README.md)
- [2348. 全 0 子数组的数目](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2348.Number%20of%20Zero-Filled%20Subarrays/README.md)

## Solution Explanation (English)

### Solution 1: Traversal and Counting

> **Thinking**
>
> Count substrings that contain only ones. $n\le 10^5$, so we cannot list all $O(n^2)$ substrings. Runs of ones separated by zeros are independent.
>
> A run of length $k$ contributes $k(k+1)/2$ substrings, which is the same as maintaining the current run length $\textit{cur}$: each extra $1$ increments $\textit{cur}$ and adds $\textit{cur}$ to the answer; a $0$ resets it. No explicit segmentation is required.

We traverse the string $s$, using a variable $\textit{cur}$ to record the current count of consecutive 1s, and a variable $\textit{ans}$ to record the answer. When we traverse to character $s[i]$, if $s[i] = 0$, then set $\textit{cur}$ to 0; otherwise, increment $\textit{cur}$ by 1, then add $\textit{cur}$ to $\textit{ans}$, and take modulo $10^9 + 7$.

After the traversal is complete, return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

Similar problems:

- [413. Arithmetic Slices](https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0413.Arithmetic%20Slices/README_EN.md)
- [2348. Number of Zero-Filled Subarrays](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2348.Number%20of%20Zero-Filled%20Subarrays/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s"]) --> A["初始化 ans = 0，连续 1 长度 cur = 0"]
    A --> B["扫描字符 c"]
    B --> C{"c == '0'?"}
    C -->|"是"| D["重置 cur = 0"]
    C -->|"否"| E["cur++ 并令 ans = (ans + cur) % (10^9 + 7)"]
    D --> B
    E --> B
    B --> Z(["返回全 1 子串总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1513 Number of Substrings With Only 1s.js](./1513%20Number%20of%20Substrings%20With%20Only%201s.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-substrings-with-only-1s/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function numSub(s) {
    const mod = 1_000_000_007;
    let [ans, cur] = [
        0,
        0
    ];
    for (const c of s){
        if (c === '0') {
            cur = 0;
        } else {
            cur++;
            ans = (ans + cur) % mod;
        }
    }
    return ans;
}
```

### Go

> 源码：[1513 Number of Substrings With Only 1s.go](./1513%20Number%20of%20Substrings%20With%20Only%201s.go)

```go
// @desc see:https://leetcode.com/problems/number-of-substrings-with-only-1s/description/

func numSub(s string) (ans int) {
	const mod int = 1e9 + 7
	cur := 0
	for _, c := range s {
		if c == '0' {
			cur = 0
		} else {
			cur++
			ans = (ans + cur) % mod
		}
	}
	return
}
```

### Rust

> 源码：[1513 Number of Substrings With Only 1s.rs](./1513%20Number%20of%20Substrings%20With%20Only%201s.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-substrings-with-only-1s/description/

impl Solution {
    pub fn num_sub(s: String) -> i32 {
        const MOD: i32 = 1_000_000_007;
        let mut ans: i32 = 0;
        let mut cur: i32 = 0;
        for c in s.chars() {
            if c == '0' {
                cur = 0;
            } else {
                cur += 1;
                ans = (ans + cur) % MOD;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1513](https://leetcode.cn/problems/number-of-substrings-with-only-1s/description/) · [LeetCode #1513](https://leetcode.com/problems/number-of-substrings-with-only-1s/description/)。
