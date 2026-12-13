# [983. 最低票价 (Minimum Cost For Tickets)](https://leetcode.cn/problems/minimum-cost-for-tickets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-for-tickets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-for-tickets/description/) | 源码：[JavaScript](./983%20Minimum%20Cost%20For%20Tickets.js) · [Go](./983%20Minimum%20Cost%20For%20Tickets.go) · [Rust](./983%20Minimum%20Cost%20For%20Tickets.rs)

## 题目描述

<p>在一个火车旅行很受欢迎的国度，你提前一年计划了一些火车旅行。在接下来的一年里，你要旅行的日子将以一个名为&nbsp;<code>days</code>&nbsp;的数组给出。每一项是一个从&nbsp;<code>1</code>&nbsp;到&nbsp;<code>365</code>&nbsp;的整数。</p>

<p>火车票有 <strong>三种不同的销售方式</strong> ：</p>

<ul>
	<li>一张 <strong>为期一天</strong> 的通行证售价为&nbsp;<code>costs[0]</code> 美元；</li>
	<li>一张 <strong>为期七天</strong> 的通行证售价为&nbsp;<code>costs[1]</code> 美元；</li>
	<li>一张 <strong>为期三十天</strong> 的通行证售价为&nbsp;<code>costs[2]</code> 美元。</li>
</ul>

<p>通行证允许数天无限制的旅行。 例如，如果我们在第 <code>2</code> 天获得一张 <strong>为期 7 天</strong> 的通行证，那么我们可以连着旅行 7 天：第 <code>2</code> 天、第 <code>3</code> 天、第 <code>4</code> 天、第 <code>5</code> 天、第 <code>6</code> 天、第 <code>7</code> 天和第 <code>8</code> 天。</p>

