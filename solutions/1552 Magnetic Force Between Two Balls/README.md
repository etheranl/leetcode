# [1552. 两球之间的磁力 (Magnetic Force Between Two Balls)](https://leetcode.cn/problems/magnetic-force-between-two-balls/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/magnetic-force-between-two-balls/description/) · [LeetCode 英文题面](https://leetcode.com/problems/magnetic-force-between-two-balls/description/) | 源码：[JavaScript](./1552%20Magnetic%20Force%20Between%20Two%20Balls.js) · [Go](./1552%20Magnetic%20Force%20Between%20Two%20Balls.go) · [Rust](./1552%20Magnetic%20Force%20Between%20Two%20Balls.rs)

## 题目描述

<p>在代号为 C-137 的地球上，Rick 发现如果他将两个球放在他新发明的篮子里，它们之间会形成特殊形式的磁力。Rick 有&nbsp;<code>n</code>&nbsp;个空的篮子，第&nbsp;<code>i</code>&nbsp;个篮子的位置在&nbsp;<code>position[i]</code>&nbsp;，Morty&nbsp;想把&nbsp;<code>m</code>&nbsp;个球放到这些篮子里，使得任意两球间&nbsp;<strong>最小磁力</strong>&nbsp;最大。</p>

<p>已知两个球如果分别位于&nbsp;<code>x</code>&nbsp;和&nbsp;<code>y</code>&nbsp;，那么它们之间的磁力为&nbsp;<code>|x - y|</code>&nbsp;。</p>

<p>给你一个整数数组&nbsp;<code>position</code>&nbsp;和一个整数&nbsp;<code>m</code>&nbsp;，请你返回最大化的最小磁力。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/q3v1.jpg" style="height: 195px; width: 562px;"></p>

<pre><strong>输入：</strong>position = [1,2,3,4,7], m = 3
<strong>输出：</strong>3
<strong>解释：</strong>将 3 个球分别放入位于 1，4 和 7 的三个篮子，两球间的磁力分别为 [3, 3, 6]。最小磁力为 3 。我们没办法让最小磁力大于 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>position = [5,4,3,2,1,1000000000], m = 2
<strong>输出：</strong>999999999
<strong>解释：</strong>我们使用位于 1 和 1000000000 的篮子时最小磁力最大。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == position.length</code></li>
	<li><code>2 &lt;= n &lt;= 10^5</code></li>
	<li><code>1 &lt;= position[i] &lt;= 10^9</code></li>
	<li>所有&nbsp;<code>position</code>&nbsp;中的整数 <strong>互不相同</strong>&nbsp;。</li>
	<li><code>2 &lt;= m &lt;= position.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 在篮子上放 $m$ 个球，最大化任意两球间距的最小值。位置坐标达 $10^9$，不能按间距枚举所有放法； $n\le 10^5$，需要更快的判定。
>
> 间距越大能放下的球越少，存在单调性。排序后二分间距 $f$，从左到右贪心：与上一球距离至少为 $f$ 才放入。用「无法放下 $m$ 个」作为二分键，第一个失败的 $f$ 的前驱即为最大可行间距。

我们注意到，任意两球间的最小磁力越大，能够放入的球的数量就越少，这存在着单调性。我们可以使用二分查找，找到最大的最小磁力，使得能够放入的球的数量不小于 $m$。

我们首先对篮子的位置进行排序，然后使用二分查找的方法，定义二分查找的左边界 $l = 1$，右边界 $r = \textit{position}[n - 1]$，其中 $n$ 为篮子的数量。在每次二分查找的过程中，我们计算取中值 $m = (l + r + 1) / 2$，然后判断是否存在一种放置球的方法，使得能够放入的球的数量不小于 $m$。

问题转换为判断一个给定的最小磁力 $f$ 是否能够放入 $m$ 个球。我们可以从左到右遍历篮子的位置，如果上一个球的位置与当前篮子的位置的距离大于等于 $f$，则说明可以在当前篮子放置一个球。最后判断放置的球的数量是否不小于 $m$ 即可。

时间复杂度 $O(n \log n + n \log M)$，空间复杂度 $O(\log n)$。其中 $n$ 和 $M$ 分别为篮子的数量和篮子的位置的最大值。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Place $m$ balls to maximize the minimum gap. Positions reach $10^9$, so we cannot enumerate layouts by gap; $n\le 10^5$ still allows a fast feasibility test.
>
> Larger gaps admit fewer balls, which is monotone. After sorting, binary-search a gap $f$ and scan left to right, placing a ball only when it is at least $f$ from the previous one. Treat “cannot place $m$ balls” as the search key; the predecessor of the first failing $f$ is the largest feasible gap.

