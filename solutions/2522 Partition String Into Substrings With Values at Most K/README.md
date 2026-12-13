# [2522. 将字符串分割成值不超过 K 的子字符串 (Partition String Into Substrings With Values at Most K)](https://leetcode.cn/problems/partition-string-into-substrings-with-values-at-most-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-string-into-substrings-with-values-at-most-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/description/) | 源码：[JavaScript](./2522%20Partition%20String%20Into%20Substrings%20With%20Values%20at%20Most%20K.js) · [Go](./2522%20Partition%20String%20Into%20Substrings%20With%20Values%20at%20Most%20K.go) · [Rust](./2522%20Partition%20String%20Into%20Substrings%20With%20Values%20at%20Most%20K.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，它每一位都是&nbsp;<code>1</code>&nbsp;到&nbsp;<code>9</code>&nbsp;之间的数字组成，同时给你一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>如果一个字符串 <code>s</code>&nbsp;的分割满足以下条件，我们称它是一个 <strong>好</strong>&nbsp;分割：</p>

<ul>
	<li><code>s</code>&nbsp;中每个数位 <strong>恰好</strong>&nbsp;属于一个子字符串。</li>
	<li>每个子字符串的值都小于等于&nbsp;<code>k</code>&nbsp;。</li>
</ul>

<p>请你返回 <code>s</code>&nbsp;所有的 <strong>好</strong>&nbsp;分割中，子字符串的&nbsp;<strong>最少</strong>&nbsp;数目。如果不存在 <code>s</code>&nbsp;的<strong>&nbsp;好</strong>&nbsp;分割，返回&nbsp;<code>-1</code>&nbsp;。</p>

<p><b>注意：</b></p>

<ul>
	<li>一个字符串的 <strong>值</strong>&nbsp;是这个字符串对应的整数。比方说，<code>"123"</code>&nbsp;的值为&nbsp;<code>123</code>&nbsp;，<code>"1"</code>&nbsp;的值是&nbsp;<code>1</code>&nbsp;。</li>
	<li><strong>子字符串</strong>&nbsp;是字符串中一段连续的字符序列。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "165462", k = 60
<b>输出：</b>4
<b>解释：</b>我们将字符串分割成子字符串 "16" ，"54" ，"6" 和 "2" 。每个子字符串的值都小于等于 k = 60 。
不存在小于 4 个子字符串的好分割。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "238182", k = 5
<b>输出：</b>-1
<strong>解释：</strong>这个字符串不存在好分割。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code>&nbsp;是&nbsp;<code>'1'</code>&nbsp;到&nbsp;<code>'9'</code>&nbsp;之间的数字。</li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 要把数字串切成若干段，每段表示的整数值不超过 $k$，并最小化段数。 $n\le 10^5$、 $k$ 的位数很少，枚举全部切法不可行，但合法段的长度上界为 $k$ 的位数，从每个起点只能延伸常数段。
>
> 令 $\textit{dfs}(i)$ 为从下标 $i$ 起的最少段数。自 $i$ 向右累加数值，一旦超过 $k$ 即停止，对每个合法终点取 $1+\textit{dfs}(j+1)$ 的最小者。记忆化后每个起点只算一次；无法切开时得到 $\infty$，对外返回 $-1$。

我们设计一个函数 $\textit{dfs}(i)$ 表示从字符串 $s$ 的下标 $i$ 开始的最少分割数，那么答案就是 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的计算过程如下：

- 如果 $i \geq n$，说明已经到达字符串末尾，返回 $0$。
- 否则，我们枚举 $i$ 开始的所有子字符串，如果子字符串的值小于等于 $k$，那么我们可以将子字符串作为一个分割，那么我们可以得到 $\textit{dfs}(j + 1)$，其中 $j$ 是子字符串的末尾下标，然后我们取所有可能的分割中的最小值，再加上 $1$，即为 $\textit{dfs}(i)$ 的值。

最后，如果 $\textit{dfs}(0) = \infty$，说明不存在好分割，返回 $-1$，否则返回 $\textit{dfs}(0)$。

