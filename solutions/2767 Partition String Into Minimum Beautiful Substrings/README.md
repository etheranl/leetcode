# [2767. 将字符串分割为最少的美丽子字符串 (Partition String Into Minimum Beautiful Substrings)](https://leetcode.cn/problems/partition-string-into-minimum-beautiful-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`动态规划`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-string-into-minimum-beautiful-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/description/) | 源码：[JavaScript](./2767%20Partition%20String%20Into%20Minimum%20Beautiful%20Substrings.js) · [Go](./2767%20Partition%20String%20Into%20Minimum%20Beautiful%20Substrings.go) · [Rust](./2767%20Partition%20String%20Into%20Minimum%20Beautiful%20Substrings.rs)

## 题目描述

<p>给你一个二进制字符串&nbsp;<code>s</code>&nbsp;，你需要将字符串分割成一个或者多个&nbsp;<strong>子字符串</strong>&nbsp;&nbsp;，使每个子字符串都是 <strong>美丽</strong>&nbsp;的。</p>

<p>如果一个字符串满足以下条件，我们称它是 <strong>美丽</strong>&nbsp;的：</p>

<ul>
	<li>它不包含前导 0 。</li>
	<li>它是 <code>5</code>&nbsp;的幂的 <strong>二进制</strong>&nbsp;表示。</li>
</ul>

<p>请你返回分割后的子字符串的 <strong>最少</strong>&nbsp;数目。如果无法将字符串&nbsp;<code>s</code>&nbsp;分割成美丽子字符串，请你返回 <code>-1</code>&nbsp;。</p>

<p>子字符串是一个字符串中一段连续的字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "1011"
<b>输出：</b>2
<b>解释：</b>我们可以将输入字符串分成 ["101", "1"] 。
- 字符串 "101" 不包含前导 0 ，且它是整数 5<sup>1</sup> = 5 的二进制表示。
- 字符串 "1" 不包含前导 0 ，且它是整数 5<sup>0</sup> = 1 的二进制表示。
最少可以将 s 分成 2 个美丽子字符串。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "111"
<b>输出：</b>3
<b>解释：</b>我们可以将输入字符串分成 ["1", "1", "1"] 。
- 字符串 "1" 不包含前导 0 ，且它是整数 5<sup>0</sup> = 1 的二进制表示。
最少可以将 s 分成 3 个美丽子字符串。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>s = "0"
<b>输出：</b>-1
<b>解释：</b>无法将给定字符串分成任何美丽子字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 15</code></li>
	<li><code>s[i]</code>&nbsp;要么是&nbsp;<code>'0'</code>&nbsp;要么是&nbsp;<code>'1'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 把二进制串切成尽量少的段，每段无前导零且值为 $5$ 的幂。枚举切分在 $n\le 15$ 下可行，但带前导零的非法前缀应立刻剪枝。
>
> 预处理长度范围内所有 $5$ 的幂。 $\textit{dfs}(i)$ 从下标 $i$ 起的最少段数：若 $s[i]=0$ 则非法；否则向右累加二进制值，落在幂集合中则尝试 $1+\textit{dfs}(j+1)$。记忆化后取不到有限值则返回 $-1$。

题目中需要判断一个字符串是否是 $5$ 的幂的二进制表示，因此，我们不妨先预处理出所有 $5$ 的幂的数字，记录在哈希表 $ss$ 中。

接下来，我们设计一个函数 $\textit{dfs}(i)$，表示从字符串 $s$ 的第 $i$ 个字符开始，到字符串末尾的最少分割次数。那么答案就是 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的计算方法如下：

- 如果 $i \geq n$，表示已经处理完了所有字符，那么答案就是 $0$；
- 如果 $s[i] = 0$，表示当前字符串包含前导 $0$，不符合美丽字符串的定义，因此答案是无穷大；
- 否则，我们从 $i$ 开始枚举子字符串的结束位置 $j$，用 $x$ 表示子字符串 $s[i..j]$ 的十进制值，如果 $x$ 在哈希表 $ss$ 中，那么我们就可以将 $s[i..j]$ 作为一个美丽子字符串，此时答案就是 $1 + \textit{dfs}(j + 1)$。我们需要枚举所有可能的 $j$，并取所有答案中的最小值。

为了避免重复计算，我们可以使用记忆化搜索的方法。

在主函数中，我们首先预处理出所有 $5$ 的幂的数字，然后调用 $\textit{dfs}(0)$，如果返回值为无穷大，那么说明无法将字符串 $s$ 分割成美丽子字符串，答案返回 $-1$，否则返回 $\textit{dfs}(0)$ 的值。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Split a binary string into as few pieces as possible, each without a leading zero and equal to a power of $5$. Enumeration is feasible for $n\le 15$, but prefixes with a leading zero should be rejected at once.
>
> Precompute powers of $5$ that fit the length. $\textit{dfs}(i)$ is the fewest pieces from index $i$: $s[i]=0$ is illegal; otherwise grow the integer and try $1+\textit{dfs}(j+1)$ when it is a power of $5$. If the memoized value stays infinite, return $-1$.

Since the problem requires us to judge whether a string is the binary representation of a power of $5$, we might as well first preprocess all the powers of $5$ and record them in a hash table $ss$.

