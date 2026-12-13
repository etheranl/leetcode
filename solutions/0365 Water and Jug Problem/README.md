# [365. 水壶问题 (Water and Jug Problem)](https://leetcode.cn/problems/water-and-jug-problem/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数学`、`最大公约数`、`欧几里得算法`、`扩展欧几里得算法`、`裴蜀定理`
>
> [力扣中文题面](https://leetcode.cn/problems/water-and-jug-problem/description/) · [LeetCode 英文题面](https://leetcode.com/problems/water-and-jug-problem/description/) | 源码：[JavaScript](./365%20Water%20and%20Jug%20Problem.js) · [Go](./365%20Water%20and%20Jug%20Problem.go) · [Rust](./365%20Water%20and%20Jug%20Problem.rs)

## 题目描述

<p>有两个水壶，容量分别为&nbsp;<code>x</code>&nbsp;和 <code>y</code> 升。水的供应是无限的。确定是否有可能使用这两个壶准确得到&nbsp;<code>target</code>&nbsp;升。</p>

<p>你可以：</p>

<ul>
	<li>装满任意一个水壶</li>
	<li>清空任意一个水壶</li>
	<li>将水从一个水壶倒入另一个水壶，直到接水壶已满，或倒水壶已空。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong>&nbsp;</p>

<pre>
<strong>输入:</strong> x = 3,y = 5,target = 4
<strong>输出:</strong> true
<strong>解释：
</strong>按照以下步骤操作，以达到总共 4 升水：
1. 装满 5 升的水壶(0, 5)。
2. 把 5 升的水壶倒进 3 升的水壶，留下 2 升(3, 2)。
3. 倒空 3 升的水壶(0, 2)。
4. 把 2 升水从 5 升的水壶转移到 3 升的水壶(2, 0)。
5. 再次加满 5 升的水壶(2, 5)。
6. 从 5 升的水壶向 3 升的水壶倒水直到 3 升的水壶倒满。5 升的水壶里留下了 4 升水(3, 4)。
7. 倒空 3 升的水壶。现在，5 升的水壶里正好有 4 升水(0, 4)。
参考：来自著名的&nbsp;<a href="https://www.youtube.com/watch?v=BVtQNK_ZUJg"><em>"Die Hard"</em></a></pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> x = 2, y = 6, target = 5
<strong>输出:</strong> false
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> x = 1, y = 2, target = 3
<strong>输出:</strong> true
<b>解释：</b>同时倒满两个水壶。现在两个水壶中水的总量等于 3。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= x, y, target &lt;= 10<sup>3</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 两壶容量 $x,y$，问能否得到总量 $z$。贝祖定理给出 $z$ 为 $\gcd$ 的倍数即可，也可用状态搜索验证。状态数为 $O(xy)$，容量不大时可行。
>
> $\textit{dfs}(i,j)$ 表示两壶当前水量。已访问则失败；某一壶或总和为 $z$ 则成功。否则尝试加满、倒空、相互倾倒。从 $(0,0)$ 出发。

我们不妨记 $\textit{jug1Capacity}$ 为 $x$, $\textit{jug2Capacity}$ 为 $y$, $\textit{targetCapacity}$ 为 $z$。

接下来，我们设计一个函数 $\textit{dfs}(i, j)$，表示当前 $\textit{jug1}$ 中有 $i$ 升水， $\textit{jug2}$ 中有 $j$ 升水，是否可以得到 $z$ 升水。

函数 $\textit{dfs}(i, j)$ 的执行过程如下：

- 如果 $(i, j)$ 已经被访问过，返回 $\textit{false}$。
- 如果 $i = z$ 或者 $j = z$ 或者 $i + j = z$，返回 $\textit{true}$。
- 如果我们给 $\textit{jug1}$ 倒满水，或者给 $\textit{jug2}$ 倒满水，或者将 $\textit{jug1}$ 清空，或者将 $\textit{jug2}$ 清空，可以得到 $z$ 升水，返回 $\textit{true}$。
- 如果我们将 $\textit{jug1}$ 中的水倒入 $\textit{jug2}$，或者将 $\textit{jug2}$ 中的水倒入 $\textit{jug1}$，可以得到 $z$ 升水，返回 $\textit{true}$。

答案即为 $\textit{dfs}(0, 0)$。

时间复杂度 $O(x + y)$，空间复杂度 $O(x + y)$。其中 $x$ 和 $y$ 分别为 $\textit{jug1Capacity}$ 和 $\textit{jug2Capacity}$。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Two jugs of capacities $x,y$; can we measure $z$? Bézout’s identity says $z$ must be a multiple of $\gcd(x,y)$. A state search also decides it. There are $O(xy)$ states.
>
> $\textit{dfs}(i,j)$ is the current pair. A seen state fails; a jug or their sum equal to $z$ succeeds. Otherwise fill, empty, or pour. Start from $(0,0)$.

Let's denote $\textit{jug1Capacity}$ as $x$, $\textit{jug2Capacity}$ as $y$, and $\textit{targetCapacity}$ as $z$.

Next, we design a function $\textit{dfs}(i, j)$, which represents whether we can get $z$ liters of water when there are $i$ liters of water in $\textit{jug1}$ and $j$ liters of water in $\textit{jug2}$.

The execution process of the function $\textit{dfs}(i, j)$ is as follows:

- If $(i, j)$ has been visited, return $\textit{false}$.
- If $i = z$ or $j = z$ or $i + j = z$, return $\textit{true}$.
- If we can get $z$ liters of water by filling $\textit{jug1}$ or $\textit{jug2}$, or emptying $\textit{jug1}$ or $\textit{jug2}$, return $\textit{true}$.
- If we can get $z$ liters of water by pouring water from $\textit{jug1}$ into $\textit{jug2}$, or pouring water from $\textit{jug2}$ into $\textit{jug1}$, return $\textit{true}$.

The answer is $\textit{dfs}(0, 0)$.

The time complexity is $O(x + y)$, and the space complexity is $O(x + y)$, where $x$ and $y$ are the sizes of $\textit{jug1Capacity}$ and $\textit{jug2Capacity}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两壶容量 x, y 与目标水量 target"]) --> A{"target 大于 x + y?"}
    A -->|"是"| B(["超出总容量返回 false"])
    A -->|"否"| C["使用欧几里得算法求 g = gcd(x, y)"]
    C --> D{"target 能否被 g 整除?"}
    D -->|"是"| E(["满足裴蜀定理返回 true"])
    D -->|"否"| F(["无法精确量出返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[365 Water and Jug Problem.js](./365%20Water%20and%20Jug%20Problem.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/water-and-jug-problem/description/
 */

/**
 * @param {number} x
 * @param {number} y
 * @param {number} target
 * @return {boolean}
 */
var canMeasureWater = function (x, y, target) {
  if (target > x + y) return false;
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  return target % gcd(x, y) === 0;
};
```

### Go

> 源码：[365 Water and Jug Problem.go](./365%20Water%20and%20Jug%20Problem.go)

```go
// @desc see:https://leetcode.com/problems/water-and-jug-problem/description/

func canMeasureWater(x int, y int, z int) bool {
	type pair struct{ x, y int }
	vis := map[pair]bool{}
	var dfs func(int, int) bool
	dfs = func(i, j int) bool {
		st := pair{i, j}
		if vis[st] {
			return false
		}
		vis[st] = true
		if i == z || j == z || i+j == z {
			return true
		}
		if dfs(x, j) || dfs(i, y) || dfs(0, j) || dfs(i, 0) {
			return true
		}
		a := min(i, y-j)
		b := min(j, x-i)
		return dfs(i-a, j+a) || dfs(i+b, j-b)
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[365 Water and Jug Problem.rs](./365%20Water%20and%20Jug%20Problem.rs)

```rust
// @desc see:https://leetcode.com/problems/water-and-jug-problem/description/

impl Solution {
    fn gcd(mut x: i32, mut y: i32) -> i32 {
        while y != 0 {
            let next_y = x % y;

            x = y;
            y = next_y;
        }

        x
    }

    pub fn can_measure_water(x: i32, y: i32, z: i32) -> bool {
        z == 0 || (z <= x + y && z % Self::gcd(x, y) == 0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #365](https://leetcode.cn/problems/water-and-jug-problem/description/) · [LeetCode #365](https://leetcode.com/problems/water-and-jug-problem/description/)。
