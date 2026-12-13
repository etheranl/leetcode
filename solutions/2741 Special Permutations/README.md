# [2741. 特别的排列 (Special Permutations)](https://leetcode.cn/problems/special-permutations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/special-permutations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/special-permutations/description/) | 源码：[JavaScript](./2741%20Special%20Permutations.js) · [Go](./2741%20Special%20Permutations.go) · [Rust](./2741%20Special%20Permutations.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，它包含 <code>n</code>&nbsp;个 <strong>互不相同</strong>&nbsp;的正整数。如果&nbsp;<code>nums</code>&nbsp;的一个排列满足以下条件，我们称它是一个特别的排列：</p>

<ul>
	<li>对于&nbsp;<code>0 &lt;= i &lt; n - 1</code>&nbsp;的下标 <code>i</code>&nbsp;，要么&nbsp;<code>nums[i] % nums[i+1] == 0</code>&nbsp;，要么&nbsp;<code>nums[i+1] % nums[i] == 0</code>&nbsp;。</li>
</ul>

<p>请你返回特别排列的总数目，由于答案可能很大，请将它对<strong>&nbsp;</strong><code>10<sup>9&nbsp;</sup>+ 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [2,3,6]
<b>输出：</b>2
<b>解释：</b>[3,6,2] 和 [2,6,3] 是 nums 两个特别的排列。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,4,3]
<b>输出：</b>2
<b>解释：</b>[3,1,4] 和 [4,1,3] 是 nums 两个特别的排列。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 14</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划

> **思考**
>
> 统计满足相邻元素互相整除的排列数。 $n\le 14$，全排列 $n!$ 偏大，但已用集合与末项决定后续选择。
>
> 令 $f[i][j]$ 表示已选掩码为 $i$、末项下标为 $j$ 的方案数。单点掩码为 $1$，否则枚举上一项 $k$，在整除条件成立时从 $f[i\oplus 2^j][k]$ 转移。对满掩码求和并取模。

我们注意到题目中数组的长度最大不超过 $14$，因此，我们可以用一个二进制整数来表示当前的状态，其中第 $i$ 位为 $1$ 表示数组中的第 $i$ 个数已经被选取，为 $0$ 表示数组中的第 $i$ 个数还未被选取。

我们定义 $f[i][j]$ 表示当前选取的整数状态为 $i$，且最后一个选取的整数下标为 $j$ 的方案数。初始时 $f[0][0]=0$，答案为 $\sum_{j=0}^{n-1}f[2^n-1][j]$。

考虑 $f[i][j]$，如果当前只有一个数被选取，那么 $f[i][j]=1$。否则，我们可以枚举上一个选择的数的下标 $k$，如果 $k$ 与 $j$ 对应的数满足题目要求，那么 $f[i][j]$ 可以从 $f[i \oplus 2^j][k]$ 转移而来。即：

$$
f[i][j]=
\begin{cases}
1, & i=2^j\\
\sum_{k=0}^{n-1}f[i \oplus 2^j][k], & i \neq 2^j \text{ 且 } \textit{nums}[j] \text{ 与 } \textit{nums}[k] \text{ 满足题目要求}\\
\end{cases}
$$

最终答案即为 $\sum_{j=0}^{n-1}f[2^n-1][j]$。注意答案可能很大，需要对 $10^9+7$ 取模。

