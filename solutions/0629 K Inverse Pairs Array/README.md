# [629. K 个逆序对数组 (K Inverse Pairs Array)](https://leetcode.cn/problems/k-inverse-pairs-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/k-inverse-pairs-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-inverse-pairs-array/description/) | 源码：[JavaScript](./629%20K%20Inverse%20Pairs%20Array.js) · [Go](./629%20K%20Inverse%20Pairs%20Array.go) · [Rust](./629%20K%20Inverse%20Pairs%20Array.rs)

## 题目描述

<p>对于一个整数数组&nbsp;<code>nums</code>，<strong>逆序对</strong>是一对满足 <code>0 &lt;= i &lt; j &lt; nums.length</code> 且&nbsp;<code>nums[i] &gt; nums[j]</code>的整数对&nbsp;<code>[i, j]</code>&nbsp;。</p>

<p>给你两个整数&nbsp;<code>n</code>&nbsp;和&nbsp;<code>k</code>，找出所有包含从&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code>&nbsp;的数字，且恰好拥有&nbsp;<code>k</code>&nbsp;个 <strong>逆序对</strong> 的不同的数组的个数。由于答案可能很大，只需要返回对 <code>10<sup>9</sup>&nbsp;+ 7</code> 取余的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, k = 0
<strong>输出：</strong>1
<strong>解释：</strong>
只有数组 [1,2,3] 包含了从1到3的整数并且正好拥有 0 个逆序对。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3, k = 1
<strong>输出：</strong>2
<strong>解释：</strong>
数组 [1,3,2] 和 [2,1,3] 都有 1 个逆序对。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>0 &lt;= k &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 前缀和

> **思考**
>
> 长度为 $n$、恰有 $k$ 个逆序对的排列数，若直接枚举排列， $n$ 与 $k$ 可达 $10^3$，不可行。
>
> 令 $f[i][j]$ 为长度 $i$、逆序对 $j$ 的个数。插入 $i$ 可新增 $0..i-1$ 个逆序，故 $f[i][j]$ 是前一行一段区间之和。用前缀和把转移降到 $O(1)$，并滚动成一维，总复杂度 $O(nk)$。

我们定义 $f[i][j]$ 表示数组长度为 $i$，逆序对数为 $j$ 的数组个数。初始时 $f[0][0] = 1$，其余 $f[i][j] = 0$。

接下来我们考虑如何得到 $f[i][j]$。

假设前 $i-1$ 个数已经确定，现在要插入数字 $i$，我们讨论 $i$ 插入到每个位置的情况：

- 如果 $i$ 插入到第 $1$ 个位置，那么逆序对增加了 $i-1$ 个，所以 $f[i][j]+=f[i-1][j-(i-1)]$。
- 如果 $i$ 插入到第 $2$ 个位置，那么逆序对增加了 $i-2$ 个，所以 $f[i][j]+=f[i-1][j-(i-2)]$。
- ...
- 如果 $i$ 插入到第 $i-1$ 个位置，那么逆序对增加了 $1$ 个，所以 $f[i][j]+=f[i-1][j-1]$。
- 如果 $i$ 插入到第 $i$ 个位置，那么逆序对不变，所以 $f[i][j]+=f[i-1][j]$。

所以 $f[i][j]=\sum_{k=1}^{i}f[i-1][j-(i-k)]$。

我们注意到 $f[i][j]$ 的计算实际上涉及到前缀和，因此，我们可以使用前缀和优化计算过程。并且，由于 $f[i][j]$ 只与 $f[i-1][j]$ 有关，因此我们可以用一个一维数组来优化空间复杂度。

时间复杂度 $O(nk)$，空间复杂度 $O(k)$。其中 $n$ 和 $k$ 分别为数组长度和逆序对数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Prefix Sum

> **Thinking**
>
> Counting permutations of length $n$ with exactly $k$ inversions by enumeration is impossible for $n,k\le 10^3$.
>
> Let $f[i][j]$ be that count. Inserting $i$ adds between $0$ and $i-1$ inversions, so $f[i][j]$ is a range sum of the previous row. Prefix sums make each transition $O(1)$; rolling the array keeps $O(k)$ memory.

We define $f[i][j]$ as the number of arrays of length $i$ with $j$ inverse pairs. Initially, $f[0][0] = 1$, and the rest $f[i][j] = 0$.

Next, we consider how to obtain $f[i][j]$.

Assume the first $i-1$ numbers are already determined, and now we need to insert the number $i$. We discuss the cases of inserting $i$ into each position:

