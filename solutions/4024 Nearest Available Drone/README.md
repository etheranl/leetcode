# [4024. 最近的可用无人机 (Nearest Available Drone)](https://leetcode.cn/problems/nearest-available-drone/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/nearest-available-drone/description/) · [LeetCode 英文题面](https://leetcode.com/problems/nearest-available-drone/description/) | 源码：[JavaScript](./4024%20Nearest%20Available%20Drone.js) · [Go](./4024%20Nearest%20Available%20Drone.go) · [Rust](./4024%20Nearest%20Available%20Drone.rs)

## 题目描述

<p>给你一个二维整数数组 <code>drones</code>，其中 <code>drones[i] = [x<sub>i</sub>, y<sub>i</sub>, range<sub>i</sub>]</code> 表示第 <code>i<sup>th</sup></code> 架无人机的横坐标、纵坐标和飞行范围。</p>

<p>另给你一个整数数组 <code>target = [tx, ty]</code>，表示目标的坐标。</p>

<p>如果无人机 <code>drones[i]</code> 的坐标与目标坐标之间的<strong>曼哈顿距离</strong><strong>小于或等于</strong>其 <code>range<sub>i</sub></code>，则该无人机能够到达目标。</p>

<p>返回能够到达目标且与目标之间<strong>曼哈顿距离最小</strong>的无人机的<strong>下标</strong>。如果存在多个符合条件的无人机，则返回其中<strong>最小的下标</strong>。如果没有无人机能够到达目标，则返回 -1。</p>

<p>两个坐标 <code>(x<sub>i</sub>, y<sub>i</sub>)</code> 和 <code>(x<sub>j</sub>, y<sub>j</sub>)</code> 之间的<strong>曼哈顿距离</strong>为 <code>|x<sub>i</sub> - x<sub>j</sub>| + |y<sub>i</sub> - y<sub>j</sub>|</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">drones = [[0,0,8],[2,2,9]], target = [3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>drones[0]</code> 与 <code>target</code> 之间的距离为 <code>|0 - 3| + |0 - 4| = 7</code>，没有超出其飞行范围 8。</li>
	<li><code>drones[1]</code> 与 <code>target</code> 之间的距离为 <code>|2 - 3| + |2 - 4| = 3</code>，没有超出其飞行范围 9。</li>
	<li>由于 <code>drones[1]</code> 是距离目标最近的无人机，因此答案为 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">drones = [[2,1,5],[4,4,5],[6,6,8]], target = [5,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>drones[0]</code> 与 <code>target</code> 之间的距离为 <code>|2 - 5| + |1 - 5| = 7</code>，大于其飞行范围 5。</li>
	<li><code>drones[1]</code> 与 <code>target</code> 之间的距离为 <code>|4 - 5| + |4 - 5| = 2</code>，没有超出其飞行范围 5。</li>
	<li><code>drones[2]</code> 与 <code>target</code> 之间的距离为 <code>|6 - 5| + |6 - 5| = 2</code>，没有超出其飞行范围 8。</li>
	<li><code>drones[1]</code> 和 <code>drones[2]</code> 都是距离目标最近的无人机。由于需要返回最小下标，因此答案为 1。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">drones = [[4,4,5]], target = [8,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>drones[0]</code> 与 <code>target</code> 之间的距离为 <code>|4 - 8| + |4 - 6| = 6</code>，大于其飞行范围 5。</li>
	<li>没有无人机能够到达目标，因此答案为 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= drones.length &lt;= 100</code></li>
	<li><code>drones[i] = [x<sub>i</sub>, y<sub>i</sub>, range<sub>i</sub>]</code></li>
	<li><code>target = [tx, ty]</code></li>
	<li><code>-25 &lt;= x<sub>i</sub>, y<sub>i</sub>, tx, ty &lt;= 25</code></li>
	<li><code>1 &lt;= range<sub>i</sub> &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 一架无人机可达，当且仅当它到目标的曼哈顿距离不超过自身 $\textit{range}$。没有更复杂的几何约束。
