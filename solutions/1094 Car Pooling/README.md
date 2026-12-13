# [1094. 拼车 (Car Pooling)](https://leetcode.cn/problems/car-pooling/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`、`排序`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/car-pooling/description/) · [LeetCode 英文题面](https://leetcode.com/problems/car-pooling/description/) | 源码：[JavaScript](./1094%20Car%20Pooling.js) · [Go](./1094%20Car%20Pooling.go) · [Rust](./1094%20Car%20Pooling.rs)

## 题目描述

<p>车上最初有&nbsp;<code>capacity</code>&nbsp;个空座位。车&nbsp;<strong>只能&nbsp;</strong>向一个方向行驶（也就是说，<strong>不允许掉头或改变方向</strong>）</p>

<p>给定整数&nbsp;<code>capacity</code>&nbsp;和一个数组 <code>trips</code> , &nbsp;<code>trips[i] = [numPassengers<sub>i</sub>, from<sub>i</sub>, to<sub>i</sub>]</code>&nbsp;表示第 <code>i</code> 次旅行有&nbsp;<code>numPassengers<sub>i</sub></code>&nbsp;乘客，接他们和放他们的位置分别是&nbsp;<code>from<sub>i</sub></code>&nbsp;和&nbsp;<code>to<sub>i</sub></code>&nbsp;。这些位置是从汽车的初始位置向东的公里数。</p>

<p>乘客在接上新乘客之前会被放下。在路线的每个点，车内乘客总数不得超过 <code>capacity</code>。</p>

<p>当且仅当你可以在所有给定的行程中接送所有乘客时，返回&nbsp;<code>true</code>，否则请返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>trips = [[2,1,5],[3,3,7]], capacity = 4
<strong>输出：</strong>false
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>trips = [[2,1,5],[3,3,7]], capacity = 5
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= trips.length &lt;= 1000</code></li>
	<li><code>trips[i].length == 3</code></li>
	<li><code>1 &lt;= numPassengers<sub>i</sub>&nbsp;&lt;= 100</code></li>
	<li><code>0 &lt;= from<sub>i</sub>&nbsp;&lt; to<sub>i</sub>&nbsp;&lt;= 1000</code></li>
	<li><code>1 &lt;= capacity &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 每个行程在 $[\textit{from},to)$ 上增加乘客，判断全程是否都不超过容量。站点坐标 $\le 1000$，适合差分数组而不是按时间排序扫描。
>
> 在起点加人数、终点减人数，再对差分数组求前缀和，检查每个位置是否 $\le \textit{capacity}$。
>
> 数组开到最大终点即可，空位点前缀不变。

我们可以利用差分数组的思想，将每个行程的乘客数加到起点，减去终点，最后我们只需要判断差分数组的前缀和是否都不大于车的最大载客量即可。

时间复杂度 $O(n)$，空间复杂度 $O(M)$。其中 $n$ 是行程数，而 $M$ 是行程中最大的终点，本题中 $M \le 1000$。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> Each trip adds passengers on $[\textit{from},to)$. We need the load never to exceed capacity. Locations are at most $1000$, so a difference array is enough.
>
> Add at the start, subtract at the end, then prefix-sum and test every position against $\textit{capacity}$.
>
> The array runs to the latest drop-off; empty stops keep the previous load.

We can use the idea of a difference array, adding the number of passengers to the starting point of each trip and subtracting from the end point. Finally, we just need to check whether the prefix sum of the difference array does not exceed the maximum passenger capacity of the car.

The time complexity is $O(n)$, and the space complexity is $O(M)$, where $n$ is the number of trips, and $M$ is the maximum end point in the trips. In this problem, $M \le 1000$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 trips 与 capacity"]) --> A["按最大下车站点初始化差分数组 d"]
    A --> B["遍历行程 [x, from, to]，执行 d[from] += x 与 d[to] -= x"]
    B --> C["初始化当前载客量 s = 0，遍历差分数组 d"]
    C --> D["累加 s += d[k]"]
    D --> E{"s 大于 capacity?"}
    E -->|"是"| F(["超载，返回 false"])
    E -->|"否"| C
    C -->|"全程未超载"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1094 Car Pooling.js](./1094%20Car%20Pooling.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/car-pooling/description/
 */

/**
 * @param {number[][]} trips
 * @param {number} capacity
 * @return {boolean}
 */
var carPooling = function (trips, capacity) {
    const mx = Math.max(...trips.map(([, , t]) => t));
    const d = Array(mx + 1).fill(0);
    for (const [x, f, t] of trips) {
        d[f] += x;
        d[t] -= x;
    }
    let s = 0;
    for (const x of d) {
        s += x;
        if (s > capacity) {
            return false;
        }
    }
    return true;
};
```

### Go

> 源码：[1094 Car Pooling.go](./1094%20Car%20Pooling.go)

```go
// @desc see:https://leetcode.com/problems/car-pooling/description/

func carPooling(trips [][]int, capacity int) bool {
	d := [1001]int{}
	for _, trip := range trips {
		x, f, t := trip[0], trip[1], trip[2]
		d[f] += x
		d[t] -= x
	}
	s := 0
	for _, x := range d {
		s += x
		if s > capacity {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[1094 Car Pooling.rs](./1094%20Car%20Pooling.rs)

```rust
// @desc see:https://leetcode.com/problems/car-pooling/description/

impl Solution {
    pub fn car_pooling(trips: Vec<Vec<i32>>, capacity: i32) -> bool {
        let mx = trips.iter().map(|e| e[2]).max().unwrap_or(0) as usize;
        let mut d = vec![0; mx + 1];
        for trip in &trips {
            let (x, f, t) = (trip[0], trip[1] as usize, trip[2] as usize);
            d[f] += x;
            d[t] -= x;
        }
        d.iter()
            .scan(0, |acc, &x| {
                *acc += x;
                Some(*acc)
            })
            .all(|s| s <= capacity)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1094](https://leetcode.cn/problems/car-pooling/description/) · [LeetCode #1094](https://leetcode.com/problems/car-pooling/description/)。