- If $i$ is inserted into the 1st position, the number of inverse pairs increases by $i-1$, so $f[i][j] += f[i-1][j-(i-1)]$.
- If $i$ is inserted into the 2nd position, the number of inverse pairs increases by $i-2$, so $f[i][j] += f[i-1][j-(i-2)]$.
- ...
- If $i$ is inserted into the $(i-1)$th position, the number of inverse pairs increases by 1, so $f[i][j] += f[i-1][j-1]$.
- If $i$ is inserted into the $i$th position, the number of inverse pairs does not change, so $f[i][j] += f[i-1][j]$.

Therefore, $f[i][j] = \sum_{k=1}^{i} f[i-1][j-(i-k)]$.

We notice that the calculation of $f[i][j]$ actually involves prefix sums, so we can use prefix sums to optimize the calculation process. Moreover, since $f[i][j]$ only depends on $f[i-1][j]$, we can use a one-dimensional array to optimize the space complexity.

The time complexity is $O(nk)$, and the space complexity is $O(k)$, where $n$ and $k$ are the array length and the number of inverse pairs, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组长度 n 与逆序对数 k"]) --> A["初始化一维 DP f[0] = 1 与前缀和 s"]
    A --> B["外层枚举长度 i = 1..n, 内层枚举 j = 1..k"]
    B --> C["用前缀和 s[j+1] - s[max(0, j-i+1)] 取模更新 f[j]"]
    C --> D["刷新下一轮前缀和数组 s"]
    D --> B
    B --> Z(["返回 f[k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[629 K Inverse Pairs Array.js](./629%20K%20Inverse%20Pairs%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-inverse-pairs-array/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function kInversePairs(n, k) {
    const f = Array(k + 1).fill(0);
    f[0] = 1;
    const s = Array(k + 2).fill(1);
    s[0] = 0;
    const mod = 1e9 + 7;
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= k; ++j){
            f[j] = (s[j + 1] - s[Math.max(0, j - (i - 1))] + mod) % mod;
        }
        for(let j = 1; j <= k + 1; ++j){
            s[j] = (s[j - 1] + f[j - 1]) % mod;
        }
    }
    return f[k];
}
```

### Go

> 源码：[629 K Inverse Pairs Array.go](./629%20K%20Inverse%20Pairs%20Array.go)

```go
// @desc see:https://leetcode.com/problems/k-inverse-pairs-array/description/

func kInversePairs(n int, k int) int {
	f := make([]int, k+1)
	s := make([]int, k+2)
	f[0] = 1
	for i, x := range f {
		s[i+1] = s[i] + x
	}
	const mod = 1e9 + 7
	for i := 1; i <= n; i++ {
		for j := 1; j <= k; j++ {
			f[j] = (s[j+1] - s[max(0, j-(i-1))] + mod) % mod
		}
		for j := 1; j <= k+1; j++ {
			s[j] = (s[j-1] + f[j-1]) % mod
		}
	}
	return f[k]
}
```

### Rust

> 源码：[629 K Inverse Pairs Array.rs](./629%20K%20Inverse%20Pairs%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/k-inverse-pairs-array/description/

use std::mem;

impl Solution {
    pub fn k_inverse_pairs(n: i32, k: i32) -> i32 {
        const MODULUS: u32 = 1_000_000_007;
        let n = n as usize;
        let k = k as usize;
        let mut cache = vec![0_u32; k + 1];
        let mut temp = vec![0_u32; k + 1];

        cache[0] = 1;
        temp[0] = 1;

        for length in 2..=n {
            let max_inversions = length * (length - 1) / 2;
            let max_calculation_index = max_inversions / 2;
            let mut sum = 1;

            for (i, (target, num)) in temp
                .iter_mut()
                .zip(&cache)
                .enumerate()
                .take(max_calculation_index + 1)
                .skip(1)
            {
                sum += num + MODULUS - cache.get(i.wrapping_sub(length)).copied().unwrap_or(0);
                sum %= MODULUS;
                *target = sum;
            }

            if max_calculation_index < k {
                let (left, right) = temp.split_at_mut(max_calculation_index + 1);

                let left = if max_inversions % 2 == 0 {
                    &left[..left.len() - 1]
                } else {
                    left
                };

                for (target, source) in right.iter_mut().zip(left.iter().rev()) {
                    *target = *source;
                }
            }

            mem::swap(&mut cache, &mut temp);
        }

        cache[k] as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #629](https://leetcode.cn/problems/k-inverse-pairs-array/description/) · [LeetCode #629](https://leetcode.com/problems/k-inverse-pairs-array/description/)。
