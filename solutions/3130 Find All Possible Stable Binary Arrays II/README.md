# [3130. 找出所有稳定的二进制数组 II (Find All Possible Stable Binary Arrays II)](https://leetcode.cn/problems/find-all-possible-stable-binary-arrays-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-possible-stable-binary-arrays-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-possible-stable-binary-arrays-ii/description/) | 源码：[JavaScript](./3130%20Find%20All%20Possible%20Stable%20Binary%20Arrays%20II.js) · [Go](./3130%20Find%20All%20Possible%20Stable%20Binary%20Arrays%20II.go) · [Rust](./3130%20Find%20All%20Possible%20Stable%20Binary%20Arrays%20II.rs)

## 题目描述

<p>给你 3 个正整数&nbsp;<code>num_zeros</code>&nbsp;，<code>num_ones</code>&nbsp;和&nbsp;<code>limit</code>&nbsp;。</p>

<p>一个 <span data-keyword="binary-array">二进制数组</span> <code>arr</code> 如果满足以下条件，那么我们称它是 <strong>稳定的</strong> ：</p>

<ul>
	<li>0 在&nbsp;<code>arr</code>&nbsp;中出现次数 <strong>恰好</strong>&nbsp;为<strong>&nbsp;</strong><code>num_zeros</code>。</li>
	<li>1 在&nbsp;<code>arr</code>&nbsp;中出现次数 <strong>恰好</strong>&nbsp;为&nbsp;<code>num_ones</code>。</li>
	<li><code>arr</code> 中每个长度超过 <code>limit</code>&nbsp;的 <span data-keyword="subarray-nonempty">子数组</span> 都 <strong>同时</strong> 包含 0 和 1 。</li>
</ul>

<p>请你返回一个整数，表示&nbsp;<strong>稳定</strong>&nbsp;二进制数组的 <em>总</em> 数目。</p>

<p>由于答案可能很大，将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<b>取余</b>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>zero = 1, one = 1, limit = 2</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>两个稳定的二进制数组为&nbsp;<code>[1,0]</code> 和&nbsp;<code>[0,1]</code>&nbsp;，两个数组都有一个 0 和一个 1 ，且没有子数组长度大于 2 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">zero = 1, one = 2, limit = 1</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>唯一稳定的二进制数组是&nbsp;<code>[1,0,1]</code>&nbsp;。</p>

<p>二进制数组&nbsp;<code>[1,1,0]</code> 和&nbsp;<code>[0,1,1]</code>&nbsp;都有长度为 2 且元素全都相同的子数组，所以它们不稳定。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>zero = 3, one = 3, limit = 2</span></p>

<p><span class="example-io"><b>输出：</b>14</span></p>

<p><strong>解释：</strong></p>

<p>所有稳定的二进制数组包括&nbsp;<code>[0,0,1,0,1,1]</code>&nbsp;，<code>[0,0,1,1,0,1]</code>&nbsp;，<code>[0,1,0,0,1,1]</code>&nbsp;，<code>[0,1,0,1,0,1]</code>&nbsp;，<code>[0,1,0,1,1,0]</code>&nbsp;，<code>[0,1,1,0,0,1]</code>&nbsp;，<code>[0,1,1,0,1,0]</code>&nbsp;，<code>[1,0,0,1,0,1]</code>&nbsp;，<code>[1,0,0,1,1,0]</code>&nbsp;，<code>[1,0,1,0,0,1]</code>&nbsp;，<code>[1,0,1,0,1,0]</code>&nbsp;，<code>[1,0,1,1,0,0]</code>&nbsp;，<code>[1,1,0,0,1,0]</code>&nbsp;和&nbsp;<code>[1,1,0,1,0,0]</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= zero, one, limit &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 题意与 I 相同，但 $\textit{zero}$、 $\textit{one}$ 更大，朴素回溯不可行。稳定约束仍只与剩余个数及下一位有关。
>
> 超限项同样是减去「连续 $\textit{limit}+1$ 个相同位」的那一支，状态量仍为 $O(\textit{zero} \textit{one})$。
>
> 因此沿用 $\textit{dfs}(i,j,k)$ 记忆化，答案对 $10^9+7$ 取模，并在返回前清空缓存以免占用额外空间。

我们设计一个函数 $\textit{dfs}(i, j, k)$ 表示还剩下 $i$ 个 $0$ 和 $j$ 个 $1$ 且接下来待填的数字是 $k$ 的情况下，满足题目条件的稳定二进制数组的个数。那么答案就是 $\textit{dfs}(\textit{zero}, \textit{one}, 0) + \textit{dfs}(\textit{zero}, \textit{one}, 1)$。

