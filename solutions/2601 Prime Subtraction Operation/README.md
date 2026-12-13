# [2601. 质数减法运算 (Prime Subtraction Operation)](https://leetcode.cn/problems/prime-subtraction-operation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`二分查找`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/prime-subtraction-operation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/prime-subtraction-operation/description/) | 源码：[JavaScript](./2601%20Prime%20Subtraction%20Operation.js) · [Go](./2601%20Prime%20Subtraction%20Operation.go) · [Rust](./2601%20Prime%20Subtraction%20Operation.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，数组长度为 <code>n</code> 。</p>

<p>你可以执行无限次下述运算：</p>

<ul>
	<li>选择一个之前未选过的下标 <code>i</code> ，并选择一个 <strong>严格小于</strong> <code>nums[i]</code> 的质数 <code>p</code> ，从 <code>nums[i]</code> 中减去 <code>p</code> 。</li>
</ul>

<p>如果你能通过上述运算使得 <code>nums</code> 成为严格递增数组，则返回 <code>true</code> ；否则返回 <code>false</code> 。</p>

<p><strong>严格递增数组</strong> 中的每个元素都严格大于其前面的元素。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,9,6,10]
<strong>输出：</strong>true
<strong>解释：</strong>
在第一次运算中：选择 i = 0 和 p = 3 ，然后从 nums[0] 减去 3 ，nums 变为 [1,9,6,10] 。
在第二次运算中：选择 i = 1 和 p = 7 ，然后从 nums[1] 减去 7 ，nums 变为 [1,2,6,10] 。
第二次运算后，nums 按严格递增顺序排序，因此答案为 true 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [6,8,11,12]
<strong>输出：</strong>true
<strong>解释：</strong>nums 从一开始就按严格递增顺序排序，因此不需要执行任何运算。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,8,3]
<strong>输出：</strong>false
<strong>解释：</strong>可以证明，执行运算无法使 nums 按严格递增顺序排序，因此答案是 false 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>nums.length == n</code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理质数 + 二分查找

> **思考**
>
> 每个位置至多减一次质数，且须使整个数组严格递增。若从左向右贪心，当前值压得过低可能让后续无法衔接；若对每个位置枚举全部质数， $n \le 1000$ 且值域不超过 $1000$，时间尚可，但需要确定扫描方向。
>
> 注意到右端 $\textit{nums}[n-1]$ 越大越宽松，因此从右往左处理：当 $\textit{nums}[i] \ge \textit{nums}[i+1]$ 时，必须减去一个严格大于 $\textit{nums}[i]-\textit{nums}[i+1]$ 且小于 $\textit{nums}[i]$ 的质数，并取其中最小者，以免过度压缩左侧空间。
>
> 为此先筛出 $1000$ 以内质数表 $p$，再在 $p$ 上二分定位满足下界的最小质数。若无此类质数则不可行。

我们先预处理得到 $1000$ 以内的所有质数，记录在数组 $p$ 中。

对于数组 $\textit{nums}$ 中的每个元素 $\textit{nums}[i]$，我们需要找到一个质数 $p[j]$，使得 p[j] \gt nums[i] - nums[i + 1]，并且 $p[j]$ 尽可能小。如果找不到这样的质数，说明无法通过减法运算使得 $\textit{nums}$ 严格递增，返回 `false`。如果找到了这样的质数，我们就将 $\textit{nums}[i]$ 减去 $p[j]$，并继续处理下一个元素。

如果 $\textit{nums}$ 中的所有元素都处理完了，说明可以通过减法运算使得 $\textit{nums}$ 严格递增，返回 `true`。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing prime numbers + binary search

> **Thinking**
>
> Each index may subtract a prime at most once, and the array must become strictly increasing. Greedy left-to-right may compress a value too far for later positions. Enumerating primes at every index is feasible for $n \le 1000$ and values at most $1000$, but the scan direction still matters.
>
> The rightmost value $\textit{nums}[n-1]$ is freer when larger, so we process from right to left. When $\textit{nums}[i] \ge \textit{nums}[i+1]$, we must subtract a prime strictly larger than $\textit{nums}[i]-\textit{nums}[i+1]$ and smaller than $\textit{nums}[i]$, taking the smallest such prime so the left side keeps as much room as possible.
>
> We therefore sieve primes up to $1000$ into $p$ and binary-search the least prime above that lower bound. If none exists, the array cannot be made strictly increasing.

