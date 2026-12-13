# [2594. 修车的最少时间 (Minimum Time to Repair Cars)](https://leetcode.cn/problems/minimum-time-to-repair-cars/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-repair-cars/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-repair-cars/description/) | 源码：[JavaScript](./2594%20Minimum%20Time%20to%20Repair%20Cars.js) · [Go](./2594%20Minimum%20Time%20to%20Repair%20Cars.go) · [Rust](./2594%20Minimum%20Time%20to%20Repair%20Cars.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>ranks</code>&nbsp;，表示一些机械工的 <strong>能力值</strong>&nbsp;。<code>ranks<sub>i</sub></code> 是第 <code>i</code> 位机械工的能力值。能力值为&nbsp;<code>r</code>&nbsp;的机械工可以在&nbsp;<code>r * n<sup>2</sup></code>&nbsp;分钟内修好&nbsp;<code>n</code>&nbsp;辆车。</p>

<p>同时给你一个整数&nbsp;<code>cars</code>&nbsp;，表示总共需要修理的汽车数目。</p>

<p>请你返回修理所有汽车&nbsp;<strong>最少</strong>&nbsp;需要多少时间。</p>

<p><strong>注意：</strong>所有机械工可以同时修理汽车。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>ranks = [4,2,3,1], cars = 10
<b>输出：</b>16
<b>解释：</b>
- 第一位机械工修 2 辆车，需要 4 * 2 * 2 = 16 分钟。
- 第二位机械工修 2 辆车，需要 2 * 2 * 2 = 8 分钟。
- 第三位机械工修 2 辆车，需要 3 * 2 * 2 = 12 分钟。
- 第四位机械工修 4 辆车，需要 1 * 4 * 4 = 16 分钟。
16 分钟是修理完所有车需要的最少时间。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>ranks = [5,1,8], cars = 6
<b>输出：</b>16
<b>解释：</b>
- 第一位机械工修 1 辆车，需要 5 * 1 * 1 = 5 分钟。
- 第二位机械工修 4 辆车，需要 1 * 4 * 4 = 16 分钟。
- 第三位机械工修 1 辆车，需要 8 * 1 * 1 = 8 分钟。
16 分钟时修理完所有车需要的最少时间。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= ranks.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= ranks[i] &lt;= 100</code></li>
	<li><code>1 &lt;= cars &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 第 $i$ 名工人修 $x$ 辆车耗时 $r_i x^2$，工人并行，求修完 $\textit{cars}$ 辆的最短时间。分配方案很多，时间范围达 $r\cdot \textit{cars}^2$。
>
> 时间越长能修的车越多，故对 $t$ 二分。时刻 $t$ 时工人 $r$ 能修 $\lfloor\sqrt{t/r}\rfloor$ 辆，总和达到 $\textit{cars}$ 则可行。 $\textit{bisect\_left}$ 给出最小 $t$。

我们注意到，修车时间越长，修理的汽车数目也越多。因此，我们可以将修车时间作为二分查找的目标，二分查找修车时间的最小值。

我们定义二分查找的左右边界分别为 $\textit{left}=0$, $\textit{right}=\textit{ranks}[0] \times \textit{cars} \times \textit{cars}$。接下来二分枚举修车时间 $\textit{mid}$，每个机械工可以修理的汽车数目为 $\lfloor \sqrt{\frac{\textit{mid}}{r}} \rfloor$，其中 $\lfloor x \rfloor$ 表示向下取整。如果修理的汽车数目大于等于 $\textit{cars}$，则说明修车时间 $\textit{mid}$ 可行，我们将右边界缩小至 $\textit{mid}$，否则将左边界增大至 $\textit{mid}+1$。

最终，我们返回左边界即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 为机械工的数量，而 $M$ 为二分查找的上界。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Mechanic $i$ repairs $x$ cars in $r_i x^2$ minutes; they work in parallel. Assignments are many and the time horizon is $r\cdot \textit{cars}^2$.
>
> More time only repairs more cars, so binary-search $t$. At time $t$ mechanic $r$ finishes $\lfloor\sqrt{t/r}\rfloor$ cars; feasibility is their sum versus $\textit{cars}$. $\textit{bisect\_left}$ returns the minimal $t$.

We notice that the longer the repair time, the more cars are repaired. Therefore, we can use the repair time as the target of binary search, and binary search for the minimum repair time.

