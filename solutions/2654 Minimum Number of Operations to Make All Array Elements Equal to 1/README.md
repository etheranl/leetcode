# [2654. 使数组所有元素变成 1 的最少操作次数 (Minimum Number of Operations to Make All Array Elements Equal to 1)](https://leetcode.cn/problems/minimum-number-of-operations-to-make-all-array-elements-equal-to-1/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`最大公约数`、`数论`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-make-all-array-elements-equal-to-1/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-make-all-array-elements-equal-to-1/description/) | 源码：[JavaScript](./2654%20Minimum%20Number%20of%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%201.js) · [Go](./2654%20Minimum%20Number%20of%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%201.go) · [Rust](./2654%20Minimum%20Number%20of%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%201.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的 <strong>正</strong>&nbsp;整数数组&nbsp;<code>nums</code>&nbsp;。你可以对数组执行以下操作 <strong>任意</strong>&nbsp;次：</p>

<ul>
	<li>选择一个满足&nbsp;<code>0 &lt;= i &lt; n - 1</code>&nbsp;的下标 <code>i</code>&nbsp;，将&nbsp;<code>nums[i]</code> 或者&nbsp;<code>nums[i+1]</code>&nbsp;两者之一替换成它们的最大公约数。</li>
</ul>

<p>请你返回使数组 <code>nums</code>&nbsp;中所有元素都等于 <code>1</code>&nbsp;的 <strong>最少</strong>&nbsp;操作次数。如果无法让数组全部变成 <code>1</code>&nbsp;，请你返回 <code>-1</code>&nbsp;。</p>

<p>两个正整数的最大公约数指的是能整除这两个数的最大正整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [2,6,3,4]
<b>输出：</b>4
<b>解释：</b>我们可以执行以下操作：
- 选择下标 i = 2 ，将 nums[2] 替换为 gcd(3,4) = 1 ，得到 nums = [2,6,1,4] 。
- 选择下标 i = 1 ，将 nums[1] 替换为 gcd(6,1) = 1 ，得到 nums = [2,1,1,4] 。
- 选择下标 i = 0 ，将 nums[0] 替换为 gcd(2,1) = 1 ，得到 nums = [1,1,1,4] 。
- 选择下标 i = 2 ，将 nums[3] 替换为 gcd(1,4) = 1 ，得到 nums = [1,1,1,1] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [2,10,6,14]
<b>输出：</b>-1
<b>解释：</b>无法将所有元素都变成 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 一次操作用相邻 gcd 覆盖其中一个数。若已有 $1$，其余位置各需一次覆盖，共 $n-\textit{cnt}$。否则须先在某处制造 $1$。
>
> gcd 具有区间递降性质，最短能得到 $1$ 的子数组长度 $mi$ 即制造 $1$ 的最少步数 $mi-1$，再把这个 $1$ 扩到其余 $n-1$ 个位置。
>
> $n \le 50$，枚举区间累计 gcd 即可；若全局 gcd 大于 $1$ 则无解。

我们先统计数组 $\textit{nums}$ 中 $1$ 的个数 $\textit{cnt}$，如果 $\textit{cnt} \gt 0$，那么只需要 $n - \textit{cnt}$ 次操作，就可以将整个数组变成 $1$。

否则，我们需要首先将数组中的一个元素变成 $1$，然后剩余的最小操作次数就是 $n - 1$。

考虑如何将数组中的一个元素变成 $1$，并且使得操作次数尽可能小。实际上，我们只需要找到一个最小的连续子数组区间 $\textit{nums}[i,..j]$，使得子数组中所有元素的最大公约数为 $1$，子数组区间长度为 $mi = \min(mi, j - i + 1)$。最后我们总的操作次数就是 $n - 1 + mi - 1$。

时间复杂度 $O(n(n + \log M))$，空间复杂度 $O(\log M)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度以及数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Math

> **Thinking**
>
> An operation overwrites a neighbor with their gcd. If a $1$ already exists, the remaining $n-\textit{cnt}$ positions each need one overwrite. Otherwise a $1$ must be created first.
>
> Gcds drop on longer intervals; the shortest interval whose gcd is $1$ costs $mi-1$ operations, then $n-1$ more spread that $1$.
>
> $n \le 50$ lets us scan every interval; if the global gcd exceeds $1$, no solution exists.

