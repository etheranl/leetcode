# [2463. 最小移动总距离 (Minimum Total Distance Traveled)](https://leetcode.cn/problems/minimum-total-distance-traveled/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-total-distance-traveled/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-total-distance-traveled/description/) | 源码：[JavaScript](./2463%20Minimum%20Total%20Distance%20Traveled.js) · [Go](./2463%20Minimum%20Total%20Distance%20Traveled.go) · [Rust](./2463%20Minimum%20Total%20Distance%20Traveled.rs)

## 题目描述

<p>X 轴上有一些机器人和工厂。给你一个整数数组&nbsp;<code>robot</code>&nbsp;，其中&nbsp;<code>robot[i]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;个机器人的位置。再给你一个二维整数数组&nbsp;<code>factory</code>&nbsp;，其中&nbsp;<code>factory[j] = [position<sub>j</sub>, limit<sub>j</sub>]</code>&nbsp;，表示第 <code>j</code>&nbsp;个工厂的位置在&nbsp;<code>position<sub>j</sub></code>&nbsp;，且第 <code>j</code>&nbsp;个工厂最多可以修理&nbsp;<code>limit<sub>j</sub></code>&nbsp;个机器人。</p>

<p>每个机器人所在的位置 <strong>互不相同</strong>&nbsp;。每个工厂所在的位置也 <strong>互不相同</strong>&nbsp;。注意一个机器人可能一开始跟一个工厂在 <strong>相同的位置</strong>&nbsp;。</p>

<p>所有机器人一开始都是坏的，他们会沿着设定的方向一直移动。设定的方向要么是 X 轴的正方向，要么是 X 轴的负方向。当一个机器人经过一个没达到上限的工厂时，这个工厂会维修这个机器人，且机器人停止移动。</p>

<p><b>任何时刻</b>，你都可以设置&nbsp;<strong>部分</strong>&nbsp;机器人的移动方向。你的目标是最小化所有机器人总的移动距离。</p>

<p>请你返回所有机器人移动的最小总距离。测试数据保证所有机器人都可以被维修。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>所有机器人移动速度相同。</li>
	<li>如果两个机器人移动方向相同，它们永远不会碰撞。</li>
	<li>如果两个机器人迎面相遇，它们也不会碰撞，它们彼此之间会擦肩而过。</li>
	<li>如果一个机器人经过了一个已经达到上限的工厂，机器人会当作工厂不存在，继续移动。</li>
	<li>机器人从位置&nbsp;<code>x</code> 到位置&nbsp;<code>y</code>&nbsp;的移动距离为&nbsp;<code>|y - x|</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1667542978-utuiPv-image.png" style="width: 500px; height: 320px;" /></p>

<pre>
<b>输入：</b>robot = [0,4,6], factory = [[2,2],[6,2]]
<b>输出：</b>4
<b>解释：</b>如上图所示：
- 第一个机器人从位置 0 沿着正方向移动，在第一个工厂处维修。
- 第二个机器人从位置 4 沿着负方向移动，在第一个工厂处维修。
- 第三个机器人在位置 6 被第二个工厂维修，它不需要移动。
第一个工厂的维修上限是 2 ，它维修了 2 个机器人。
第二个工厂的维修上限是 2 ，它维修了 1 个机器人。
总移动距离是 |2 - 0| + |2 - 4| + |6 - 6| = 4 。没有办法得到比 4 更少的总移动距离。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/1667542984-OAIRFN-image.png" style="width: 500px; height: 329px;" /></p>

<pre>
<b>输入：</b>robot = [1,-1], factory = [[-2,1],[2,1]]
<b>输出：</b>2
<b>解释：</b>如上图所示：
- 第一个机器人从位置 1 沿着正方向移动，在第二个工厂处维修。
- 第二个机器人在位置 -1 沿着负方向移动，在第一个工厂处维修。
第一个工厂的维修上限是 1 ，它维修了 1 个机器人。
第二个工厂的维修上限是 1 ，它维修了 1 个机器人。
总移动距离是 |2 - 1| + |(-2) - (-1)| = 2 。没有办法得到比 2 更少的总移动距离。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= robot.length, factory.length &lt;= 100</code></li>
	<li><code>factory[j].length == 2</code></li>
	<li><code>-10<sup>9</sup> &lt;= robot[i], position<sub>j</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= limit<sub>j</sub> &lt;= robot.length</code></li>
	<li>测试数据保证所有机器人都可以被维修。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 机器人与工厂各至多 $100$，需把机器人分配到工厂且不超容量。排序后相邻机器人应分给相邻工厂，否则交叉只会更差。
>
> 令 $\textit{dfs}(i,j)$ 为从第 $i$ 个机器人、第 $j$ 个工厂起的最小路程：跳过该厂，或让该厂修连续 $0..\textit{limit}$ 个机器人。记忆化后状态 $O(mn)$，转移乘上容量。

我们先对机器人和工厂进行升序排列。然后定义函数 $\textit{dfs}(i, j)$ 表示从第 $i$ 个机器人开始，第 $j$ 个工厂开始维修的最小总移动距离。