>
> 线性扫描每架无人机，维护当前最小距离及其下标；仅在距离严格更小时更新，即可在距离并列时保留更小的下标。
>
> 若没有任何一架可达，答案保持为 $-1$。

我们遍历每一架无人机，计算其与目标的曼哈顿距离 $d = |x_i - t_x| + |y_i - t_y|$。若 $d \le \textit{range}_i$，则该无人机可达。在所有可达无人机中，选择距离最小的一架；若距离相同，由于我们从左到右遍历且仅在距离严格更小时更新答案，因此会自动保留更小的下标。若没有可达无人机，返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是无人机的数量。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> A drone can reach the target if and only if its Manhattan distance is at most its own $\textit{range}$. There is no further geometric constraint.
>
> A linear scan keeps the current minimum distance and its index, updating only on a strictly smaller distance so that ties retain the smaller index.
>
> If no drone is reachable, the answer stays $-1$.

We iterate through each drone and compute the Manhattan distance $d = |x_i - t_x| + |y_i - t_y|$ to the target. If $d \le \textit{range}_i$, the drone can reach the target. Among all reachable drones, we choose the one with the minimum distance. If there is a tie, we keep the smaller index because we scan from left to right and only update when the distance is strictly smaller. If no drone can reach the target, return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of drones.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无人机列表 drones 与目标 target"]) --> A["初始化最小距离 mn=INF 与答案 ans=-1"]
    A --> B["顺序遍历每架无人机 [x, y, r]"]
    B --> C["计算到目标的曼哈顿距离 d = |x-tx| + |y-ty|"]
    C --> D{"d ≤ r 且 d 严格小于 mn?"}
    D -->|"是"| E["更新 mn = d 与下标 ans = i"]
    D -->|"否"| F{"是否遍历完所有无人机?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最近可用无人机下标 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4024 Nearest Available Drone.js](./4024%20Nearest%20Available%20Drone.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/nearest-available-drone/description/
 */

/**
 * @param {number[][]} drones
 * @param {number[]} target
 * @return {number}
 */
function nearestDrone(drones, target) {
    let ans = -1;
    let mn = Infinity;
    const [tx, ty] = target;
    for(let i = 0; i < drones.length; i++){
        const [x, y, r] = drones[i];
        const d = Math.abs(x - tx) + Math.abs(y - ty);
        if (d <= r && mn > d) {
            ans = i;
            mn = d;
        }
    }
    return ans;
}
```

### Go

> 源码：[4024 Nearest Available Drone.go](./4024%20Nearest%20Available%20Drone.go)

```go
// @desc see:https://leetcode.com/problems/nearest-available-drone/description/

func nearestDrone(drones [][]int, target []int) int {
	ans := -1
	mn := math.MaxInt32
	tx, ty := target[0], target[1]

	for i, drone := range drones {
		x, y, r := drone[0], drone[1], drone[2]

		d := abs(x-tx) + abs(y-ty)

		if d <= r && mn > d {
			ans = i
			mn = d
		}
	}

	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[4024 Nearest Available Drone.rs](./4024%20Nearest%20Available%20Drone.rs)

```rust
// @desc see:https://leetcode.com/problems/nearest-available-drone/description/

impl Solution {
    pub fn nearest_drone(drones: Vec<Vec<i32>>, target: Vec<i32>) -> i32 {
        let [target_x, target_y] = target.try_into().ok().unwrap();
        let mut result = -1;
        let mut min_distance = u32::MAX;

        (0..).zip(drones).for_each(|(i, drone)| {
            let [drone_x, drone_y, range] = drone.try_into().ok().unwrap();
            let distance = drone_x.abs_diff(target_x) + drone_y.abs_diff(target_y);

            if distance < min_distance && distance <= range.cast_unsigned() {
                result = i;
                min_distance = distance;
            }
        });

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4024](https://leetcode.cn/problems/nearest-available-drone/description/) · [LeetCode #4024](https://leetcode.com/problems/nearest-available-drone/description/)。