We define the left and right boundaries of the binary search as $\textit{left}=0$, $\textit{right}=\textit{ranks}[0] \times \textit{cars} \times \textit{cars}$. Next, we binary search for the repair time $\textit{mid}$, and the number of cars each mechanic can repair is $\lfloor \sqrt{\frac{\textit{mid}}{r}} \rfloor$, where $\lfloor x \rfloor$ represents rounding down. If the number of cars repaired is greater than or equal to $\textit{cars}$, it means that the repair time $\textit{mid}$ is feasible, we reduce the right boundary to $\textit{mid}$, otherwise we increase the left boundary to $\textit{mid}+1$.

Finally, we return the left boundary.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ is the number of mechanics, and $M$ is the upper bound of the binary search.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 ranks 与 cars"]) --> A["初始化时间二分界 left=0, right=ranks[0]×cars²"]
    A --> B{"left 小于 right?"}
    B -->|"否"| Z(["返回最短时间 left"])
    B -->|"是"| C["取中点 mid 并累加各工人 floor(sqrt(mid/r))"]
    C --> D{"总修车数 cnt ≥ cars?"}
    D -->|"是"| E["收缩右界 right = mid"]
    D -->|"否"| F["收缩左界 left = mid + 1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2594 Minimum Time to Repair Cars.js](./2594%20Minimum%20Time%20to%20Repair%20Cars.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-repair-cars/description/
 */

/**
 * @param {number[]} ranks
 * @param {number} cars
 * @return {number}
 */
function repairCars(ranks, cars) {
    let left = 0;
    let right = ranks[0] * cars * cars;
    while(left < right){
        const mid = left + Math.floor((right - left) / 2);
        let cnt = 0;
        for (const r of ranks){
            cnt += Math.floor(Math.sqrt(mid / r));
        }
        if (cnt >= cars) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}
```

### Go

> 源码：[2594 Minimum Time to Repair Cars.go](./2594%20Minimum%20Time%20to%20Repair%20Cars.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-repair-cars/description/

func repairCars(ranks []int, cars int) int64 {
	return int64(sort.Search(ranks[0]*cars*cars, func(t int) bool {
		cnt := 0
		for _, r := range ranks {
			cnt += int(math.Sqrt(float64(t / r)))
		}
		return cnt >= cars
	}))
}
```

### Rust

> 源码：[2594 Minimum Time to Repair Cars.rs](./2594%20Minimum%20Time%20to%20Repair%20Cars.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-repair-cars/description/

use std::mem;
use std::num::{NonZeroU32, NonZeroU64};

impl Solution {
    fn min_max(values: &[NonZeroU32]) -> Option<(NonZeroU32, NonZeroU32)> {
        values.split_first().map(|(&first, rest)| {
            let mut min = first;
            let mut max = first;
            let (chunks, remainder) = rest.as_chunks::<2>();

            for &[mut x, mut y] in chunks {
                if y < x {
                    mem::swap(&mut x, &mut y);
                }

                if x < min {
                    min = x;
                }

                if y > max {
                    max = y;
                }
            }

            if let &[last] = remainder {
                if last < min {
                    min = last;
                } else if last > max {
                    max = last;
                }
            }

            (min, max)
        })
    }

    pub fn repair_cars(ranks: Vec<i32>, cars: i32) -> i64 {
        let n = NonZeroU32::new(ranks.len() as _).unwrap();

        let ranks = ranks
            .into_iter()
            .filter_map(|rank| NonZeroU32::new(rank.cast_unsigned()))
            .collect::<Vec<_>>();

        let cars = cars.cast_unsigned();
        let (min_rank, max_rank) = Self::min_max(&ranks).unwrap();
        let factor = u64::from((cars / n) + u32::from(cars % n != 0)).pow(2);
        let mut left = factor * u64::from(min_rank.get());
        let mut right = factor * u64::from(max_rank.get());

        while left < right {
            let middle = u64::midpoint(left, right);
            let mut count = 0;

            for &rank in &ranks {
                count += (middle / NonZeroU64::from(rank)).isqrt() as u32;
            }

            if count < cars {
                left = middle + 1;
            } else {
                right = middle;
            }
        }

        left as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2594](https://leetcode.cn/problems/minimum-time-to-repair-cars/description/) · [LeetCode #2594](https://leetcode.com/problems/minimum-time-to-repair-cars/description/)。
