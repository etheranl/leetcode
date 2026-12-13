# [874. 模拟行走机器人 (Walking Robot Simulation)](https://leetcode.cn/problems/walking-robot-simulation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/walking-robot-simulation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/walking-robot-simulation/description/) | 源码：[JavaScript](./874%20Walking%20Robot%20Simulation.js) · [Go](./874%20Walking%20Robot%20Simulation.go) · [Rust](./874%20Walking%20Robot%20Simulation.rs)

## 题目描述

<p>机器人在一个无限大小的 XY 网格平面上行走，从点&nbsp;<code>(0, 0)</code> 处开始出发，面向北方。该机器人可以接收以下三种类型的命令 <code>commands</code> ：</p>

<ul>
	<li><code>-2</code> ：向左转&nbsp;<code>90</code> 度</li>
	<li><code>-1</code> ：向右转 <code>90</code> 度</li>
	<li><code>1 &lt;= x &lt;= 9</code> ：向前移动&nbsp;<code>x</code>&nbsp;个单位长度</li>
</ul>

<p>在网格上有一些格子被视为障碍物&nbsp;<code>obstacles</code> 。第 <code>i</code>&nbsp;个障碍物位于网格点 &nbsp;<code>obstacles[i] = (x<sub>i</sub>, y<sub>i</sub>)</code> 。</p>

<p>机器人无法走到障碍物上，它将会停留在障碍物的前一个网格方块上，并继续执行下一个命令。</p>

<p>返回机器人距离原点的 <strong>最大欧式距离</strong> 的 <strong>平方</strong> 。（即，如果距离为 <code>5</code> ，则返回 <code>25</code> ）</p>

<div class="d-google dictRoot saladict-panel isAnimate">
<div>
<div class="MachineTrans-Text">
<div class="MachineTrans-Lines">
<div class="MachineTrans-Lines-collapse MachineTrans-lang-en">&nbsp;</div>
</div>

<div class="MachineTrans-Lines">
<p class="MachineTrans-lang-zh-CN"><strong>注意：</strong></p>

<ul>
	<li class="MachineTrans-lang-zh-CN">北方表示 +Y 方向。</li>
	<li class="MachineTrans-lang-zh-CN">东方表示 +X 方向。</li>
	<li class="MachineTrans-lang-zh-CN">南方表示 -Y 方向。</li>
	<li class="MachineTrans-lang-zh-CN">西方表示 -X 方向。</li>
	<li class="MachineTrans-lang-zh-CN">原点 [0,0] 可能会有障碍物。</li>
</ul>
</div>
</div>
</div>
</div>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>commands = [4,-1,3], obstacles = []
<strong>输出：</strong>25
<strong>解释：
</strong>机器人开始位于 (0, 0)：
1. 向北移动 4 个单位，到达 (0, 4)
2. 右转
3. 向东移动 3 个单位，到达 (3, 4)
距离原点最远的是 (3, 4) ，距离为 3<sup>2</sup> + 4<sup>2</sup> = 25</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>commands = [4,-1,4,-2,4], obstacles = [[2,4]]
<strong>输出：</strong>65
<strong>解释</strong>：机器人开始位于 (0, 0)：
1. 向北移动 4 个单位，到达 (0, 4)
2. 右转
3. 向东移动 1 个单位，然后被位于 (2, 4) 的障碍物阻挡，机器人停在 (1, 4)
4. 左转
5. 向北走 4 个单位，到达 (1, 8)
距离原点最远的是 (1, 8) ，距离为 1<sup>2</sup> + 8<sup>2</sup> = 65</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>commands = [6,-1,-1,6], obstacles = []
<b>输出：</b>36
<b>解释：</b>机器人开始位于 (0, 0):
1. 向北移动 6 个单位，到达 (0, 6).
2. 右转
3. 右转
4. 向南移动 6 个单位，到达 (0, 0).
机器人距离原点最远的点是 (0, 6)，其距离的平方是 6<sup>2</sup> = 36 个单位。</pre>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= commands.length &lt;= 10<sup>4</sup></code></li>
	<li><code>commands[i]</code> 的值可以取 <code>-2</code>、<code>-1</code> 或者是范围 <code>[1, 9]</code> 内的一个整数。</li>
	<li><code>0 &lt;= obstacles.length &lt;= 10<sup>4</sup></code></li>
	<li><code>-3 * 10<sup>4</sup> &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 3 * 10<sup>4</sup></code></li>
	<li>答案保证小于 <code>2<sup>31</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 模拟

