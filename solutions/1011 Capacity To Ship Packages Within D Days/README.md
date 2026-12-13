# [1011. 在 D 天内送达包裹的能力 (Capacity To Ship Packages Within D Days)](https://leetcode.cn/problems/capacity-to-ship-packages-within-d-days/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/capacity-to-ship-packages-within-d-days/description/) · [LeetCode 英文题面](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/description/) | 源码：[JavaScript](./1011%20Capacity%20To%20Ship%20Packages%20Within%20D%20Days.js) · [Go](./1011%20Capacity%20To%20Ship%20Packages%20Within%20D%20Days.go) · [Rust](./1011%20Capacity%20To%20Ship%20Packages%20Within%20D%20Days.rs)

## 题目描述

<p>传送带上的包裹必须在 <code>days</code> 天内从一个港口运送到另一个港口。</p>

<p>传送带上的第 <code>i</code>&nbsp;个包裹的重量为&nbsp;<code>weights[i]</code>。每一天，我们都会按给出重量（<code>weights</code>）的顺序往传送带上装载包裹。我们装载的重量不会超过船的最大运载重量。</p>

<p>返回能在 <code>days</code> 天内将传送带上的所有包裹送达的船的最低运载能力。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>weights = [1,2,3,4,5,6,7,8,9,10], days = 5
<strong>输出：</strong>15
<strong>解释：</strong>
船舶最低载重 15 就能够在 5 天内送达所有包裹，如下所示：
第 1 天：1, 2, 3, 4, 5
第 2 天：6, 7
第 3 天：8
第 4 天：9
第 5 天：10

请注意，货物必须按照给定的顺序装运，因此使用载重能力为 14 的船舶并将包装分成 (2, 3, 4, 5), (1, 6, 7), (8), (9), (10) 是不允许的。 
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>weights = [3,2,2,4,1,4], days = 3
<strong>输出：</strong>6
<strong>解释：</strong>
船舶最低载重 6 就能够在 3 天内送达所有包裹，如下所示：
第 1 天：3, 2
第 2 天：2, 4
第 3 天：1, 4
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>weights = [1,2,3,1,1], days = 4
<strong>输出：</strong>3
<strong>解释：</strong>
第 1 天：1
第 2 天：2
第 3 天：3
第 4 天：1, 1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= days &lt;= weights.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= weights[i] &lt;= 500</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 运载能力的下界是最重包裹，上界是全部重量之和，在该范围内逐一验证所需天数， $n\le 5\times 10^4$ 且总和可达千万级，线性枚举不可行。
>
> 能力增大时所需天数不会增加，因此「能否在 $\textit{days}$ 天内运完」对能力值单调，最小可行能力可以用二分定位。
>
> 对给定上限 $x$，按顺序把包裹装入当前船，超重则换一天。在 $[\max w_i,\sum w_i]$ 上二分第一次使 $\textit{check}$ 为真的位置。

我们注意到，如果运载能力 $x$ 能够在 $\textit{days}$ 天内运送完所有包裹，那么运载能力 $x + 1$ 也能在 $\textit{days}$ 天内运送完所有包裹。也即是说，随着运载能力的增加，运送天数只会减少，不会增加。这存在一个单调性，因此我们可以使用二分查找的方法来寻找最小的运载能力。

我们定义二分查找的左边界 $\textit{left}= \max\limits_{i=0}^{n-1} \textit{weights}[i]$，右边界 $\textit{right} = \sum\limits_{i=0}^{n-1} \textit{weights}[i]$。然后二分枚举运载能力 $x$，判断是否能在 $\textit{days}$ 天内运送完所有包裹。如果能，那么我们将右边界调整为 $x$，否则将左边界调整为 $x + 1$。

判断是否能在 $\textit{days}$ 天内运送完所有包裹的方法是，我们从左到右遍历包裹，将当前包裹加入当前运载能力的船上，如果当前船的运载能力超过了 $x$，那么我们将当前包裹放到下一天的船上，同时天数加一。如果天数超过了 $\textit{days}$，那么我们返回 $\textit{false}$，否则返回 $\textit{true}$。