为了避免重复计算，我们可以使用记忆化搜索。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Split the digit string into substrings whose integer values are at most $k$, using as few pieces as possible. Full partitions are impossible at $n\le 10^5$, but a valid piece is at most the number of digits of $k$ long, so each start extends only a constant number of ways.
>
> Let $\textit{dfs}(i)$ be the fewest pieces from index $i$. Accumulate the value to the right, stop once it exceeds $k$, and take $1+\textit{dfs}(j+1)$ over legal ends. Memoization evaluates each start once; impossibility is $\infty$, reported as $-1$.

We design a function $\textit{dfs}(i)$ to represent the minimum number of partitions starting from index $i$ of string $s$. The answer is $\textit{dfs}(0)$.

The calculation process of the function $\textit{dfs}(i)$ is as follows:

- If $i \geq n$, it means that it has reached the end of the string, return $0$.
- Otherwise, we enumerate all substrings starting from $i$. If the value of the substring is less than or equal to $k$, then we can take the substring as a partition. Then we can get $\textit{dfs}(j + 1)$, where $j$ is the end index of the substring. We take the minimum value among all possible partitions, add $1$, and that is the value of $\textit{dfs}(i)$.

Finally, if $\textit{dfs}(0) = \infty$, it means there is no good partition, return $-1$. Otherwise, return $\textit{dfs}(0)$.

To avoid repeated calculations, we can use memoization search.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s 与上限 k"]) --> A["初始化段数 ans=1，当前值 cur=0"]
    A --> B{"还有未遍历数位 d?"}
    B -->|"否"| Z1(["返回最少分割段数 ans"])
    B -->|"是"| C{"cur×10 + d ≤ k?"}
    C -->|"是"| D["合并至当前段：cur = cur×10 + d"]
    C -->|"否"| E{"单个数位 d 大于 k?"}
    E -->|"是"| Z2(["无法分割，返回 -1"])
    E -->|"否"| F["新开一段：ans 加 1，cur = d"]
    D --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2522 Partition String Into Substrings With Values at Most K.js](./2522%20Partition%20String%20Into%20Substrings%20With%20Values%20at%20Most%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minimumPartition = function(s, k) {
  let result = 1;
  let current = 0;

  for (const digit of s) {
    const value = current * 10 + Number(digit);
    if (value <= k) {
      current = value;
    } else {
      if (Number(digit) > k) return -1;
      current = Number(digit);
      result++;
    }
  }

  return result;
};
```

### Go

> 源码：[2522 Partition String Into Substrings With Values at Most K.go](./2522%20Partition%20String%20Into%20Substrings%20With%20Values%20at%20Most%20K.go)

```go
// @desc see:https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/description/

func minimumPartition(s string, k int) int {
	n := len(s)
	f := make([]int, n)
	const inf int = 1 << 30
	var dfs func(int) int
	dfs = func(i int) int {
		if i >= n {
			return 0
		}
		if f[i] > 0 {
			return f[i]
		}
		res, v := inf, 0
		for j := i; j < n; j++ {
			v = v*10 + int(s[j]-'0')
			if v > k {
				break
			}
			res = min(res, dfs(j+1))
		}
		f[i] = res + 1
		return f[i]
	}
	ans := dfs(0)
	if ans < inf {
		return ans
	}
	return -1
}
```

### Rust

> 源码：[2522 Partition String Into Substrings With Values at Most K.rs](./2522%20Partition%20String%20Into%20Substrings%20With%20Values%20at%20Most%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/description/

impl Solution {
    pub fn minimum_partition(s: String, k: i32) -> i32 {
        let k = k.cast_unsigned();

        if k < 10 {
            let target = b'0' + k as u8;

            if s.bytes().any(|c| target < c) {
                -1
            } else {
                s.len() as _
            }
        } else {
            let mut num = 0_u32;
            let mut result = 1;

            for c in s.bytes() {
                let c = u32::from(c - b'0');

                num = num
                    .checked_mul(10)
                    .and_then(|value| value.checked_add(c))
                    .unwrap_or(u32::MAX);

                if k < num {
                    num = c;
                    result += 1;
                }
            }

            result
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2522](https://leetcode.cn/problems/partition-string-into-substrings-with-values-at-most-k/description/) · [LeetCode #2522](https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/description/)。
