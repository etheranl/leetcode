# [875. 爱吃香蕉的珂珂 (Koko Eating Bananas)](https://leetcode.cn/problems/koko-eating-bananas/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/koko-eating-bananas/description/) · [LeetCode 英文题面](https://leetcode.com/problems/koko-eating-bananas/description/) | 源码：[JavaScript](./875%20Koko%20Eating%20Bananas.js) · [Go](./875%20Koko%20Eating%20Bananas.go) · [Rust](./875%20Koko%20Eating%20Bananas.rs)

## 题目描述

<p>珂珂喜欢吃香蕉。这里有 <code>n</code> 堆香蕉，第 <code>i</code> 堆中有&nbsp;<code>piles[i]</code>&nbsp;根香蕉。警卫已经离开了，将在 <code>h</code> 小时后回来。</p>

<p>珂珂可以决定她吃香蕉的速度 <code>k</code> （单位：根/小时）。每个小时，她将会选择一堆香蕉，从中吃掉 <code>k</code> 根。如果这堆香蕉少于 <code>k</code> 根，她将吃掉这堆的所有香蕉，然后这一小时内不会再吃更多的香蕉。&nbsp;&nbsp;</p>

<p>珂珂喜欢慢慢吃，但仍然想在警卫回来前吃掉所有的香蕉。</p>

<p>返回她可以在 <code>h</code> 小时&nbsp;<strong>内&nbsp;</strong>吃掉所有香蕉的&nbsp;<strong>最小&nbsp;</strong>速度 <code>k</code>（<code>k</code> 为整数）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">piles = [3,6,7,11], h = 8</span></p>

<p><strong>输出：</strong><span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>以每小时 4 根香蕉的速度，珂珂吃完各堆香蕉分别需要 1、2、2 和 3 小时，总共需要 8 小时。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">piles = [30,11,23,4,20], h = 5</span></p>

<p><strong>输出：</strong><span class="example-io">30</span></p>

<p><strong>解释：</strong></p>

<p>珂珂必须恰好在 1 小时内吃完每堆香蕉，因此她吃香蕉的最小速度必须为每小时 30 根。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">piles = [30,11,23,4,20], h = 6</span></p>

<p><strong>输出：</strong><span class="example-io">23</span></p>

<p><strong>解释：</strong></p>

<p>以每小时 23 根香蕉的速度，珂珂吃完第一堆香蕉需要 2 小时，吃完其余每堆香蕉各需要 1 小时，总共需要 6 小时。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= piles.length &lt;= 10<sup>4</sup></code></li>
	<li><code>piles.length &lt;= h &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= piles[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 速度 $k$ 越大，耗时越少，要在 $h$ 小时内吃完的最小 $k$。 $h$ 与堆大小达 $10^9$，枚举 $k$ 不可行，但「能否在 $h$ 小时吃完」对 $k$ 单调。
>
> 在 $[1,\max \textit{piles}]$ 上二分，判定函数把每堆按 $k$ 向上取整后求和。第一个使判定为真的速度即答案。

我们注意到，如果珂珂能够以 $k$ 的速度在 $h$ 小时内吃完所有香蕉，那么她也可以以 $k' > k$ 的速度在 $h$ 小时内吃完所有香蕉。这存在着单调性，因此我们可以使用二分查找，找到最小的满足条件的 $k$。

我们定义二分查找的左边界 $l = 1$，右边界 $r = \max(\textit{piles})$。每一次二分，我们取中间值 $\textit{mid} = \frac{l + r}{2}$，然后计算以 $\textit{mid}$ 的速度吃香蕉需要的时间 $s$。如果 $s \leq h$，说明 $\textit{mid}$ 的速度可以满足条件，我们将右边界 $r$ 更新为 $\textit{mid}$；否则，我们将左边界 $l$ 更新为 $\textit{mid} + 1$。最终，当 $l = r$ 时，我们找到了最小的满足条件的 $k$。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组 $\textit{piles}$ 的长度和最大值。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> A larger speed $k$ finishes sooner; we want the smallest $k$ that finishes within $h$ hours. $h$ and pile sizes reach $10^9$, so we binary-search the monotone predicate “can finish in $h$ hours”.
>
> Search $[1,\max \textit{piles}]$; the check sums $\lceil x/k\rceil$ over piles. The first feasible speed is the answer.

We notice that if Koko can eat all the bananas at a speed of $k$ within $h$ hours, then she can also eat all the bananas at a speed of $k' > k$ within $h$ hours. This shows monotonicity, so we can use binary search to find the smallest $k$ that satisfies the condition.

We define the left boundary of the binary search as $l = 1$, and the right boundary as $r = \max(\textit{piles})$. For each binary search, we take the middle value $\textit{mid} = \frac{l + r}{2}$, and then calculate the time $s$ required to eat bananas at a speed of $\textit{mid}$. If $s \leq h$, it means that the speed of $\textit{mid}$ can meet the condition, and we update the right boundary $r$ to $\textit{mid}$; otherwise, we update the left boundary $l$ to $\textit{mid} + 1$. Finally, when $l = r$, we find the smallest $k$ that satisfies the condition.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length and maximum value of the array $\textit{piles}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入香蕉堆 piles 与时限 h"]) --> A["设二分区间 l = 1, r = max(piles)"]
    A --> B{"l 小于 r?"}
    B -->|"否"| Z(["返回最小吃香蕉速度 l"])
    B -->|"是"| C["取中值 mid，计算总耗时 s = Σ ceil(x / mid)"]
    C --> D{"s ≤ h?"}
    D -->|"是"| E["速度可行，收缩右界 r = mid"]
    D -->|"否"| F["超时太慢，收缩左界 l = mid + 1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[875 Koko Eating Bananas.js](./875%20Koko%20Eating%20Bananas.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/koko-eating-bananas/description/
 */

/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
function minEatingSpeed(piles, h) {
    let [l, r] = [
        1,
        Math.max(...piles)
    ];
    while(l < r){
        const mid = l + r >> 1;
        const s = piles.map((x)=>Math.ceil(x / mid)).reduce((a, b)=>a + b);
        if (s <= h) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
}
```

### Go

> 源码：[875 Koko Eating Bananas.go](./875%20Koko%20Eating%20Bananas.go)

```go
// @desc see:https://leetcode.com/problems/koko-eating-bananas/description/

func minEatingSpeed(piles []int, h int) int {
	return 1 + sort.Search(slices.Max(piles), func(k int) bool {
		k++
		s := 0
		for _, x := range piles {
			s += (x + k - 1) / k
		}
		return s <= h
	})
}
```

### Rust

> 源码：[875 Koko Eating Bananas.rs](./875%20Koko%20Eating%20Bananas.rs)

```rust
// @desc see:https://leetcode.com/problems/koko-eating-bananas/description/

impl Solution {
    pub fn min_eating_speed(piles: Vec<i32>, h: i32) -> i32 {
        let mut l = 1;
        let mut r = *piles.iter().max().unwrap_or(&0);
        while l < r {
            let mid = (l + r) >> 1;
            let mut s = 0;
            for x in piles.iter() {
                s += (x + mid - 1) / mid;
            }
            if s <= h {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #875](https://leetcode.cn/problems/koko-eating-bananas/description/) · [LeetCode #875](https://leetcode.com/problems/koko-eating-bananas/description/)。