We first preprocess all the primes within $1000$ and record them in the array $p$.

For each element $\textit{nums}[i]$ in the array $\textit{nums}$, we need to find a prime $p[j]$ such that $p[j] \gt \textit{nums}[i] - \textit{nums}[i + 1]$ and $p[j]$ is as small as possible. If there is no such prime, it means that it cannot be strictly increased by subtraction operations, return `false`. If there is such a prime, we will subtract $p[j]$ from $\textit{nums}[i]$ and continue to process the next element.

If all the elements in $\textit{nums}$ are processed, it means that it can be strictly increased by subtraction operations, return `true`.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["预处理小于 max(nums) 的质数表 p"]
    A --> B["从右向左遍历下标 i = n-2 到 0"]
    B --> C{"nums[i] ≥ nums[i + 1]?"}
    C -->|"否"| B
    C -->|"是"| D["找大于 nums[i]-nums[i+1] 的最小质数 q"]
    D --> E{"存在合法 q 且 nums[i] - q 大于 0?"}
    E -->|"否"| F(["返回 false"])
    E -->|"是"| G["更新 nums[i] -= q 后继续向左"]
    G --> B
    B -->|"全部满足严格递增"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2601 Prime Subtraction Operation.js](./2601%20Prime%20Subtraction%20Operation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/prime-subtraction-operation/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function primeSubOperation(nums) {
    const p = [];
    const max = Math.max(...nums);

    for (let i = 2; i < max; i++) {
        let isPrime = true;

        for (const x of p) {
            if (i % x === 0) {
                isPrime = false;
                break;
            }
        }

        while (isPrime && p.length <= i) {
            p.push(i);
        }
    }

    for (let i = nums.length - 2; i >= 0; i--) {
        if (nums[i] < nums[i + 1]) continue;

        const [x, next] = [nums[i], nums[i + 1]];
        const prime = p[x - next + 1];

        if (!prime || prime >= x) return false;
        nums[i] -= prime;
    }

    return true;
}
```

### Go

> 源码：[2601 Prime Subtraction Operation.go](./2601%20Prime%20Subtraction%20Operation.go)

```go
// @desc see:https://leetcode.com/problems/prime-subtraction-operation/description/

func primeSubOperation(nums []int) bool {
	p := []int{}
	for i := 2; i <= 1000; i++ {
		ok := true
		for _, j := range p {
			if i%j == 0 {
				ok = false
				break
			}
		}
		if ok {
			p = append(p, i)
		}
	}
	for i := len(nums) - 2; i >= 0; i-- {
		if nums[i] < nums[i+1] {
			continue
		}
		j := sort.SearchInts(p, nums[i]-nums[i+1]+1)
		if j == len(p) || p[j] >= nums[i] {
			return false
		}
		nums[i] -= p[j]
	}
	return true
}
```

### Rust

> 源码：[2601 Prime Subtraction Operation.rs](./2601%20Prime%20Subtraction%20Operation.rs)

```rust
// @desc see:https://leetcode.com/problems/prime-subtraction-operation/description/

impl Solution {
    pub fn prime_sub_operation(nums: Vec<i32>) -> bool {
        const PRIMES: [u16; 168] = [
            2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103,
            107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223,
            227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331, 337, 347,
            349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419, 421, 431, 433, 439, 443, 449, 457, 461, 463,
            467, 479, 487, 491, 499, 503, 509, 521, 523, 541, 547, 557, 563, 569, 571, 577, 587, 593, 599, 601, 607,
            613, 617, 619, 631, 641, 643, 647, 653, 659, 661, 673, 677, 683, 691, 701, 709, 719, 727, 733, 739, 743,
            751, 757, 761, 769, 773, 787, 797, 809, 811, 821, 823, 827, 829, 839, 853, 857, 859, 863, 877, 881, 883,
            887, 907, 911, 919, 929, 937, 941, 947, 953, 967, 971, 977, 983, 991, 997,
        ];

        let mut prev = 0;

        nums.iter().all(|&num| {
            let num = num as u16;

            if num <= prev {
                return false;
            }

            let upper_bound = num - prev;
            let index = PRIMES.partition_point(|&x| x < upper_bound);

            prev = num - PRIMES.get(index.wrapping_sub(1)).copied().unwrap_or(0);

            true
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2601](https://leetcode.cn/problems/prime-subtraction-operation/description/) · [LeetCode #2601](https://leetcode.com/problems/prime-subtraction-operation/description/)。