> **思考**
>
> 机器人按指令转向或前进，障碍物挡住一步则停在原地。指令与障碍均 $\le 10^4$，逐步模拟即可，但障碍查询必须 $O(1)$。
>
> 障碍放入集合，方向用循环数组。前进时每一步先看下一格是否在集合中，更新最远欧氏距离平方。

我们定义一个长度为 $5$ 的方向数组 $\textit{dirs}=[0, 1, 0, -1, 0]$，数组中的相邻两个元素表示一个方向。即 $(\textit{dirs}[0], \textit{dirs}[1])$ 表示向北，而 $(\textit{dirs}[1], \textit{dirs}[2])$ 表示向东，以此类推。

我们使用一个哈希表 $s$ 来存储所有障碍物的坐标，这样可以在 $O(1)$ 的时间内判断下一步是否会遇到障碍物。

另外，使用两个变量 $x$ 和 $y$ 来表示机器人当前所在的坐标，初始时 $x = y = 0$。变量 $k$ 表示机器人当前的方向，答案变量 $\textit{ans}$ 表示机器人距离原点的最大欧式距离的平方。

接下来，我们遍历数组 $\textit{commands}$ 中的每个元素 $c$：

- 如果 $c = -2$，表示机器人向左转 $90$ 度，即 $k = (k + 3) \bmod 4$；
- 如果 $c = -1$，表示机器人向右转 $90$ 度，即 $k = (k + 1) \bmod 4$；
- 否则，表示机器人向前移动 $c$ 个单位长度。我们将机器人当前的方向 $k$ 与方向数组 $\textit{dirs}$ 结合，即可得到机器人在 $x$ 轴和 $y$ 轴上的增量。我们将 $c$ 个单位长度的增量分别累加到 $x$ 和 $y$ 上，并判断每次移动后的新坐标 $(nx, ny)$ 是否在障碍物的坐标中，如果不在，则更新答案 $\textit{ans}$，否则停止模拟，进行下一条指令的模拟。

最后返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(C \times n + m)$，空间复杂度 $O(m)$。其中 $C$ 表示每次可以移动的最大步数，而 $n$ 和 $m$ 分别表示数组 $\textit{commands}$ 和数组 $\textit{obstacles}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Simulation

> **Thinking**
>
> The robot turns or walks; an obstacle blocks a step. Both commands and obstacles are $\le 10^4$, so simulation is fine if obstacle tests are $O(1)$.
>
> Store obstacles in a set and cycle the direction array. Each step peeks at the next cell; the answer is the maximum squared Euclidean distance.

We define a direction array $\textit{dirs} = [0, 1, 0, -1, 0]$ of length $5$, where each pair of adjacent elements represents a direction. That is, $(\textit{dirs}[0], \textit{dirs}[1])$ represents north, $(\textit{dirs}[1], \textit{dirs}[2])$ represents east, and so on.

We use a hash table $s$ to store the coordinates of all obstacles, so we can determine in $O(1)$ time whether the next step will encounter an obstacle.

Additionally, we use two variables $x$ and $y$ to represent the robot's current coordinates, initially $x = y = 0$. The variable $k$ represents the robot's current direction, and the answer variable $\textit{ans}$ represents the maximum squared Euclidean distance from the origin.

Next, we iterate over each element $c$ in the array $\textit{commands}$:

- If $c = -2$, the robot turns left $90$ degrees, i.e., $k = (k + 3) \bmod 4$;
- If $c = -1$, the robot turns right $90$ degrees, i.e., $k = (k + 1) \bmod 4$;
- Otherwise, the robot moves forward $c$ units. We combine the robot's current direction $k$ with the direction array $\textit{dirs}$ to obtain the increments along the $x$-axis and $y$-axis. We accumulate the increments step by step onto $x$ and $y$, and check whether each new coordinate $(nx, ny)$ is in the obstacle set. If not, we update the answer $\textit{ans}$; otherwise, we stop the simulation and proceed to the next command.

