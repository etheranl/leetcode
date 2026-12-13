# [1482. 制作 m 束花所需的最少天数 (Minimum Number of Days to Make m Bouquets)](https://leetcode.cn/problems/minimum-number-of-days-to-make-m-bouquets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-days-to-make-m-bouquets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/description/) | 源码：[JavaScript](./1482%20Minimum%20Number%20of%20Days%20to%20Make%20m%20Bouquets.js) · [Go](./1482%20Minimum%20Number%20of%20Days%20to%20Make%20m%20Bouquets.go) · [Rust](./1482%20Minimum%20Number%20of%20Days%20to%20Make%20m%20Bouquets.rs)

## 题目描述

<p>给你一个整数数组 <code>bloomDay</code>，以及两个整数 <code>m</code> 和 <code>k</code> 。</p>

<p>现需要制作 <code>m</code> 束花。制作花束时，需要使用花园中 <strong>相邻的 <code>k</code> 朵花</strong> 。</p>

<p>花园中有 <code>n</code> 朵花，第 <code>i</code> 朵花会在 <code>bloomDay[i]</code> 时盛开，<strong>恰好</strong> 可以用于 <strong>一束</strong> 花中。</p>

<p>请你返回从花园中摘 <code>m</code> 束花需要等待的 <strong>最少</strong> 的天数。如果不能摘到 <code>m</code> 束花则返回 -1。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>bloomDay = [1,10,3,10,2], m = 3, k = 1
<strong>输出：</strong>3
<strong>解释：</strong>让我们一起观察这三天的花开过程，x 表示花开，而 _ 表示花还未开。
现在需要制作 3 束花，每束只需要 1 朵。
1 天后：[x, _, _, _, _]   // 只能制作 1 束花
2 天后：[x, _, _, _, x]   // 只能制作 2 束花
3 天后：[x, _, x, _, x]   // 可以制作 3 束花，答案为 3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>bloomDay = [1,10,3,10,2], m = 3, k = 2
<strong>输出：</strong>-1
<strong>解释：</strong>要制作 3 束花，每束需要 2 朵花，也就是一共需要 6 朵花。而花园中只有 5 朵花，无法满足制作要求，返回 -1 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>bloomDay = [7,7,7,7,12,7,7], m = 2, k = 3
<strong>输出：</strong>12
<strong>解释：</strong>要制作 2 束花，每束需要 3 朵。
花园在 7 天后和 12 天后的情况如下：
7 天后：[x, x, x, x, _, x, x]
可以用前 3 朵盛开的花制作第一束花。但不能使用后 3 朵盛开的花，因为它们不相邻。
12 天后：[x, x, x, x, x, x, x]
显然，我们可以用不同的方式制作两束花。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>bloomDay = [1000000000,1000000000], m = 1, k = 1
<strong>输出：</strong>1000000000
<strong>解释：</strong>需要等 1000000000 天才能采到花来制作花束
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>bloomDay = [1,10,2,9,3,8,4,7,5,6], m = 4, k = 2
<strong>输出：</strong>9
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>bloomDay.length == n</code></li>
	<li><code>1 &lt;= n &lt;= 10^5</code></li>
	<li><code>1 &lt;= bloomDay[i] &lt;= 10^9</code></li>
	<li><code>1 &lt;= m &lt;= 10^6</code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 天数越大越容易凑齐 $m$ 束，具有单调性。 $n\le 10^5$、 $\textit{bloomDay}_i\le 10^9$，对天数二分。判定时从左到右数连续已开且长度为 $k$ 的段数是否至少 $m$。找不到则返回 $-1$。

根据题目描述，如果一个天数 $t$ 可以满足制作 $m$ 束花，那么对任意 $t' > t$，也一定可以满足制作 $m$ 束花。因此，我们可以使用二分查找的方法找到最小的满足制作 $m$ 束花的天数。

我们记花园中最大的开花天数为 $mx$，接下来，我们定义二分查找的左边界 $l = 1$，右边界 $r = mx + 1$。

然后，我们进行二分查找，对于每一个中间值 $\textit{mid} = \frac{l + r}{2}$，我们判断是否可以制作 $m$ 束花。如果可以，我们将右边界 $r$ 更新为 $\textit{mid}$，否则，我们将左边界 $l$ 更新为 $\textit{mid} + 1$。

最终，当 $l = r$ 时，结束二分查找。此时如果 $l > mx$，说明无法制作 $m$ 束花，返回 $-1$，否则返回 $l$。

因此，问题转换为判断一个天数 $\textit{days}$ 是否可以制作 $m$ 束花。

我们可以使用一个函数 $\textit{check}(\textit{days})$ 来判断是否可以制作 $m$ 束花。具体地，我们从左到右遍历花园中的每一朵花，如果当前花开的天数小于等于 $\textit{days}$，我们将当前花加入到当前花束中，否则，我们将当前花束清空。当当前花束中的花的数量等于 $k$ 时，我们将当前花束的数量加一，并清空当前花束。最后，我们判断当前花束的数量是否大于等于 $m$，如果是，说明可以制作 $m$ 束花，否则，说明无法制作 $m$ 束花。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别为花园中的花的数量和最大的开花天数，本题中 $M \leq 10^9$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> More days only make it easier to form $m$ bouquets. $n\le 10^5$ and bloom days reach $10^9$, so binary-search the day. The check counts adjacent blooms of length $k$. If no day works, return $-1$.