Next, we design a function $\textit{dfs}(i)$, which indicates the minimum number of cuts from the $i$-th character of the string $s$ to the end of the string. Then the answer is $\textit{dfs}(0)$.

The calculation method of function $\textit{dfs}(i)$ is as follows:

- If $i \geq n$, it means that all the characters have been processed, and the answer is $0$;
- If $s[i] = 0$, it means that the current string contains leading $0$, which does not conform to the definition of a beautiful string, so the answer is infinite;
- Otherwise, we enumerate the end position $j$ of the substring from $i$, and use $x$ to represent the decimal value of the substring $s[i..j]$. If $x$ is in the hash table $ss$, then we can take $s[i..j]$ as a beautiful substring, and the answer is $1 + \textit{dfs}(j + 1)$. We need to enumerate all possible $j$ and take the minimum value of all answers.

In order to avoid repeated calculation, we can use the method of memory search.

In the main function, we first preprocess all the powers of $5$, and then call $\textit{dfs}(0)$. If the return value is infinite, it means that the string $s$ cannot be divided into beautiful substrings, and the answer returns $-1$, otherwise, return the value of $\textit{dfs}(0)$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制字符串 s"]) --> A["预处理长度范围内所有 5 的幂存入集合 ss"]
    A --> B["定义记忆化 dfs(i)：若 i == n 返回 0，若 s[i] == '0' 无解"]
    B --> C["从 i 向右累加二进制值 val"]
    C --> D{"val 属于 5 的幂集合 ss?"}
    D -->|"是"| E["尝试转移 1 + dfs(j + 1) 取最小段数"]
    D -->|"否"| F{"j 是否到达串尾?"}
    E --> F
    F -->|"否"| C
    F -->|"是"| Z(["返回 dfs(0)（不可行则返回 -1）"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2767 Partition String Into Minimum Beautiful Substrings.js](./2767%20Partition%20String%20Into%20Minimum%20Beautiful%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimumBeautifulSubstrings(s) {
    const ss = new Set();
    const n = s.length;
    const f = new Array(n).fill(-1);
    for(let i = 0, x = 1; i <= n; ++i){
        ss.add(x);
        x *= 5;
    }
    const dfs = (i)=>{
        if (i === n) {
            return 0;
        }
        if (s[i] === '0') {
            return n + 1;
        }
        if (f[i] !== -1) {
            return f[i];
        }
        f[i] = n + 1;
        for(let j = i, x = 0; j < n; ++j){
            x = x << 1 | (s[j] === '1' ? 1 : 0);
            if (ss.has(x)) {
                f[i] = Math.min(f[i], 1 + dfs(j + 1));
            }
        }
        return f[i];
    };
    const ans = dfs(0);
    return ans > n ? -1 : ans;
}
```

### Go

> 源码：[2767 Partition String Into Minimum Beautiful Substrings.go](./2767%20Partition%20String%20Into%20Minimum%20Beautiful%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/description/

func minimumBeautifulSubstrings(s string) int {
	ss := map[int]bool{}
	n := len(s)
	x := 1
	f := make([]int, n+1)
	for i := 0; i <= n; i++ {
		ss[x] = true
		x *= 5
		f[i] = -1
	}
	var dfs func(int) int
	dfs = func(i int) int {
		if i >= n {
			return 0
		}
		if s[i] == '0' {
			return n + 1
		}
		if f[i] != -1 {
			return f[i]
		}
		f[i] = n + 1
		x := 0
		for j := i; j < n; j++ {
			x = x<<1 | int(s[j]-'0')
			if ss[x] {
				f[i] = min(f[i], 1+dfs(j+1))
			}
		}
		return f[i]
	}
	ans := dfs(0)
	if ans > n {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[2767 Partition String Into Minimum Beautiful Substrings.rs](./2767%20Partition%20String%20Into%20Minimum%20Beautiful%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/description/

use std::collections::HashSet;

impl Solution {
    pub fn minimum_beautiful_substrings(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut pow5 = HashSet::new();
        let mut x = 1i64;
        while x < (1i64 << n) {
            pow5.insert(x);
            x *= 5;
        }

        let mut f = vec![-1i32; n + 1];

        fn dfs(
            i: usize,
            bytes: &[u8],
            pow5: &HashSet<i64>,
            f: &mut [i32],
        ) -> i32 {
            let n = bytes.len();
            if i >= n {
                return 0;
            }
            if bytes[i] == b'0' {
                return (n + 1) as i32;
            }
            if f[i] != -1 {
                return f[i];
            }
            let mut res = (n + 1) as i32;
            let mut val = 0i64;
            for j in i..n {
                val = (val << 1) | ((bytes[j] - b'0') as i64);
                if pow5.contains(&val) {
                    res = res.min(1 + dfs(j + 1, bytes, pow5, f));
                }
            }
            f[i] = res;
            res
        }

        let ans = dfs(0, bytes, &pow5, &mut f);
        if ans > n as i32 { -1 } else { ans }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2767](https://leetcode.cn/problems/partition-string-into-minimum-beautiful-substrings/description/) · [LeetCode #2767](https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/description/)。