We notice that the greater the minimum magnetic force between any two balls, the fewer balls can be placed, which exhibits monotonicity. We can use binary search to find the maximum minimum magnetic force that allows the number of balls not less than $m$ to be placed.

First, we sort the positions of the baskets, and then use binary search with the left boundary $l = 1$ and the right boundary $r = \textit{position}[n - 1]$, where $n$ is the number of baskets. In each binary search iteration, we calculate the midpoint $m = (l + r + 1) / 2$, and then determine if there is a way to place the balls such that the number of balls placed is not less than $m$.

The problem is transformed into determining whether a given minimum magnetic force $f$ can place $m$ balls. We can traverse the positions of the baskets from left to right, and if the distance between the position of the last ball and the current basket's position is greater than or equal to $f$, it indicates that a ball can be placed in the current basket. Finally, we check if the number of balls placed is not less than $m$.

The time complexity is $O(n \log n + n \log M)$, and the space complexity is $O(\log n)$, where $n$ and $M$ respectively represent the number of baskets and the maximum value of the basket positions.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入篮子坐标 position 与球数 m"]) --> A["升序排序 position，设二分上下界 l 与 r"]
    A --> B{"l ≤ r?"}
    B -->|"是"| C["取中值 mid，从左贪心统计间距 ≥ mid 可放球数 cnt"]
    C --> D{"cnt ≥ m?"}
    D -->|"是"| E["记录可行解并右移左界 l = mid + 1"]
    D -->|"否"| F["间距过大，左移右界 r = mid - 1"]
    E --> B
    F --> B
    B -->|"否"| Z(["返回最大可行最小磁力"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1552 Magnetic Force Between Two Balls.js](./1552%20Magnetic%20Force%20Between%20Two%20Balls.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/magnetic-force-between-two-balls/description/
 */

/**
 * @param {number[]} position
 * @param {number} m
 * @return {number}
 */
var maxDistance = function (position, m) {
    position.sort((a, b) => a - b);
    let [l, r] = [1, position.at(-1)];
    const count = f => {
        let cnt = 1;
        let prev = position[0];
        for (const curr of position) {
            if (curr - prev >= f) {
                cnt++;
                prev = curr;
            }
        }
        return cnt;
    };
    while (l < r) {
        const mid = (l + r + 1) >> 1;
        if (count(mid) >= m) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l;
};
```

### Go

> 源码：[1552 Magnetic Force Between Two Balls.go](./1552%20Magnetic%20Force%20Between%20Two%20Balls.go)

```go
// @desc see:https://leetcode.com/problems/magnetic-force-between-two-balls/description/

func maxDistance(position []int, m int) int {
	sort.Ints(position)
	return sort.Search(position[len(position)-1], func(f int) bool {
		prev := position[0]
		cnt := 1
		for _, curr := range position {
			if curr-prev >= f {
				cnt++
				prev = curr
			}
		}
		return cnt < m
	}) - 1
}
```

### Rust

> 源码：[1552 Magnetic Force Between Two Balls.rs](./1552%20Magnetic%20Force%20Between%20Two%20Balls.rs)

```rust
// @desc see:https://leetcode.com/problems/magnetic-force-between-two-balls/description/

impl Solution {
    fn check(position: &[u32], mut m: u32, middle: u32) -> bool {
        let mut iter = position.iter().copied();
        let mut prev = iter.next().unwrap();

        m -= 1;

        for x in iter {
            if x - prev >= middle {
                m -= 1;

                if m == 0 {
                    return true;
                }

                prev = x;
            }
        }

        false
    }

    pub fn max_distance(position: Vec<i32>, m: i32) -> i32 {
        let mut position = position.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let position = position.as_mut_slice();
        let m = m.cast_unsigned();

        assert!(position.len() > 1);

        position.sort_unstable();

        let mut low = 2;
        let mut high = (*position.last().unwrap() - position.first().unwrap()) / (m - 1) + 1;

        while low < high {
            let middle = u32::midpoint(low, high);

            if Self::check(position, m, middle) {
                low = middle + 1;
            } else {
                high = middle;
            }
        }

        (low - 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1552](https://leetcode.cn/problems/magnetic-force-between-two-balls/description/) · [LeetCode #1552](https://leetcode.com/problems/magnetic-force-between-two-balls/description/)。