According to the problem description, if a day $t$ can satisfy making $m$ bouquets, then for any $t' > t$, it can also satisfy making $m$ bouquets. Therefore, we can use binary search to find the minimum day that satisfies making $m$ bouquets.

Let $mx$ be the maximum blooming day in the garden. Next, we define the left boundary of the binary search as $l = 1$ and the right boundary as $r = mx + 1$.

Then, we perform binary search. For each middle value $\textit{mid} = \frac{l + r}{2}$, we check if it is possible to make $m$ bouquets. If it is possible, we update the right boundary $r$ to $\textit{mid}$; otherwise, we update the left boundary $l$ to $\textit{mid} + 1$.

Finally, when $l = r$, the binary search ends. At this point, if $l > mx$, it means it is not possible to make $m$ bouquets, and we return $-1$; otherwise, we return $l$.

Therefore, the problem is reduced to checking if a day $\textit{days}$ can make $m$ bouquets.

We can use a function $\textit{check}(\textit{days})$ to determine if it is possible to make $m$ bouquets. Specifically, we traverse each flower in the garden from left to right. If the blooming day of the current flower is less than or equal to $\textit{days}$, we add the current flower to the current bouquet; otherwise, we clear the current bouquet. When the number of flowers in the current bouquet equals $k$, we increment the bouquet count and clear the current bouquet. Finally, we check if the bouquet count is greater than or equal to $m$. If it is, it means it is possible to make $m$ bouquets; otherwise, it is not possible.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the number of flowers in the garden and the maximum blooming day, respectively. In this problem, $M \leq 10^9$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 bloomDay, m, k"]) --> A["置二分边界 l = 1，r = max(bloomDay) + 1"]
    A --> B{"l 小于 r?"}
    B -->|"是"| C["取 mid，统计连续开花 ≤ mid 且长为 k 的花束数 cnt"]
    C --> D{"cnt ≥ m?"}
    D -->|"是"| E["收缩右界 r = mid"]
    D -->|"否"| F["收缩左界 l = mid + 1"]
    E --> B
    F --> B
    B -->|"否"| Z(["若 l ≤ max 返回 l，否则返 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1482 Minimum Number of Days to Make m Bouquets.js](./1482%20Minimum%20Number%20of%20Days%20to%20Make%20m%20Bouquets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/description/
 */

/**
 * @param {number[]} bloomDay
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
function minDays(bloomDay, m, k) {
    const mx = Math.max(...bloomDay);
    let [l, r] = [
        1,
        mx + 1
    ];
    const check = (days)=>{
        let [cnt, cur] = [
            0,
            0
        ];
        for (const x of bloomDay){
            cur = x <= days ? cur + 1 : 0;
            if (cur === k) {
                cnt++;
                cur = 0;
            }
        }
        return cnt >= m;
    };
    while(l < r){
        const mid = l + r >> 1;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l > mx ? -1 : l;
}
```

### Go

> 源码：[1482 Minimum Number of Days to Make m Bouquets.go](./1482%20Minimum%20Number%20of%20Days%20to%20Make%20m%20Bouquets.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/description/

func minDays(bloomDay []int, m int, k int) int {
	mx := slices.Max(bloomDay)
	if l := sort.Search(mx+2, func(days int) bool {
		cnt, cur := 0, 0
		for _, x := range bloomDay {
			if x <= days {
				cur++
				if cur == k {
					cnt++
					cur = 0
				}
			} else {
				cur = 0
			}
		}
		return cnt >= m
	}); l <= mx {
		return l
	}
	return -1

}
```

### Rust

> 源码：[1482 Minimum Number of Days to Make m Bouquets.rs](./1482%20Minimum%20Number%20of%20Days%20to%20Make%20m%20Bouquets.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/description/

use std::num::NonZeroU32;

impl Solution {
    fn inner(bloom_day: &[i32], m: u32, k: NonZeroU32) -> u32 {
        let check = |middle: u32| {
            let mut length = 0;
            let mut bouquets = 0;

            for &day in bloom_day {
                if day.cast_unsigned() <= middle {
                    length += 1;
                } else {
                    bouquets += length / k;

                    if bouquets >= m {
                        return true;
                    }

                    length = 0;
                }
            }

            bouquets += length / k;
            bouquets >= m
        };

        let mut start = 1;
        let mut count = u32::MAX - 1;

        loop {
            let half = count / 2;
            let middle = start + half;

            if check(middle) {
                count = half;
            } else {
                start = middle + 1;
                count -= half + 1;
            }

            if count == 0 {
                break;
            }
        }

        start
    }

    pub fn min_days(bloom_day: Vec<i32>, m: i32, k: i32) -> i32 {
        Self::inner(
            &bloom_day,
            m.cast_unsigned(),
            NonZeroU32::new(k.cast_unsigned()).unwrap(),
        ) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1482](https://leetcode.cn/problems/minimum-number-of-days-to-make-m-bouquets/description/) · [LeetCode #1482](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/description/)。