函数 $\textit{dfs}(i, j, k)$ 的计算过程如下：

- 如果 $i \lt 0$ 或 $j \lt 0$，返回 $0$。
- 如果 $i = 0$，那么当 $k = 1$ 且 $j \leq \textit{limit}$ 时返回 $1$，否则返回 $0$。
- 如果 $j = 0$，那么当 $k = 0$ 且 $i \leq \textit{limit}$ 时返回 $1$，否则返回 $0$。
- 如果 $k = 0$，我们考虑前一个数字是 $0$ 的情况 $\textit{dfs}(i - 1, j, 0)$ 和前一个数字是 $1$ 的情况 $\textit{dfs}(i - 1, j, 1)$，如果前一个数是 $0$，那么有可能使得子数组中有超过 $\textit{limit}$ 个 $0$，即不允许出现倒数第 $\textit{limit} + 1$ 个数是 $1$ 的情况，所以我们要减去这种情况，即 $\textit{dfs}(i - \textit{limit} - 1, j, 1)$。
- 如果 $k = 1$，我们考虑前一个数字是 $0$ 的情况 $\textit{dfs}(i, j - 1, 0)$ 和前一个数字是 $1$ 的情况 $\textit{dfs}(i, j - 1, 1)$，如果前一个数是 $1$，那么有可能使得子数组中有超过 $\textit{limit}$ 个 $1$，即不允许出现倒数第 $\textit{limit} + 1$ 个数是 $0$ 的情况，所以我们要减去这种情况，即 $\textit{dfs}(i, j - \textit{limit} - 1, 0)$。

为了避免重复计算，我们使用记忆化搜索的方法。

时间复杂度 $O(\textit{zero} \textit{one})$，空间复杂度 $O(\textit{zero} \textit{one})$。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> The definition matches part I, but $\textit{zero}$ and $\textit{one}$ are larger, so backtracking is impossible. Stability still depends only on remaining counts and the next bit.
>
> Overflow is again subtracted as the branch that writes $\textit{limit}+1$ equal bits. The state space stays $O(\textit{zero} \textit{one})$.
>
> Reuse memoized $\textit{dfs}(i,j,k)$, reduce modulo $10^9+7$, and clear the cache before returning.

We design a function $\textit{dfs}(i, j, k)$ to represent the number of stable binary arrays that satisfy the problem conditions when there are $i$ $0$s and $j$ $1$s left, and the next number to be filled is $k$. The answer is $\textit{dfs}(\textit{zero}, \textit{one}, 0) + \textit{dfs}(\textit{zero}, \textit{one}, 1)$.

The calculation process of the function $\textit{dfs}(i, j, k)$ is as follows:

- If $i < 0$ or $j < 0$, return $0$.
- If $i = 0$, return $1$ when $k = 1$ and $j \leq \textit{limit}$, otherwise return $0$.
- If $j = 0$, return $1$ when $k = 0$ and $i \leq \textit{limit}$, otherwise return $0$.
- If $k = 0$, we consider the case where the previous number is $0$, $\textit{dfs}(i - 1, j, 0)$, and the case where the previous number is $1$, $\textit{dfs}(i - 1, j, 1)$. If the previous number is $0$, it may cause more than $\textit{limit}$ $0$s in the subarray, i.e., the case where the $(\textit{limit} + 1)$-th number from the end is $1$ is not allowed, so we subtract this case: $\textit{dfs}(i - \textit{limit} - 1, j, 1)$.
- If $k = 1$, we consider the case where the previous number is $0$, $\textit{dfs}(i, j - 1, 0)$, and the case where the previous number is $1$, $\textit{dfs}(i, j - 1, 1)$. If the previous number is $1$, it may cause more than $\textit{limit}$ $1$s in the subarray, i.e., the case where the $(\textit{limit} + 1)$-th number from the end is $0$ is not allowed, so we subtract this case: $\textit{dfs}(i, j - \textit{limit} - 1, 0)$.

To avoid repeated computation, we use memoized search.

