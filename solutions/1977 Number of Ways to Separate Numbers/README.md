# [1977. 划分数字的方案数 (Number of Ways to Separate Numbers)](https://leetcode.cn/problems/number-of-ways-to-separate-numbers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-separate-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-separate-numbers/description/) | 源码：[JavaScript](./1977%20Number%20of%20Ways%20to%20Separate%20Numbers.js) · [Go](./1977%20Number%20of%20Ways%20to%20Separate%20Numbers.go) · [Rust](./1977%20Number%20of%20Ways%20to%20Separate%20Numbers.rs)

## 题目描述

<p>你写下了若干 <strong>正整数</strong>&nbsp;，并将它们连接成了一个字符串&nbsp;<code>num</code>&nbsp;。但是你忘记给这些数字之间加逗号了。你只记得这一列数字是 <strong>非递减</strong>&nbsp;的且&nbsp;<strong>没有</strong> 任何数字有前导 0 。</p>

<p>请你返回有多少种可能的 <strong>正整数数组</strong>&nbsp;可以得到字符串&nbsp;<code>num</code>&nbsp;。由于答案可能很大，将结果对 <code>10<sup>9</sup> + 7</code>&nbsp;<b>取余</b>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>num = "327"
<b>输出：</b>2
<b>解释：</b>以下为可能的方案：
3, 27
327
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>num = "094"
<b>输出：</b>0
<b>解释：</b>不能有数字有前导 0 ，且所有数字均为正数。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>num = "0"
<b>输出：</b>0
<strong>解释：</strong>不能有数字有前导 0 ，且所有数字均为正数。
</pre>

<p><strong>示例 4：</strong></p>

<pre><b>输入：</b>num = "9999999999999"
<b>输出：</b>101
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num.length &lt;= 3500</code></li>
	<li><code>num</code>&nbsp;只含有数字&nbsp;<code>'0'</code> 到&nbsp;<code>'9'</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 前缀和

> **思考**
>
> 把数字串切成相邻非降、无前导零的整数。枚举全部切分指数级， $n\le 3500$ 需 $O(n^2)$ DP。
>
> $dp[i][j]$ 为前 $i$ 位、末段长 $j$ 的方案。更短的前一段一定更小，可用前缀和一次加上；等长时用 LCP 比较大小再决定是否转移。
>
> $dp[i][j]$ 同时存前缀和，答案为 $dp[n][n]$。

定义 $dp[i][j]$ 表示字符串 `num` 的前 $i$ 个字符，且最后一个数字的长度为 $j$ 时的方案数。显然答案为 $\sum_{j=0}^{n} dp[n][j]$。初始值 $dp[0][0] = 1$。

对于 $dp[i][j]$，对应的上一个数的结尾应该是 $i-j$，我们可以枚举 $dp[i-j][k]$，其中 $k\le j$。对于 $k \lt j$ 的部分，即长度小于 $j$ 的方案数可以直接加给 $dp[i][j]$，即 $dp[i][j] = \sum_{k=0}^{j-1} dp[i-j][k]$。因为前一个数字更短，也就意味着它比当前数更小。这里可以用前缀和优化。

但是当 $k=j$ 时，我们需要判断同样长度的两个数字的大小关系。如果前一个数字比当前数字大，那么这种情况是不合法的，我们不应该将其加给 $dp[i][j]$。否则，我们可以将其加给 $dp[i][j]$。这里我们可以先用 $O(n^2)$ 的时间预处理得到“最长公共前缀”，然后用 $O(1)$ 的时间判断两个同样长度的数字的大小关系。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为字符串 $\textit{num}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Prefix Sum

> **Thinking**
>
> We split the digit string into non-decreasing integers without leading zeros. Exponential cuts become an $O(n^2)$ DP for $n\le 3500$.
>
> $dp[i][j]$ is the number of ways for the first $i$ digits whose last part has length $j$. A shorter previous part is always smaller and is added via a prefix sum; equal lengths use an LCP table to compare.
>
> $dp[i][j]$ also stores that prefix, so the answer is $dp[n][n]$.

Define $dp[i][j]$ to represent the number of ways to partition the first $i$ characters of the string `num` such that the length of the last number is $j$. Clearly, the answer is $\sum_{j=0}^{n} dp[n][j]$. The initial value is $dp[0][0] = 1$.

For $dp[i][j]$, the end of the previous number should be $i-j$. We can enumerate $dp[i-j][k]$, where $k \le j$. For the part where $k < j$, i.e., the number of ways with a length less than $j$ can be directly added to $dp[i][j]$, i.e., $dp[i][j] = \sum_{k=0}^{j-1} dp[i-j][k]$. Because the previous number is shorter, it means it is smaller than the current number. Here, prefix sum can be used for optimization.