时间复杂度 $O(n^2 2^n)$，空间复杂度 $O(n 2^n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: State Compression Dynamic Programming

> **Thinking**
>
> Count permutations in which every adjacent pair has one value dividing the other. $n\le 14$ makes $n!$ heavy, but the used set and the last index determine the rest.
>
> Let $f[i][j]$ be the number of ways to use mask $i$ and end at index $j$. A singleton mask is $1$; otherwise sum $f[i\oplus 2^j][k]$ over previous indices $k$ that satisfy the divisibility condition. Sum the full mask and reduce modulo $10^9+7$.

We notice that the maximum length of the array in the problem does not exceed $14$. Therefore, we can use an integer to represent the current state, where the $i$-th bit is $1$ if the $i$-th number in the array has been selected, and $0$ if it has not been selected.

We define $f[i][j]$ as the number of schemes where the current selected integer state is $i$, and the index of the last selected integer is $j$. Initially, $f[0][0]=0$, and the answer is $\sum_{j=0}^{n-1}f[2^n-1][j]$.

Considering $f[i][j]$, if only one number is currently selected, then $f[i][j]=1$. Otherwise, we can enumerate the index $k$ of the last selected number. If the numbers corresponding to $k$ and $j$ meet the requirements of the problem, then $f[i][j]$ can be transferred from $f[i \oplus 2^j][k]$. That is:

$$
f[i][j]=
\begin{cases}
1, & i=2^j\\
\sum_{k=0}^{n-1}f[i \oplus 2^j][k], & i \neq 2^j \text{ and } \textit{nums}[j] \text{ and } \textit{nums}[k] \text{ meet the requirements of the problem}\\
\end{cases}
$$

The final answer is $\sum_{j=0}^{n-1}f[2^n-1][j]$. Note that the answer may be very large, so we need to take the modulus of $10^9+7$.

The time complexity is $O(n^2 2^n)$, and the space complexity is $O(n 2^n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入互异数组 nums（n ≤ 14）"]) --> A["定义 f[mask][j]：已选掩码 mask 末项 j 的方案数"]
    A --> B["单元素掩码初始化 f[1 shl j][j] = 1"]
    B --> C["枚举状态 mask 与末项 j，拆出前驱掩码 ii"]
    C --> D{"nums[j] 与上一末项 k 互相整除?"}
    D -->|"是"| E["累加 f[mask][j] += f[ii][k] 并取模"]
    D -->|"否"| F{"是否枚举完状态?"}
    E --> F
    F -->|"否"| C
    F -->|"是"| Z(["对满掩码所有末项求和取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2741 Special Permutations.js](./2741%20Special%20Permutations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/special-permutations/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function specialPerm(nums) {
    const mod = 1e9 + 7;
    const n = nums.length;
    const m = 1 << n;
    const f = Array.from({
        length: m
    }, ()=>Array(n).fill(0));
    for(let i = 1; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if ((i >> j & 1) === 1) {
                const ii = i ^ 1 << j;
                if (ii === 0) {
                    f[i][j] = 1;
                    continue;
                }
                for(let k = 0; k < n; ++k){
                    if (nums[j] % nums[k] === 0 || nums[k] % nums[j] === 0) {
                        f[i][j] = (f[i][j] + f[ii][k]) % mod;
                    }
                }
            }
        }
    }
    return f[m - 1].reduce((acc, x)=>(acc + x) % mod);
}
```

### Go

> 源码：[2741 Special Permutations.go](./2741%20Special%20Permutations.go)

```go
// @desc see:https://leetcode.com/problems/special-permutations/description/

func specialPerm(nums []int) (ans int) {
	const mod int = 1e9 + 7
	n := len(nums)
	m := 1 << n
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, n)
	}
	for i := 1; i < m; i++ {
		for j, x := range nums {
			if i>>j&1 == 1 {
				ii := i ^ (1 << j)
				if ii == 0 {
					f[i][j] = 1
					continue
				}
				for k, y := range nums {
					if x%y == 0 || y%x == 0 {
						f[i][j] = (f[i][j] + f[ii][k]) % mod
					}
				}
			}
		}
	}
	for _, x := range f[m-1] {
		ans = (ans + x) % mod
	}
	return
}
```

### Rust

> 源码：[2741 Special Permutations.rs](./2741%20Special%20Permutations.rs)

```rust
// @desc see:https://leetcode.com/problems/special-permutations/description/

impl Solution {
    pub fn special_perm(nums: Vec<i32>) -> i32 {
        const MOD: i32 = 1_000_000_007;
        let n = nums.len();
        let m = 1 << n;
        let mut f = vec![vec![0; n]; m];

        for i in 1..m {
            for j in 0..n {
                if (i >> j) & 1 == 1 {
                    let ii = i ^ (1 << j);
                    if ii == 0 {
                        f[i][j] = 1;
                        continue;
                    }
                    for k in 0..n {
                        if nums[j] % nums[k] == 0 || nums[k] % nums[j] == 0 {
                            f[i][j] = (f[i][j] + f[ii][k]) % MOD;
                        }
                    }
                }
            }
        }

        let mut ans = 0;
        for &x in &f[m - 1] {
            ans = (ans + x) % MOD;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2741](https://leetcode.cn/problems/special-permutations/description/) · [LeetCode #2741](https://leetcode.com/problems/special-permutations/description/)。
