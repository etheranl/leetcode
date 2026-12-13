# [871. 最低加油次数 (Minimum Number of Refueling Stops)](https://leetcode.cn/problems/minimum-number-of-refueling-stops/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-refueling-stops/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-refueling-stops/description/) | 源码：[JavaScript](./871%20Minimum%20Number%20of%20Refueling%20Stops.js) · [Go](./871%20Minimum%20Number%20of%20Refueling%20Stops.go) · [Rust](./871%20Minimum%20Number%20of%20Refueling%20Stops.rs)

## 题目描述

<p>汽车从起点出发驶向目的地，该目的地位于出发位置东面 <code>target</code>&nbsp;英里处。</p>

<p>沿途有加油站，用数组&nbsp;<code>stations</code> 表示。其中 <code>stations[i] = [position<sub>i</sub>, fuel<sub>i</sub>]</code> 表示第 <code>i</code> 个加油站位于出发位置东面&nbsp;<code>position<sub>i</sub></code> 英里处，并且有&nbsp;<code>fuel<sub>i</sub></code>&nbsp;升汽油。</p>

<p>假设汽车油箱的容量是无限的，其中最初有&nbsp;<code>startFuel</code>&nbsp;升燃料。它每行驶 1 英里就会用掉 1 升汽油。当汽车到达加油站时，它可能停下来加油，将所有汽油从加油站转移到汽车中。</p>

<p>为了到达目的地，汽车所必要的最低加油次数是多少？如果无法到达目的地，则返回 <code>-1</code> 。</p>

<p>注意：如果汽车到达加油站时剩余燃料为 <code>0</code>，它仍然可以在那里加油。如果汽车到达目的地时剩余燃料为 <code>0</code>，仍然认为它已经到达目的地。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>target = 1, startFuel = 1, stations = []
<strong>输出：</strong>0
<strong>解释：</strong>可以在不加油的情况下到达目的地。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>target = 100, startFuel = 1, stations = [[10,100]]
<strong>输出：</strong>-1
<strong>解释：</strong>无法抵达目的地，甚至无法到达第一个加油站。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>target = 100, startFuel = 10, stations = [[10,60],[20,30],[30,30],[60,40]]
<strong>输出：</strong>2
<strong>解释：</strong>
出发时有 10 升燃料。
开车来到距起点 10 英里处的加油站，消耗 10 升燃料。将汽油从 0 升加到 60 升。
然后，从 10 英里处的加油站开到 60 英里处的加油站（消耗 50 升燃料），
并将汽油从 10 升加到 50 升。然后开车抵达目的地。
沿途在两个加油站停靠，所以返回 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= target, startFuel &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= stations.length &lt;= 500</code></li>
	<li><code>1 &lt;= position<sub>i</sub> &lt; position<sub>i+1</sub> &lt; target</code></li>
	<li><code>1 &lt;= fuel<sub>i</sub> &lt; 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（大根堆）

> **思考**
>
> 在加油站选择加油使到达终点的次数最少。 $\textit{target}$ 很大而站数 $\le 500$，枚举加油子集可行但偏慢。关键是：走到下一站时若油不够，应补加「已经路过且油量最大」的站。
>
> 按位置扫描，把经过的油量放入大根堆；油箱为负就从堆中取出最大油量。堆空仍为负则不可达。终点当作最后一个站。

我们可以利用优先队列（大根堆） $pq$ 记录所有已经到达过的加油站的加油量，每次当油量不足时，贪心地取出最大加油量，即 $pq$ 的堆顶元素，并累计加油次数 $\textit{ans}$。如果 $pq$ 为空并且当前油量仍然不足，说明无法到达目的地，返回 $-1$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 表示加油站的数量。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue (Max-Heap)