We first count the number of $1$s in the array $\textit{nums}$ as $\textit{cnt}$. If $\textit{cnt} \gt 0$, then we only need $n - \textit{cnt}$ operations to turn the entire array into $1$s.

Otherwise, we need to first turn one element in the array into $1$, and then the minimum number of remaining operations is $n - 1$.

Consider how to turn one element in the array into $1$ while minimizing the number of operations. In fact, we only need to find a minimum contiguous subarray interval $\textit{nums}[i,..j]$ such that the greatest common divisor of all elements in the subarray is $1$, with the subarray length being $mi = \min(mi, j - i + 1)$. Finally, our total number of operations is $n - 1 + mi - 1$.

The time complexity is $O(n(n + \log M))$, and the space complexity is $O(\log M)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the maximum value in the array $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["统计数组中 1 的个数 cnt"]
    A --> B{"cnt 大于 0?"}
    B -->|"是"| C(["直接返回 n - cnt"])
    B -->|"否"| D["双层枚举子数组 [i..j] 累计区间 gcd"]
    D --> E{"存在子数组 gcd 等于 1?"}
    E -->|"否"| F(["无法生成 1 返回 -1"])
    E -->|"是"| G(["取最短长度 mi 返回 (mi-1) + (n-1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2654 Minimum Number of Operations to Make All Array Elements Equal to 1.js](./2654%20Minimum%20Number%20of%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%201.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-all-array-elements-equal-to-1/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    const n = nums.length;
    let cnt = 0;
    for (const x of nums){
        if (x === 1) {
            ++cnt;
        }
    }
    if (cnt > 0) {
        return n - cnt;
    }
    let mi = n + 1;
    for(let i = 0; i < n; ++i){
        let g = 0;
        for(let j = i; j < n; ++j){
            g = gcd(g, nums[j]);
            if (g === 1) {
                mi = Math.min(mi, j - i + 1);
            }
        }
    }
    return mi > n ? -1 : n - 1 + mi - 1;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
```

### Go

> 源码：[2654 Minimum Number of Operations to Make All Array Elements Equal to 1.go](./2654%20Minimum%20Number%20of%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%201.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-all-array-elements-equal-to-1/description/

func minOperations(nums []int) int {
	n := len(nums)
	cnt := 0
	for _, x := range nums {
		if x == 1 {
			cnt++
		}
	}
	if cnt > 0 {
		return n - cnt
	}
	mi := n + 1
	for i := 0; i < n; i++ {
		g := 0
		for j := i; j < n; j++ {
			g = gcd(g, nums[j])
			if g == 1 {
				mi = min(mi, j-i+1)
			}
		}
	}
	if mi > n {
		return -1
	}
	return n - 1 + mi - 1
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[2654 Minimum Number of Operations to Make All Array Elements Equal to 1.rs](./2654%20Minimum%20Number%20of%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%201.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-all-array-elements-equal-to-1/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let n = nums.len() as i32;
        let cnt = nums.iter().filter(|&&x| x == 1).count() as i32;
        if cnt > 0 {
            return n - cnt;
        }
        let mut mi = n + 1;
        for i in 0..nums.len() {
            let mut g = 0;
            for j in i..nums.len() {
                g = gcd(g, nums[j]);
                if g == 1 {
                    mi = mi.min((j - i + 1) as i32);
                    break;
                }
            }
        }
        if mi > n {
            -1
        } else {
            n - 1 + mi - 1
        }
    }
}

fn gcd(mut a: i32, mut b: i32) -> i32 {
    while b != 0 {
        let tmp = a % b;
        a = b;
        b = tmp;
    }
    a.abs()
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2654](https://leetcode.cn/problems/minimum-number-of-operations-to-make-all-array-elements-equal-to-1/description/) · [LeetCode #2654](https://leetcode.com/problems/minimum-number-of-operations-to-make-all-array-elements-equal-to-1/description/)。