时间复杂度 $O(n \log \sum\limits_{i=0}^{n-1} \textit{weights}[i])$，空间复杂度 $O(1)$。其中 $n$ 为包裹数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Capacity is at least the heaviest package and at most the total weight. Testing every value in that range is too slow: $n\le 5\times 10^4$ and the sum can be in the millions.
>
> Larger capacity never increases the number of days, so feasibility is monotonic and the least valid capacity can be found by binary search.
>
> For a candidate $x$ we pack left to right and start a new day when $x$ is exceeded. We bisect the first true value of this check on $[\max w_i,\sum w_i]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 weights 与 days"]) --> A["设置二分下界 max(weights) 与上界 sum(weights)"]
    A --> B{"left 小于 right?"}
    B -->|"否"| Z(["返回最小运载能力 left"])
    B -->|"是"| C["取中点 mid 并贪心按序装船统计天数 cnt"]
    C --> D{"cnt ≤ days?"}
    D -->|"是"| E["收缩上界 right = mid"]
    D -->|"否"| F["提高下界 left = mid + 1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1011 Capacity To Ship Packages Within D Days.js](./1011%20Capacity%20To%20Ship%20Packages%20Within%20D%20Days.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/description/
 */

/**
 * @param {number[]} weights
 * @param {number} days
 * @return {number}
 */
function shipWithinDays(weights, days) {
    let left = 0;
    let right = 0;
    for (const w of weights){
        left = Math.max(left, w);
        right += w;
    }
    const check = (mx)=>{
        let ws = 0;
        let cnt = 1;
        for (const w of weights){
            ws += w;
            if (ws > mx) {
                ws = w;
                ++cnt;
            }
        }
        return cnt <= days;
    };
    while(left < right){
        const mid = left + right >> 1;
        if (check(mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}
```

### Go

> 源码：[1011 Capacity To Ship Packages Within D Days.go](./1011%20Capacity%20To%20Ship%20Packages%20Within%20D%20Days.go)

```go
// @desc see:https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/description/

func shipWithinDays(weights []int, days int) int {
	var left, right int
	for _, w := range weights {
		if left < w {
			left = w
		}
		right += w
	}
	return left + sort.Search(right, func(mx int) bool {
		mx += left
		ws, cnt := 0, 1
		for _, w := range weights {
			ws += w
			if ws > mx {
				ws = w
				cnt++
			}
		}
		return cnt <= days
	})
}
```

### Rust

> 源码：[1011 Capacity To Ship Packages Within D Days.rs](./1011%20Capacity%20To%20Ship%20Packages%20Within%20D%20Days.rs)

```rust
// @desc see:https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/description/

impl Solution {
    fn check(weights: &[i32], mut days: u32, capacity: u32) -> bool {
        let mut sum = 0;

        days -= 1;

        for &weight in weights {
            let weight = weight.cast_unsigned();
            let candidate = sum + weight;

            if candidate <= capacity {
                sum = candidate;
            } else {
                if days == 0 {
                    return false;
                }

                days -= 1;
                sum = weight;
            }
        }

        true
    }

    pub fn ship_within_days(weights: Vec<i32>, days: i32) -> i32 {
        let weights = weights.as_slice();
        let days = days.cast_unsigned();
        let mut max = 0;
        let mut total = 0;

        for &weight in weights {
            let weight = weight.cast_unsigned();

            max = max.max(weight);
            total += weight;
        }

        let mut left = max;
        let mut right = total;

        while left < right {
            let middle = u32::midpoint(left, right);

            if Self::check(weights, days, middle) {
                right = middle;
            } else {
                left = middle + 1;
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
- 题目来源：[力扣中文 #1011](https://leetcode.cn/problems/capacity-to-ship-packages-within-d-days/description/) · [LeetCode #1011](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/description/)。