<p>返回 <em>你想要完成在给定的列表&nbsp;<code>days</code>&nbsp;中列出的每一天的旅行所需要的最低消费&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>days = [1,4,6,7,8,20], costs = [2,7,15]
<strong>输出：</strong>11
<strong>解释： </strong>
例如，这里有一种购买通行证的方法，可以让你完成你的旅行计划：
在第 1 天，你花了 costs[0] = $2 买了一张为期 1 天的通行证，它将在第 1 天生效。
在第 3 天，你花了 costs[1] = $7 买了一张为期 7 天的通行证，它将在第 3, 4, ..., 9 天生效。
在第 20 天，你花了 costs[0] = $2 买了一张为期 1 天的通行证，它将在第 20 天生效。
你总共花了 $11，并完成了你计划的每一天旅行。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>days = [1,2,3,4,5,6,7,8,9,10,30,31], costs = [2,7,15]
<strong>输出：</strong>17
<strong>解释：
</strong>例如，这里有一种购买通行证的方法，可以让你完成你的旅行计划： 
在第 1 天，你花了 costs[2] = $15 买了一张为期 30 天的通行证，它将在第 1, 2, ..., 30 天生效。
在第 31 天，你花了 costs[0] = $2 买了一张为期 1 天的通行证，它将在第 31 天生效。 
你总共花了 $17，并完成了你计划的每一天旅行。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= days.length &lt;= 365</code></li>
	<li><code>1 &lt;= days[i] &lt;= 365</code></li>
	<li><code>days</code>&nbsp;按顺序严格递增</li>
	<li><code>costs.length == 3</code></li>
	<li><code>1 &lt;= costs[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索 + 二分查找

> **思考**
>
> 出行日必须被 $1/7/30$ 日票覆盖，求最少花费。在第 $i$ 次出行买哪种票，下一次未覆盖的出行可用二分定位。 $\textit{dfs}(i)$ 对三种票取最小，出行次数 $\le 365$，记忆化即可。

我们定义一个函数 $\textit{dfs}(i)$，表示从第 $i$ 次出行开始到最后一次出行结束所需的最小花费。那么答案为 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的执行过程如下：

- 如果 $i \geq n$，表示所有出行已经结束，返回 $0$；
- 否则，我们需要考虑三种购买方式，分别是购买 $1$ 天通行证、购买 $7$ 天通行证和购买 $30$ 天通行证。我们分别计算这三种购买方式的花费，并且利用二分查找，找到下一次出行的下标 $j$，然后递归调用 $\textit{dfs}(j)$，最后返回这三种购买方式的最小花费。

为了避免重复计算，我们使用记忆化搜索，将已经计算过的结果保存起来。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 表示出行的次数。

## Solution Explanation (English)

### Solution 1: Memoization Search + Binary Search

> **Thinking**
>
> Each travel day must be covered by a $1$-, $7$-, or $30$-day pass at minimum cost. After buying a pass on trip $i$, the next uncovered trip is found by binary search. $\textit{dfs}(i)$ takes the best of the three options. There are at most $365$ trips, so memoization is enough.

We define a function $\textit{dfs}(i)$, which represents the minimum cost required from the $i$-th trip to the last trip. Thus, the answer is $\textit{dfs}(0)$.

The execution process of the function $\textit{dfs}(i)$ is as follows:

- If $i \geq n$, it means all trips have ended, return $0$;
- Otherwise, we need to consider three types of purchases: buying a 1-day pass, buying a 7-day pass, and buying a 30-day pass. We calculate the cost for these three purchasing methods separately and use binary search to find the index $j$ of the next trip, then recursively call $\textit{dfs}(j)$, and finally return the minimum cost among these three purchasing methods.

To avoid repeated calculations, we use memoization search to save the results that have already been calculated.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ represents the number of trips.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 days 与 costs"]) --> A["定义记忆化函数 dfs(i)"]
    A --> B{"i ≥ days.length?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D{"已缓存 f[i]?"}
    D -->|"是"| E(["返回 f[i]"])
    D -->|"否"| F["枚举 1/7/30 日票并二分找首个未覆盖下标 j"]
    F --> G["记录 min(costs[k] + dfs(j)) 到 f[i]"]
    G --> E
```

## 代码实现 / Implementation

### JavaScript

> 源码：[983 Minimum Cost For Tickets.js](./983%20Minimum%20Cost%20For%20Tickets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-for-tickets/description/
 */

/**
 * @param {number[]} days
 * @param {number[]} costs
 * @return {number}
 */
function mincostTickets(days, costs) {
    const n = days.length;
    const f = Array(n).fill(0);
    const valid = [
        1,
        7,
        30
    ];
    const search = (x)=>{
        let [l, r] = [
            0,
            n
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (days[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const dfs = (i)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i]) {
            return f[i];
        }
        f[i] = Infinity;
        for(let k = 0; k < 3; ++k){
            const j = search(days[i] + valid[k]);
            f[i] = Math.min(f[i], dfs(j) + costs[k]);
        }
        return f[i];
    };
    return dfs(0);
}
```

### Go

> 源码：[983 Minimum Cost For Tickets.go](./983%20Minimum%20Cost%20For%20Tickets.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-for-tickets/description/

func mincostTickets(days []int, costs []int) int {
	valid := [3]int{1, 7, 30}
	n := len(days)
	f := make([]int, n)
	var dfs func(int) int
	dfs = func(i int) int {
		if i >= n {
			return 0
		}
		if f[i] > 0 {
			return f[i]
		}
		f[i] = 1 << 30
		for k := 0; k < 3; k++ {
			j := sort.SearchInts(days, days[i]+valid[k])
			f[i] = min(f[i], dfs(j)+costs[k])
		}
		return f[i]
	}
	return dfs(0)
}
```

### Rust

> 源码：[983 Minimum Cost For Tickets.rs](./983%20Minimum%20Cost%20For%20Tickets.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-for-tickets/description/

impl Solution {
    fn update_min_cost(cache: &[(u32, u32)], min_day: u32, start_index: &mut usize, prev_cost: &mut u32) {
        while let Some(&(day, cost)) = cache.get(*start_index) {
            if day >= min_day {
                *start_index += 1;
                *prev_cost = cost;
            } else {
                break;
            }
        }
    }

    pub fn mincost_tickets(days: Vec<i32>, costs: Vec<i32>) -> i32 {
        let [price_1, price_7, price_30] = costs.try_into().unwrap();

        let (price_1, price_7, price_30) = (
            price_1.cast_unsigned(),
            price_7.cast_unsigned(),
            price_30.cast_unsigned(),
        );

        let mut cache = Vec::new();
        let mut start_30 = 0;
        let mut cost_30 = 0;
        let mut start_7 = 0;
        let mut cost_7 = 0;
        let mut start_1 = 0;
        let mut cost_1 = 0;

        for day in days.into_iter().rev() {
            let day = day.cast_unsigned();

            Self::update_min_cost(&cache, day + 30, &mut start_30, &mut cost_30);
            Self::update_min_cost(&cache, day + 7, &mut start_7, &mut cost_7);
            Self::update_min_cost(&cache, day + 1, &mut start_1, &mut cost_1);

            cache.push((day, (cost_30 + price_30).min(cost_7 + price_7).min(cost_1 + price_1)));
        }

        cache.pop().map_or_default(|(_, result)| result as _)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #983](https://leetcode.cn/problems/minimum-cost-for-tickets/description/) · [LeetCode #983](https://leetcode.com/problems/minimum-cost-for-tickets/description/)。
