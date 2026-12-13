# [2226. 每个小孩最多能分到多少糖果 (Maximum Candies Allocated to K Children)](https://leetcode.cn/problems/maximum-candies-allocated-to-k-children/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-candies-allocated-to-k-children/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-candies-allocated-to-k-children/description/) | 源码：[JavaScript](./2226%20Maximum%20Candies%20Allocated%20to%20K%20Children.js) · [Go](./2226%20Maximum%20Candies%20Allocated%20to%20K%20Children.go) · [Rust](./2226%20Maximum%20Candies%20Allocated%20to%20K%20Children.rs)

## 题目描述

<p>给你一个 <strong>下标从 0 开始</strong> 的整数数组 <code>candies</code> 。数组中的每个元素表示大小为 <code>candies[i]</code> 的一堆糖果。你可以将每堆糖果分成任意数量的 <strong>子堆</strong> ，但 <strong>无法</strong> 再将两堆合并到一起。</p>

<p>另给你一个整数 <code>k</code> 。你需要将这些糖果分配给 <code>k</code> 个小孩，使每个小孩分到 <strong>相同</strong> 数量的糖果。每个小孩可以拿走 <strong>至多一堆</strong> 糖果，有些糖果可能会不被分配。</p>

<p>返回每个小孩可以拿走的 <strong>最大糖果数目</strong><em> </em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>candies = [5,8,6], k = 3
<strong>输出：</strong>5
<strong>解释：</strong>可以将 candies[1] 分成大小分别为 5 和 3 的两堆，然后把 candies[2] 分成大小分别为 5 和 1 的两堆。现在就有五堆大小分别为 5、5、3、5 和 1 的糖果。可以把 3 堆大小为 5 的糖果分给 3 个小孩。可以证明无法让每个小孩得到超过 5 颗糖果。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>candies = [2,5], k = 11
<strong>输出：</strong>0
<strong>解释：</strong>总共有 11 个小孩，但只有 7 颗糖果，但如果要分配糖果的话，必须保证每个小孩至少能得到 1 颗糖果。因此，最后每个小孩都没有得到糖果，答案是 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= candies.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= candies[i] &lt;= 10<sup>7</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>12</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 每名儿童得到的糖果数必须相同，且只能来自同一堆的连续分割。 $k$ 可达 $10^{12}$，不能按人模拟。若每人能分到 $v$ 颗，则也能分到任意更小的正整数，答案关于 $v$ 单调。
>
> 在 $[0, \max(\textit{candies})]$ 上二分 $v$：一堆大小为 $x$ 的糖可切出 $\lfloor x/v \rfloor$ 份，总和不少于 $k$ 则可行。注意 $v=0$ 表示无法分配，二分下界取 $0$ 即可覆盖。

我们注意到，如果每个小孩能分到糖果数 $v$，那么对于任意 $v' \lt v$，每个小孩也能分到 $v'$ 颗糖果。因此，我们可以使用二分查找的方法找到最大的 $v$，使得每个小孩能分到 $v$ 颗糖果。

我们定义二分查找的左边界 $l = 0$，右边界 $r = \max(\textit{candies})$，其中 $\max(\textit{candies})$ 表示数组 $\textit{candies}$ 中的最大值。在二分查找的过程中，我们每次取 $v$ 的中间值 $v = \left\lfloor \frac{l + r + 1}{2} \right\rfloor$，然后计算每个小孩能分到的糖果数 $v$ 的总和，如果总和大于等于 $k$，则说明每个小孩能分到 $v$ 颗糖果，此时我们更新左边界 $l = v$，否则我们更新右边界 $r = v - 1$。最终，当 $l = r$ 时，我们找到了最大的 $v$。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 表示数组 $\textit{candies}$ 的长度，而 $M$ 表示数组 $\textit{candies}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Every child gets the same positive count, each portion cut from a single pile. $k$ can be $10^{12}$, so we cannot simulate children. Feasibility is monotone in $v$: if $v$ works, every smaller positive $v$ works.
>
> Binary-search $v$ in $[0, \max(\textit{candies})]$. A pile of size $x$ yields $\lfloor x/v \rfloor$ portions; the allocation is valid when the sum is at least $k$. The lower bound $0$ covers the empty assignment.