> **Thinking**
>
> Choose refuels to reach the target with as few stops as possible. The target is huge and there are $\le 500$ stations. When the tank cannot reach the next station, we should have refueled at the richest station already passed.
>
> Scan by position, pushing passed fuel into a max-heap; while the tank is negative, pop the largest fuel. An empty heap means unreachable. The target is treated as a final station.

We can use a priority queue (max-heap) $pq$ to record the fuel amounts of all the gas stations we have passed. Each time the fuel is insufficient, we greedily take out the maximum fuel amount, which is the top element of $pq$, and accumulate the number of refuels $\textit{ans}$. If $pq$ is empty and the current fuel is still insufficient, it means we cannot reach the destination, and we return $-1$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ represents the number of gas stations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 target, startFuel, stations"]) --> A["将终点 [target, 0] 并入站点，建空大根堆 pq"]
    A --> B["遍历站点 (pos, fuel)，扣除路程耗油量"]
    B --> C{"油箱剩余油量 小于 0 且 pq 非空?"}
    C -->|"是"| D["从 pq 弹出最大油量补加并令次数 ans++"]
    D --> C
    C -->|"否"| E{"油量仍 小于 0?"}
    E -->|"是"| F(["无法到达，返回 -1"])
    E -->|"否"| G["将本站 fuel 入堆，继续下一站"]
    G --> Z(["到达终点，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[871 Minimum Number of Refueling Stops.js](./871%20Minimum%20Number%20of%20Refueling%20Stops.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-refueling-stops/description/
 */

/**
 * @param {number} target
 * @param {number} startFuel
 * @param {number[][]} stations
 * @return {number}
 */
var minRefuelStops = function(target, startFuel, stations) {
  const dp = [startFuel];
  const stationCount = stations.length;

  for (let i = 0; i < stationCount; i++) {
    dp.push(0);
    for (let stops = i; stops >= 0; stops--) {
      if (dp[stops] >= stations[i][0]) {
        dp[stops + 1] = Math.max(dp[stops + 1], dp[stops] + stations[i][1]);
      }
    }
  }

  for (let stops = 0; stops <= stationCount; stops++) {
    if (dp[stops] >= target) return stops;
  }

  return -1;
};
```

### Go

> 源码：[871 Minimum Number of Refueling Stops.go](./871%20Minimum%20Number%20of%20Refueling%20Stops.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-refueling-stops/description/

func minRefuelStops(target int, startFuel int, stations [][]int) int {
	pq := &hp{}
	ans, pre := 0, 0
	stations = append(stations, []int{target, 0})
	for _, station := range stations {
		pos, fuel := station[0], station[1]
		dist := pos - pre
		startFuel -= dist
		for startFuel < 0 && pq.Len() > 0 {
			startFuel += heap.Pop(pq).(int)
			ans++
		}
		if startFuel < 0 {
			return -1
		}
		heap.Push(pq, fuel)
		pre = pos
	}
	return ans
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] > h.IntSlice[j] }
func (h *hp) Push(v any)        { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
```

### Rust

> 源码：[871 Minimum Number of Refueling Stops.rs](./871%20Minimum%20Number%20of%20Refueling%20Stops.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-refueling-stops/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn min_refuel_stops(target: i32, mut start_fuel: i32, mut stations: Vec<Vec<i32>>) -> i32 {
        let mut pq = BinaryHeap::new();
        let mut ans = 0;
        let mut pre = 0;

        stations.push(vec![target, 0]);

        for station in stations {
            let pos = station[0];
            let fuel = station[1];
            let dist = pos - pre;
            start_fuel -= dist;

            while start_fuel < 0 && !pq.is_empty() {
                start_fuel += pq.pop().unwrap();
                ans += 1;
            }

            if start_fuel < 0 {
                return -1;
            }

            pq.push(fuel);
            pre = pos;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #871](https://leetcode.cn/problems/minimum-number-of-refueling-stops/description/) · [LeetCode #871](https://leetcode.com/problems/minimum-number-of-refueling-stops/description/)。