Finally, return the answer $\textit{ans}$.

The time complexity is $O(C \times n + m)$, and the space complexity is $O(m)$, where $C$ is the maximum number of steps per move, and $n$ and $m$ are the lengths of the arrays $\textit{commands}$ and $\textit{obstacles}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入指令 commands 与障碍 obstacles"]) --> A["将障碍坐标编码存入哈希集合 s"]
    A --> B["依次读取指令 c"]
    B --> C{"c 为左转 -2 或右转 -1?"}
    C -->|"是"| D["按循环方向索引更新朝向 k"]
    C -->|"否"| E["逐步前进 c 步，若下一格在 s 中则停下"]
    E --> F["更新最大欧氏距离平方 ans = max(ans, x^2 + y^2)"]
    D --> B
    F --> Z(["执行完所有指令，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[874 Walking Robot Simulation.js](./874%20Walking%20Robot%20Simulation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/walking-robot-simulation/description/
 */

/**
 * @param {number[]} commands
 * @param {number[][]} obstacles
 * @return {number}
 */
var robotSim = function (commands, obstacles) {
    const dirs = [0, 1, 0, -1, 0];
    const s = new Set();

    const f = (x, y) => x * 200001 + y;

    for (const [x, y] of obstacles) {
        s.add(f(x, y));
    }

    let x = 0,
        y = 0,
        k = 0;
    let ans = 0;

    for (let c of commands) {
        if (c === -2) {
            k = (k + 3) % 4;
        } else if (c === -1) {
            k = (k + 1) % 4;
        } else {
            while (c-- > 0) {
                const nx = x + dirs[k];
                const ny = y + dirs[k + 1];
                if (s.has(f(nx, ny))) {
                    break;
                }
                x = nx;
                y = ny;
                ans = Math.max(ans, x * x + y * y);
            }
        }
    }

    return ans;
};
```

### Go

> 源码：[874 Walking Robot Simulation.go](./874%20Walking%20Robot%20Simulation.go)

```go
// @desc see:https://leetcode.com/problems/walking-robot-simulation/description/

func robotSim(commands []int, obstacles [][]int) (ans int) {
	dirs := [5]int{0, 1, 0, -1, 0}
	type pair struct{ x, y int }
	s := map[pair]bool{}
	for _, e := range obstacles {
		s[pair{e[0], e[1]}] = true
	}
	var x, y, k int
	for _, c := range commands {
		if c == -2 {
			k = (k + 3) % 4
		} else if c == -1 {
			k = (k + 1) % 4
		} else {
			for ; c > 0 && !s[pair{x + dirs[k], y + dirs[k+1]}]; c-- {
				x += dirs[k]
				y += dirs[k+1]
				ans = max(ans, x*x+y*y)
			}
		}
	}
	return
}
```

### Rust

> 源码：[874 Walking Robot Simulation.rs](./874%20Walking%20Robot%20Simulation.rs)

```rust
// @desc see:https://leetcode.com/problems/walking-robot-simulation/description/

use std::collections::HashSet;

impl Solution {
    pub fn robot_sim(commands: Vec<i32>, obstacles: Vec<Vec<i32>>) -> i32 {
        let dirs: [i32; 5] = [0, 1, 0, -1, 0];
        let mut s: HashSet<(i32, i32)> = HashSet::new();

        for o in obstacles {
            s.insert((o[0], o[1]));
        }

        let mut ans: i32 = 0;
        let mut k: i32 = 0;
        let mut x: i32 = 0;
        let mut y: i32 = 0;

        for c in commands {
            if c == -2 {
                k = (k + 3) % 4;
            } else if c == -1 {
                k = (k + 1) % 4;
            } else {
                for _ in 0..c {
                    let nx: i32 = x + dirs[k as usize];
                    let ny: i32 = y + dirs[k as usize + 1];

                    if s.contains(&(nx, ny)) {
                        break;
                    }

                    x = nx;
                    y = ny;
                    ans = ans.max(x * x + y * y);
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #874](https://leetcode.cn/problems/walking-robot-simulation/description/) · [LeetCode #874](https://leetcode.com/problems/walking-robot-simulation/description/)。