The time complexity is $O(\textit{zero} \textit{one})$, and the space complexity is $O(\textit{zero} \textit{one})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大规模 zero, one 与 limit"]) --> A["初始化三维 DP 表 f[i][j][0/1]"]
    A --> B["初始化单色前缀 f[i][0][0]=1 与 f[0][j][1]=1"]
    B --> C["双重循环状态转移 f[i][j][0] 与 f[i][j][1]"]
    C --> D["转移公式累加前驱并减去越界段 f[i-limit-1][j][1]"]
    D --> E["全程对 10^9+7 取模"]
    E --> Z(["返回 (f[zero][one][0] + f[zero][one][1]) mod M"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3130 Find All Possible Stable Binary Arrays II.js](./3130%20Find%20All%20Possible%20Stable%20Binary%20Arrays%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-possible-stable-binary-arrays-ii/description/
 */

/**
 * @param {number} zero
 * @param {number} one
 * @param {number} limit
 * @return {number}
 */
function numberOfStableArrays(zero, one, limit) {
    const mod = 1e9 + 7;
    const f = Array.from({
        length: zero + 1
    }, ()=>Array.from({
            length: one + 1
        }, ()=>[
                0,
                0
            ]));
    for(let i = 1; i <= Math.min(limit, zero); i++){
        f[i][0][0] = 1;
    }
    for(let j = 1; j <= Math.min(limit, one); j++){
        f[0][j][1] = 1;
    }
    for(let i = 1; i <= zero; i++){
        for(let j = 1; j <= one; j++){
            const x = i - limit - 1 < 0 ? 0 : f[i - limit - 1][j][1];
            const y = j - limit - 1 < 0 ? 0 : f[i][j - limit - 1][0];
            f[i][j][0] = (f[i - 1][j][0] + f[i - 1][j][1] - x + mod) % mod;
            f[i][j][1] = (f[i][j - 1][0] + f[i][j - 1][1] - y + mod) % mod;
        }
    }
    return (f[zero][one][0] + f[zero][one][1]) % mod;
}
```

### Go

> 源码：[3130 Find All Possible Stable Binary Arrays II.go](./3130%20Find%20All%20Possible%20Stable%20Binary%20Arrays%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-all-possible-stable-binary-arrays-ii/description/

func numberOfStableArrays(zero int, one int, limit int) int {
	const mod int = 1e9 + 7
	f := make([][][2]int, zero+1)
	for i := range f {
		f[i] = make([][2]int, one+1)
		for j := range f[i] {
			f[i][j] = [2]int{-1, -1}
		}
	}
	var dfs func(i, j, k int) int
	dfs = func(i, j, k int) int {
		if i < 0 || j < 0 {
			return 0
		}
		if i == 0 {
			if k == 1 && j <= limit {
				return 1
			}
			return 0
		}
		if j == 0 {
			if k == 0 && i <= limit {
				return 1
			}
			return 0
		}
		res := &f[i][j][k]
		if *res != -1 {
			return *res
		}
		if k == 0 {
			*res = (dfs(i-1, j, 0) + dfs(i-1, j, 1) - dfs(i-limit-1, j, 1) + mod) % mod
		} else {
			*res = (dfs(i, j-1, 0) + dfs(i, j-1, 1) - dfs(i, j-limit-1, 0) + mod) % mod
		}
		return *res
	}
	return (dfs(zero, one, 0) + dfs(zero, one, 1)) % mod
}
```

### Rust

> 源码：[3130 Find All Possible Stable Binary Arrays II.rs](./3130%20Find%20All%20Possible%20Stable%20Binary%20Arrays%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-possible-stable-binary-arrays-ii/description/

impl Solution {
    pub fn number_of_stable_arrays(zero: i32, one: i32, limit: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn dfs(i: i32, j: i32, k: usize, limit: i32, f: &mut Vec<Vec<[i64; 2]>>) -> i64 {
            if i < 0 || j < 0 {
                return 0;
            }

            if i == 0 {
                return if k == 1 && j <= limit { 1 } else { 0 };
            }

            if j == 0 {
                return if k == 0 && i <= limit { 1 } else { 0 };
            }

            let (iu, ju) = (i as usize, j as usize);

            if f[iu][ju][k] != -1 {
                return f[iu][ju][k];
            }

            let res = if k == 0 {
                (dfs(i - 1, j, 0, limit, f) + dfs(i - 1, j, 1, limit, f)
                    - dfs(i - limit - 1, j, 1, limit, f)
                    + MOD)
                    % MOD
            } else {
                (dfs(i, j - 1, 0, limit, f) + dfs(i, j - 1, 1, limit, f)
                    - dfs(i, j - limit - 1, 0, limit, f)
                    + MOD)
                    % MOD
            };

            f[iu][ju][k] = res;
            res
        }

        let mut f = vec![vec![[-1_i64; 2]; (one + 1) as usize]; (zero + 1) as usize];

        ((dfs(zero, one, 0, limit, &mut f) + dfs(zero, one, 1, limit, &mut f)) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3130](https://leetcode.cn/problems/find-all-possible-stable-binary-arrays-ii/description/) · [LeetCode #3130](https://leetcode.com/problems/find-all-possible-stable-binary-arrays-ii/description/)。
