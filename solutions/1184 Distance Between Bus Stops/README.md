# [1184. 公交站间的距离 (Distance Between Bus Stops)](https://leetcode.cn/problems/distance-between-bus-stops/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/distance-between-bus-stops/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distance-between-bus-stops/description/) | 源码：[JavaScript](./1184%20Distance%20Between%20Bus%20Stops.js) · [Go](./1184%20Distance%20Between%20Bus%20Stops.go) · [Rust](./1184%20Distance%20Between%20Bus%20Stops.rs)

## 题目描述

<p>环形公交路线上有&nbsp;<code>n</code>&nbsp;个站，按次序从&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;进行编号。我们已知每一对相邻公交站之间的距离，<code>distance[i]</code>&nbsp;表示编号为&nbsp;<code>i</code>&nbsp;的车站和编号为&nbsp;<code>(i + 1) % n</code>&nbsp;的车站之间的距离。</p>

<p>环线上的公交车都可以按顺时针和逆时针的方向行驶。</p>

<p>返回乘客从出发点&nbsp;<code>start</code>&nbsp;到目的地&nbsp;<code>destination</code>&nbsp;之间的最短距离。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/untitled-diagram-1.jpg" style="height: 240px; width: 388px;"></p>

<pre><strong>输入：</strong>distance = [1,2,3,4], start = 0, destination = 1
<strong>输出：</strong>1
<strong>解释：</strong>公交站 0 和 1 之间的距离是 1 或 9，最小值是 1。</pre>

<p>&nbsp;</p>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/untitled-diagram-1-1.jpg" style="height: 240px; width: 388px;"></p>

<pre><strong>输入：</strong>distance = [1,2,3,4], start = 0, destination = 2
<strong>输出：</strong>3
<strong>解释：</strong>公交站 0 和 2 之间的距离是 3 或 7，最小值是 3。
</pre>

<p>&nbsp;</p>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/untitled-diagram-1-2.jpg" style="height: 240px; width: 388px;"></p>

<pre><strong>输入：</strong>distance = [1,2,3,4], start = 0, destination = 3
<strong>输出：</strong>4
<strong>解释：</strong>公交站 0 和 3 之间的距离是 6 或 4，最小值是 4。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n&nbsp;&lt;= 10^4</code></li>
	<li><code>distance.length == n</code></li>
	<li><code>0 &lt;= start, destination &lt; n</code></li>
	<li><code>0 &lt;= distance[i] &lt;= 10^4</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 车站成环，两点间只有顺时针与逆时针两条弧。累加总长 $s$，再沿一侧从 $\textit{start}$ 走到 $\textit{destination}$ 得 $t$，另一侧为 $s-t$，取较小者。不必建图。

我们可以先统计出公交车的总行驶距离 $s$，然后模拟公交车的行驶过程，从出发点开始，每次向右移动一站，直到到达目的地为止，记录下这个过程中的行驶距离 $t$，最后返回 $t$ 和 $s - t$ 中的最小值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{distance}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Stops form a cycle, so only the clockwise and counterclockwise arcs matter. Sum the circle to $s$, walk one way from $\textit{start}$ to $\textit{destination}$ for $t$, and take $\min(t,s-t)$. No graph is required.

We can first calculate the total distance $s$ that the bus travels, then simulate the bus's journey. Starting from the departure point, we move one stop to the right each time until we reach the destination, recording the travel distance $t$ during this process. Finally, we return the minimum value between $t$ and $s - t$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{distance}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入环状站点距离 distance 与起终点"]) --> A["累加数组所有元素得环总长 s"]
    A --> B["从 start 顺时针模拟行驶至 destination"]
    B --> C["记录顺时针弧长 t, 逆时针弧长为 s - t"]
    C --> D{"t 小于 s - t?"}
    D -->|"是"| E(["返回 t"])
    D -->|"否"| F(["返回 s - t"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1184 Distance Between Bus Stops.js](./1184%20Distance%20Between%20Bus%20Stops.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distance-between-bus-stops/description/
 */

/**
 * @param {number[]} distance
 * @param {number} start
 * @param {number} destination
 * @return {number}
 */
var distanceBetweenBusStops = function (distance, start, destination) {
    const s = distance.reduce((a, b) => a + b, 0);
    const n = distance.length;
    let t = 0;
    while (start !== destination) {
        t += distance[start];
        start = (start + 1) % n;
    }
    return Math.min(t, s - t);
};
```

### Go

> 源码：[1184 Distance Between Bus Stops.go](./1184%20Distance%20Between%20Bus%20Stops.go)

```go
// @desc see:https://leetcode.com/problems/distance-between-bus-stops/description/

func distanceBetweenBusStops(distance []int, start int, destination int) int {
	s, t := 0, 0
	for _, x := range distance {
		s += x
	}
	for start != destination {
		t += distance[start]
		start = (start + 1) % len(distance)
	}
	return min(t, s-t)
}
```

### Rust

> 源码：[1184 Distance Between Bus Stops.rs](./1184%20Distance%20Between%20Bus%20Stops.rs)

```rust
// @desc see:https://leetcode.com/problems/distance-between-bus-stops/description/

impl Solution {
    pub fn distance_between_bus_stops(distance: Vec<i32>, start: i32, destination: i32) -> i32 {
        let s: i32 = distance.iter().sum();
        let mut t = 0;
        let n = distance.len();
        let mut start = start as usize;
        let destination = destination as usize;

        while start != destination {
            t += distance[start];
            start = (start + 1) % n;
        }

        t.min(s - t)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1184](https://leetcode.cn/problems/distance-between-bus-stops/description/) · [LeetCode #1184](https://leetcode.com/problems/distance-between-bus-stops/description/)。