对于 $\textit{dfs}(i, j)$，如果第 $j$ 个工厂不维修机器人，那么 $\textit{dfs}(i, j)=\textit{dfs}(i, j+1)$。如果第 $j$ 个工厂维修机器人，我们可以枚举第 $j$ 个工厂维修的机器人的数量，找出最小的总移动距离。即 $\textit{dfs}(i, j) = \min(\textit{dfs}(i + k + 1, j + 1) + \sum_{t = 0}^{k} |\textit{robot}[i + t] - \textit{factory}[j][0|)$。

时间复杂度 $O(m^2n)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为机器人数量和工厂数量。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> At most $100$ robots and factories, each factory having a limit. After sorting, an optimal assignment is non-crossing: adjacent robots go to the same or neighboring factories.
>
> $\textit{dfs}(i,j)$ is the minimum distance from robot $i$ and factory $j$: skip the factory, or repair the next $0..\textit{limit}$ robots there. Memoized states are $O(mn)$ times the limit.

First, we sort the robots and factories in ascending order. Then we define a function $\textit{dfs}(i, j)$ to represent the minimum total moving distance starting from the $i$-th robot and the $j$-th factory.

For $\textit{dfs}(i, j)$, if the $j$-th factory does not repair the robot, then $\textit{dfs}(i, j) = \textit{dfs}(i, j+1)$. If the $j$-th factory repairs the robot, we can enumerate the number of robots repaired by the $j$-th factory and find the minimum total moving distance. That is, $\textit{dfs}(i, j) = \min(\textit{dfs}(i + k + 1, j + 1) + \sum_{t = 0}^{k} |\textit{robot}[i + t] - \textit{factory}[j][0]|)$.

The time complexity is $O(m^2n)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of robots and factories, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 robot 与 factory"]) --> A["分别对机器人位置和工厂位置升序排序"]
    A --> B["定义记忆化搜索 dfs(i, j) 最小移动距离"]
    B --> C{"i 到达末尾或 j 越界?"}
    C -->|"是"| D(["返回 0 或无穷大"])
    C -->|"否"| E["分支 1：跳过工厂 j 递归 dfs(i, j+1)"]
    E --> F["分支 2：工厂 j 连续维修 1 至 limit[j] 个机器人"]
    F --> G["取所有合法分配最小值并记忆化存入 f[i][j]"]
    G --> Z(["返回 dfs(0, 0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2463 Minimum Total Distance Traveled.js](./2463%20Minimum%20Total%20Distance%20Traveled.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-total-distance-traveled/description/
 */

/**
 * @param {number[]} robot
 * @param {number[][]} factory
 * @return {number}
 */
function minimumTotalDistance(robot, factory) {
    robot.sort((a, b)=>a - b);
    factory.sort((a, b)=>a[0] - b[0]);
    const n = robot.length;
    const m = factory.length;
    const f = Array.from({
        length: n
    }, ()=>Array(m).fill(-1));
    const dfs = (i, j)=>{
        if (i === n) return 0;
        if (j === m) return 1e15;
        if (f[i][j] !== -1) return f[i][j];
        let ans = dfs(i, j + 1);
        let totalDist = 0;
        const [pos, capacity] = factory[j];
        for(let k = 0; k < capacity; k++){
            if (i + k >= n) break;
            totalDist += Math.abs(robot[i + k] - pos);
            ans = Math.min(ans, totalDist + dfs(i + k + 1, j + 1));
        }
        return f[i][j] = ans;
    };
    return dfs(0, 0);
}
```

### Go

> 源码：[2463 Minimum Total Distance Traveled.go](./2463%20Minimum%20Total%20Distance%20Traveled.go)

```go
// @desc see:https://leetcode.com/problems/minimum-total-distance-traveled/description/

func minimumTotalDistance(robot []int, factory [][]int) int64 {
	sort.Ints(robot)
	sort.Slice(factory, func(i, j int) bool { return factory[i][0] < factory[j][0] })
	f := make([][]int, len(robot))
	for i := range f {
		f[i] = make([]int, len(factory))
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i == len(robot) {
			return 0
		}
		if j == len(factory) {
			return 1e15
		}
		if f[i][j] != -1 {
			return f[i][j]
		}
		ans := dfs(i, j+1)
		t := 0
		for k := 0; k < factory[j][1]; k++ {
			if i+k >= len(robot) {
				break
			}
			t += abs(robot[i+k] - factory[j][0])
			ans = min(ans, t+dfs(i+k+1, j+1))
		}
		f[i][j] = ans
		return ans
	}
	return int64(dfs(0, 0))
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2463 Minimum Total Distance Traveled.rs](./2463%20Minimum%20Total%20Distance%20Traveled.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-total-distance-traveled/description/

impl Solution {
    pub fn minimum_total_distance(robot: Vec<i32>, factory: Vec<Vec<i32>>) -> i64 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2463](https://leetcode.cn/problems/minimum-total-distance-traveled/description/) · [LeetCode #2463](https://leetcode.com/problems/minimum-total-distance-traveled/description/)。