We notice that if each child can receive $v$ candies, then for any $v' \lt v$, each child can also receive $v'$ candies. Therefore, we can use binary search to find the maximum $v$ such that each child can receive $v$ candies.

We define the left boundary of the binary search as $l = 0$ and the right boundary as $r = \max(\textit{candies})$, where $\max(\textit{candies})$ represents the maximum value in the array $\textit{candies}$. During the binary search, we take the middle value $v = \left\lfloor \frac{l + r + 1}{2} \right\rfloor$ each time, and then calculate the total number of candies each child can receive. If the total is greater than or equal to $k$, it means each child can receive $v$ candies, so we update the left boundary $l = v$. Otherwise, we update the right boundary $r = v - 1$. Finally, when $l = r$, we have found the maximum $v$.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{candies}$, and $M$ is the maximum value in the array $\textit{candies}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入糖果数组 candies 与人数 k"]) --> A["置二分区间 l = 0，r = max(candies)"]
    A --> B{"l 小于 r?"}
    B -->|"否"| Z(["返回每人最多糖果数 l"])
    B -->|"是"| C["取右上中点 mid，统计可切分总数 sum(⌊cur / mid⌋)"]
    C --> D{"可分份数 ≥ k?"}
    D -->|"是"| E["尝试更大值，置 l = mid"]
    D -->|"否"| F["不可行，缩小上界置 r = mid - 1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2226 Maximum Candies Allocated to K Children.js](./2226%20Maximum%20Candies%20Allocated%20to%20K%20Children.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-candies-allocated-to-k-children/description/
 */

/**
 * @param {number[]} candies
 * @param {number} k
 * @return {number}
 */
function maximumCandies(candies, k) {
    let [l, r] = [
        0,
        Math.max(...candies)
    ];
    while(l < r){
        const mid = l + r + 1 >> 1;
        const cnt = candies.reduce((acc, cur)=>acc + Math.floor(cur / mid), 0);
        if (cnt >= k) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l;
}
```

### Go

> 源码：[2226 Maximum Candies Allocated to K Children.go](./2226%20Maximum%20Candies%20Allocated%20to%20K%20Children.go)

```go
// @desc see:https://leetcode.com/problems/maximum-candies-allocated-to-k-children/description/

func maximumCandies(candies []int, k int64) int {
	return sort.Search(1e7, func(v int) bool {
		v++
		var cnt int64
		for _, x := range candies {
			cnt += int64(x / v)
		}
		return cnt < k
	})
}
```

### Rust

> 源码：[2226 Maximum Candies Allocated to K Children.rs](./2226%20Maximum%20Candies%20Allocated%20to%20K%20Children.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-candies-allocated-to-k-children/description/

use std::num::NonZeroU32;

impl Solution {
    fn check(candies: &[i32], mut k: u64, candidate: u32) -> bool {
        let candidate = NonZeroU32::new(candidate).unwrap();

        for &candies in candies {
            let satisfied = u64::from(candies.cast_unsigned() / candidate);

            if satisfied >= k {
                return true;
            }

            k -= satisfied;
        }

        false
    }

    pub fn maximum_candies(candies: Vec<i32>, k: i64) -> i32 {
        let candies = candies.as_slice();
        let k = k.cast_unsigned();
        let mut left = 1;
        let mut right = candies.iter().fold(0, |acc, &x| u32::max(acc, x.cast_unsigned())) + 1;

        while left < right {
            let middle = u32::midpoint(left, right);

            if Self::check(candies, k, middle) {
                left = middle + 1;
            } else {
                right = middle;
            }
        }

        (left - 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2226](https://leetcode.cn/problems/maximum-candies-allocated-to-k-children/description/) · [LeetCode #2226](https://leetcode.com/problems/maximum-candies-allocated-to-k-children/description/)。
