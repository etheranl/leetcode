# [903. DI 序列的有效排列 (Valid Permutations for DI Sequence)](https://leetcode.cn/problems/valid-permutations-for-di-sequence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-permutations-for-di-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-permutations-for-di-sequence/description/) | 源码：[JavaScript](./903%20Valid%20Permutations%20for%20DI%20Sequence.js) · [Go](./903%20Valid%20Permutations%20for%20DI%20Sequence.go) · [Rust](./903%20Valid%20Permutations%20for%20DI%20Sequence.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的字符串 <code>s</code> ，其中 <code>s[i]</code> 是:</p>

<ul>
	<li><code>“D”</code> 意味着减少，或者</li>
	<li><code>“I”</code> 意味着增加</li>
</ul>

<p><strong>有效排列</strong>&nbsp;是对有&nbsp;<code>n + 1</code>&nbsp;个在&nbsp;<code>[0, n]</code>&nbsp; 范围内的整数的一个排列&nbsp;<code>perm</code>&nbsp;，使得对所有的&nbsp;<code>i</code>：</p>

<ul>
	<li>如果 <code>s[i] == 'D'</code>，那么&nbsp;<code>perm[i] &gt; perm[i+1]</code>，以及；</li>
	<li>如果 <code>s[i] == 'I'</code>，那么 <code>perm[i] &lt; perm[i+1]</code>。</li>
</ul>

<p>返回 <em><strong>有效排列 </strong>&nbsp;</em><code>perm</code><em>的数量 </em>。因为答案可能很大，所以请<strong>返回你的答案对</strong>&nbsp;<code>10<sup>9</sup>&nbsp;+ 7</code><strong>&nbsp;取余</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "DID"
<strong>输出：</strong>5
<strong>解释：</strong>
(0, 1, 2, 3) 的五个有效排列是：
(1, 0, 3, 2)
(2, 0, 3, 1)
(2, 1, 3, 0)
(3, 0, 2, 1)
(3, 1, 2, 0)
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> s = "D"
<strong>输出:</strong> 1
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == s.length</code></li>
	<li><code>1 &lt;= n &lt;= 200</code></li>
	<li><code>s[i]</code>&nbsp;不是&nbsp;<code>'I'</code>&nbsp;就是&nbsp;<code>'D'</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 长度为 $n$ 的 DI 串对应 $0..n$ 的排列， $n$ 可达 $200$，枚举排列不可行。关键在于相对名次：放完前 $i$ 个数后，下一个数在剩余数中的名次 $j$ 决定与上一位置的升降关系。
>
> 定义 $f[i][j]$ 为前 $i$ 个字符、以名次 $j$ 结尾的方案数。遇 `'D'` 时从更大的名次转移，遇 `'I'` 时从更小的名次转移；已用名次压缩到 $[0,i]$，得到立方级递推。

我们定义 $f[i][j]$ 表示字符串的前 $i$ 个字符中，以数字 $j$ 结尾的满足题目要求的排列的数量。初始时 $f[0][0]=1$，其余 $f[0][j]=0$。答案为 $\sum_{j=0}^n f[n][j]$。

考虑 $f[i][j]$，其中 $j \in [0, i]$。

如果第 $i$ 个字符 $s[i-1]$ 是 `'D'`，那么 $f[i][j]$ 可以从 $f[i-1][k]$ 转移而来，其中 $k \in [j+1, i]$，而由于 $k-1$ 最大只能为 $i-1$，我们将 $k$ 向左移动一位，那么 $k \in [j, i-1]$，因此有 $f[i][j] = \sum_{k=j}^{i-1} f[i-1][k]$。

如果第 $i$ 个字符 $s[i-1]$ 是 `'I'`，那么 $f[i][j]$ 可以从 $f[i-1][k]$ 转移而来，其中 $k \in [0, j-1]$，因此有 $f[i][j] = \sum_{k=0}^{j-1} f[i-1][k]$。

最终的答案即为 $\sum_{j=0}^n f[n][j]$。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A DI string of length $n$ asks for permutations of $0..n$. $n$ can be $200$, so listing permutations is impossible. After $i$ numbers are placed, only the rank $j$ among the remaining values matters for the next rise or fall.
>
> Let $f[i][j]$ be the number of ways for the first $i$ characters ending at rank $j$. `'D'` sums from larger ranks and `'I'` from smaller ones, after ranks are compressed into $[0,i]$. The resulting recurrence is cubic.

We define $f[i][j]$ as the number of permutations that satisfy the problem's requirements with the first $i$ characters of the string ending with the number $j$. Initially, $f[0][0]=1$, and the rest $f[0][j]=0$. The answer is $\sum_{j=0}^n f[n][j]$.