However, when $k = j$, we need to compare the sizes of the two numbers of the same length. If the previous number is larger than the current number, this situation is invalid, and we should not add it to $dp[i][j]$. Otherwise, we can add it to $dp[i][j]$. Here, we can preprocess the "longest common prefix" in $O(n^2)$ time, and then compare the sizes of two numbers of the same length in $O(1)$ time.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 num"]) --> A["倒序预处理 lcp[i][j] 表（两后缀最长公共前缀）"]
    A --> B["定义 dp[i][j] 为前 i 位末段长 ≤ j 的前缀和"]
    B --> C["枚举当前右端 i 与末段长度 j"]
    C --> D{"末段首字符为 '0'?"}
    D -->|"是"| E["方案不合法，仅继承前缀和 dp[i][j - 1]"]
    D -->|"否"| F["借 lcp 比较前一段（长 j）与当前段大小"]
    F --> G["若前段更小或相等则加 dp[i - j][j]，否则加 dp[i - j][j - 1]"]
    E --> C
    G --> C
    C -->|"枚举结束"| Z(["返回 dp[n][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1977 Number of Ways to Separate Numbers.js](./1977%20Number%20of%20Ways%20to%20Separate%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-separate-numbers/description/
 */

/**
 * @param {string} num
 * @return {number}
 */
function numberOfCombinations(num) {
    const n = num.length;
    const mod = 1_000_000_007;
    const lcp = Array.from({
        length: n + 1
    }, ()=>Array(n + 1).fill(0));
    const dp = Array.from({
        length: n + 1
    }, ()=>Array(n + 1).fill(0));
    for(let i = n - 1; i >= 0; i--){
        for(let j = n - 1; j >= 0; j--){
            if (num[i] === num[j]) {
                lcp[i][j] = 1 + lcp[i + 1][j + 1];
            }
        }
    }
    function cmp(i, j, k) {
        const x = lcp[i][j];
        return x >= k || num[i + x] >= num[j + x];
    }
    dp[0][0] = 1;
    for(let i = 1; i <= n; i++){
        for(let j = 1; j <= i; j++){
            let v = 0;
            if (num[i - j] !== '0') {
                if (i - j - j >= 0 && cmp(i - j, i - j - j, j)) {
                    v = dp[i - j][j];
                } else {
                    v = dp[i - j][Math.min(j - 1, i - j)];
                }
            }
            dp[i][j] = (dp[i][j - 1] + v) % mod;
        }
    }
    return dp[n][n];
}
```

### Go

> 源码：[1977 Number of Ways to Separate Numbers.go](./1977%20Number%20of%20Ways%20to%20Separate%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-separate-numbers/description/

func numberOfCombinations(num string) int {
	n := len(num)
	lcp := make([][]int, n+1)
	dp := make([][]int, n+1)
	for i := range lcp {
		lcp[i] = make([]int, n+1)
		dp[i] = make([]int, n+1)
	}
	for i := n - 1; i >= 0; i-- {
		for j := n - 1; j >= 0; j-- {
			if num[i] == num[j] {
				lcp[i][j] = 1 + lcp[i+1][j+1]
			}
		}
	}
	cmp := func(i, j, k int) bool {
		x := lcp[i][j]
		return x >= k || num[i+x] >= num[j+x]
	}
	dp[0][0] = 1
	var mod int = 1e9 + 7
	for i := 1; i <= n; i++ {
		for j := 1; j <= i; j++ {
			v := 0
			if num[i-j] != '0' {
				if i-j-j >= 0 && cmp(i-j, i-j-j, j) {
					v = dp[i-j][j]
				} else {
					v = dp[i-j][min(j-1, i-j)]
				}
			}
			dp[i][j] = (dp[i][j-1] + v) % mod
		}
	}
	return dp[n][n]
}
```

### Rust

> 源码：[1977 Number of Ways to Separate Numbers.rs](./1977%20Number%20of%20Ways%20to%20Separate%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-separate-numbers/description/

impl Solution {
    pub fn number_of_combinations(num: String) -> i32 {
        const MODULUS: u32 = 1_000_000_007;

        let num = num.as_bytes();
        let n = num.len();
        let n_minus_1 = n - 1;
        let mut longest_common_prefixes = vec![0_u16; n_minus_1 * n_minus_1].into_boxed_slice();
        let mut cache = vec![0_u32; n * n].into_boxed_slice();

        // Compute longest common prefixes.

        let mut i = n;

        loop {
            i = i.wrapping_sub(1);

            if let Some(&left) = num.get(i) {
                let mut j = i;

                loop {
                    j += 1;

                    if let Some(&right) = num.get(j) {
                        if left == right {
                            let index = n_minus_1 * i + (j - 1);

                            longest_common_prefixes[index] =
                                1 + longest_common_prefixes.get(index + n).copied().unwrap_or(0);
                        }
                    } else {
                        break;
                    }
                }
            } else {
                break;
            }
        }

        // Dynamic programming.

        for (start, &c) in num.iter().enumerate().rev() {
            if c != b'0' {
                let max_length = n - start;
                let mut count = 1_u32;

                cache[start * n + (max_length - 1)] = count;

                for length in (1..max_length).rev() {
                    let first_end = start + length;
                    let second_end = first_end + length;

                    if second_end <= n {
                        let mut index = first_end * n + length;

                        let longest_common_prefix =
                            usize::from(longest_common_prefixes[n_minus_1 * start + start + length - 1]);

                        if longest_common_prefix >= length
                            || num[start + longest_common_prefix] < num[start + length + longest_common_prefix]
                        {
                            index -= 1;
                        }

                        count += cache[index];
                        count = count.checked_sub(MODULUS).unwrap_or(count);
                    }

                    cache[start * n + (length - 1)] = count;
                }
            }
        }

        *cache.first().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1977](https://leetcode.cn/problems/number-of-ways-to-separate-numbers/description/) · [LeetCode #1977](https://leetcode.com/problems/number-of-ways-to-separate-numbers/description/)。