Consider $f[i][j]$, where $j \in [0, i]$.

If the $i$th character $s[i-1]$ is `'D'`, then $f[i][j]$ can be transferred from $f[i-1][k]$, where $k \in [j+1, i]$. Since $k-1$ can only be up to $i-1$, we move $k$ one place to the left, so $k \in [j, i-1]$. Therefore, we have $f[i][j] = \sum_{k=j}^{i-1} f[i-1][k]$.

If the $i$th character $s[i-1]$ is `'I'`, then $f[i][j]$ can be transferred from $f[i-1][k]$, where $k \in [0, j-1]$. Therefore, we have $f[i][j] = \sum_{k=0}^{j-1} f[i-1][k]$.

The final answer is $\sum_{j=0}^n f[n][j]$.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 DI 串 s，设 f[0][0] = 1"]) --> A["遍历位置 i 从 1 到 n，枚举当前相对名次 j ∈ [0, i]"]
    A --> B{"s[i-1] == 'D'?"}
    B -->|"是"| C["下降：累加前一位名次 k ∈ [j, i-1] 的 f[i-1][k]"]
    B -->|"否"| D["上升：累加前一位名次 k ∈ [0, j-1] 的 f[i-1][k]"]
    C --> E["对转移结果取模 10^9 + 7 存入 f[i][j]"]
    D --> E
    E --> Z(["返回 Σ f[n][j] 取模结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[903 Valid Permutations for DI Sequence.js](./903%20Valid%20Permutations%20for%20DI%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-permutations-for-di-sequence/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function numPermsDISequence(s) {
    const n = s.length;
    const f = Array(n + 1).fill(0).map(()=>Array(n + 1).fill(0));
    f[0][0] = 1;
    const mod = 10 ** 9 + 7;
    for(let i = 1; i <= n; ++i){
        if (s[i - 1] === 'D') {
            for(let j = 0; j <= i; ++j){
                for(let k = j; k < i; ++k){
                    f[i][j] = (f[i][j] + f[i - 1][k]) % mod;
                }
            }
        } else {
            for(let j = 0; j <= i; ++j){
                for(let k = 0; k < j; ++k){
                    f[i][j] = (f[i][j] + f[i - 1][k]) % mod;
                }
            }
        }
    }
    let ans = 0;
    for(let j = 0; j <= n; ++j){
        ans = (ans + f[n][j]) % mod;
    }
    return ans;
}
```

### Go

> 源码：[903 Valid Permutations for DI Sequence.go](./903%20Valid%20Permutations%20for%20DI%20Sequence.go)

```go
// @desc see:https://leetcode.com/problems/valid-permutations-for-di-sequence/description/

func numPermsDISequence(s string) (ans int) {
	const mod = 1e9 + 7
	n := len(s)
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	f[0][0] = 1
	for i := 1; i <= n; i++ {
		if s[i-1] == 'D' {
			for j := 0; j <= i; j++ {
				for k := j; k < i; k++ {
					f[i][j] = (f[i][j] + f[i-1][k]) % mod
				}
			}
		} else {
			for j := 0; j <= i; j++ {
				for k := 0; k < j; k++ {
					f[i][j] = (f[i][j] + f[i-1][k]) % mod
				}
			}
		}
	}
	for j := 0; j <= n; j++ {
		ans = (ans + f[n][j]) % mod
	}
	return
}
```

### Rust

> 源码：[903 Valid Permutations for DI Sequence.rs](./903%20Valid%20Permutations%20for%20DI%20Sequence.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-permutations-for-di-sequence/description/

impl Solution {
    fn add(lhs: u32, rhs: u32) -> u32 {
        let result = lhs + rhs;

        result.checked_sub(1_000_000_007).unwrap_or(result)
    }

    pub fn num_perms_di_sequence(s: String) -> i32 {
        let mut cache = vec![0_u32; s.len() + 1];

        cache[0] = 1;

        for (i, c) in (2..).zip(s.bytes()) {
            let mut sum = 0;
            let cache = &mut cache[..i];

            if c == b'D' {
                for value in cache.iter_mut().rev() {
                    sum = Self::add(sum, *value);

                    *value = sum;
                }
            } else {
                for value in cache {
                    let new_sum = Self::add(sum, *value);

                    *value = sum;
                    sum = new_sum;
                }
            }
        }

        cache.iter().copied().fold(0, Self::add) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #903](https://leetcode.cn/problems/valid-permutations-for-di-sequence/description/) · [LeetCode #903](https://leetcode.com/problems/valid-permutations-for-di-sequence/description/)。
