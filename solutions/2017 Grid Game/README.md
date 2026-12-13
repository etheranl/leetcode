# [2017. 网格游戏 (Grid Game)](https://leetcode.cn/problems/grid-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/grid-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/grid-game/description/) | 源码：[JavaScript](./2017%20Grid%20Game.js) · [Go](./2017%20Grid%20Game.go) · [Rust](./2017%20Grid%20Game.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的二维数组 <code>grid</code> ，数组大小为 <code>2 x n</code> ，其中 <code>grid[r][c]</code> 表示矩阵中 <code>(r, c)</code> 位置上的点数。现在有两个机器人正在矩阵上参与一场游戏。</p>

<p>两个机器人初始位置都是 <code>(0, 0)</code> ，目标位置是 <code>(1, n-1)</code> 。每个机器人只会 <strong>向右</strong> (<code>(r, c)</code> 到 <code>(r, c + 1)</code>) 或 <strong>向下 </strong>(<code>(r, c)</code> 到 <code>(r + 1, c)</code>) 。</p>

<p>游戏开始，<strong>第一个</strong> 机器人从 <code>(0, 0)</code> 移动到 <code>(1, n-1)</code> ，并收集路径上单元格的全部点数。对于路径上所有单元格 <code>(r, c)</code> ，途经后 <code>grid[r][c]</code> 会重置为 <code>0</code> 。然后，<strong>第二个</strong> 机器人从 <code>(0, 0)</code> 移动到 <code>(1, n-1)</code> ，同样收集路径上单元的全部点数。注意，它们的路径可能会存在相交的部分。</p>

<p><strong>第一个</strong> 机器人想要打击竞争对手，使 <strong>第二个</strong> 机器人收集到的点数 <strong>最小化</strong> 。与此相对，<strong>第二个</strong> 机器人想要 <strong>最大化</strong> 自己收集到的点数。两个机器人都发挥出自己的 <strong>最佳水平</strong>&nbsp;的前提下，返回 <strong>第二个</strong> 机器人收集到的 <strong>点数</strong> <em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/a1.png" style="width: 388px; height: 103px;" /></p>

<pre>
<strong>输入：</strong>grid = [[2,5,4],[1,5,1]]
<strong>输出：</strong>4
<strong>解释：</strong>第一个机器人的最佳路径如红色所示，第二个机器人的最佳路径如蓝色所示。
第一个机器人访问过的单元格将会重置为 0 。
第二个机器人将会收集到 0 + 0 + 4 + 0 = 4 个点。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/a2.png" style="width: 384px; height: 105px;" />
<pre>
<strong>输入：</strong>grid = [[3,3,1],[8,5,2]]
<strong>输出：</strong>4
<strong>解释：</strong>第一个机器人的最佳路径如红色所示，第二个机器人的最佳路径如蓝色所示。 
第一个机器人访问过的单元格将会重置为 0 。
第二个机器人将会收集到 0 + 3 + 1 + 0 = 4 个点。
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/a3.png" style="width: 493px; height: 103px;" />
<pre>
<strong>输入：</strong>grid = [[1,3,1,15],[1,3,3,1]]
<strong>输出：</strong>7
<strong>解释：</strong>第一个机器人的最佳路径如红色所示，第二个机器人的最佳路径如蓝色所示。
第一个机器人访问过的单元格将会重置为 0 。
第二个机器人将会收集到 0 + 1 + 3 + 3 + 0 = 7 个点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>grid.length == 2</code></li>
	<li><code>n == grid[r].length</code></li>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= grid[r][c] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 两行网格，第一个机器人从左上到右下只能先右后下再右，拐弯列 $j$ 唯一决定其路径。第二个机器人在剩余格子中取最优，只会走「第一行 $j$ 右侧」或「第二行 $j$ 左侧」之一。
>
> $n \le 5 \times 10^4$，枚举 $j$ 须 $O(1)$ 得到两段和。用第一行剩余后缀 $s_1$ 与第二行已走前缀 $s_2$，第二个机器人得 $\max(s_1,s_2)$。
>
> 第一个机器人要最小化该值，故对每个 $j$ 取 $\min$。

我们注意到，如果确定了第一个机器人拐头向下的位置 $j$，那么第二个机器人的最优路径也就确定了，第二个机器人的最优路径就是第一行从 $j+1$ 到 $n-1$ 的前缀和，或者第二行从 $0$ 到 $j-1$ 的前缀和，取两者的最大值。

我们先计算第一行的后缀点数和，记为 $s_1$，第二行的前缀点数和记为 $s_2$，初始时 $s_1 = \sum_{j=0}^{n-1} \textit{grid}[0][j]$, $s_2 = 0$。

然后我们枚举第一个机器人拐头向下的位置 $j$，此时更新 $s_1 = s_1 - \textit{grid}[0][j]$, 那么第二个机器人的最优路径和就是 $\max(s_1, s_2)$，我们取所有 $j$ 对应的 $\max(s_1, s_2)$ 的最小值即可。然后更新 $s_2 = s_2 + \textit{grid}[1][j]$。

枚举结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是网格的列数。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> On a $2 \times n$ grid the first robot turns down at a unique column $j$. The second robot then takes the better of the first-row suffix after $j$ and the second-row prefix before $j$.
>
> For $n \le 5 \times 10^4$ we need those two sums in $O(1)$. Maintain first-row remaining suffix $s_1$ and second-row prefix $s_2$; the second robot scores $\max(s_1,s_2)$.
>
> The first robot minimizes that value over $j$.

We notice that if we determine the position $j$ where the first robot turns down, then the optimal path of the second robot is also determined. The optimal path of the second robot is the prefix sum of the first row from $j+1$ to $n-1$, or the prefix sum of the second row from $0$ to $j-1$, taking the maximum of the two.

First, we calculate the suffix sum of the points in the first row, denoted as $s_1$, and the prefix sum of the points in the second row, denoted as $s_2$. Initially, $s_1 = \sum_{j=0}^{n-1} \textit{grid}[0][j]$, $s_2 = 0$.

Then we enumerate the position $j$ where the first robot turns down. At this time, we update $s_1 = s_1 - \textit{grid}[0][j]$. Then the sum of the optimal path of the second robot is $\max(s_1, s_2)$. We take the minimum of $\max(s_1, s_2)$ for all $j$. Then we update $s_2 = s_2 + \textit{grid}[1][j]$.

After the enumeration, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of columns in the grid.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 2 × n 网格 grid"]) --> A["计算第一行总和为后缀和 s1，第二行前缀和 s2 = 0"]
    A --> B["枚举机器人一拐弯向下走的列 j = 0 到 n - 1"]
    B --> C["从第一行扣除当前格：s1 -= grid[0][j]"]
    C --> D["机器人二最优得分为 max(s1, s2)，更新 ans = min(ans, 得分)"]
    D --> E["将第二行当前格纳入前缀：s2 += grid[1][j]"]
    E --> B
    B -->|"枚举结束"| Z(["返回机器人二的最小可能得分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2017 Grid Game.js](./2017%20Grid%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/grid-game/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function gridGame(grid) {
    let ans = Number.MAX_SAFE_INTEGER;
    let s1 = grid[0].reduce((a, b)=>a + b, 0);
    let s2 = 0;
    for(let j = 0; j < grid[0].length; ++j){
        s1 -= grid[0][j];
        ans = Math.min(ans, Math.max(s1, s2));
        s2 += grid[1][j];
    }
    return ans;
}
```

### Go

> 源码：[2017 Grid Game.go](./2017%20Grid%20Game.go)

```go
// @desc see:https://leetcode.com/problems/grid-game/description/

func gridGame(grid [][]int) int64 {
	ans := math.MaxInt64
	s1, s2 := 0, 0
	for _, v := range grid[0] {
		s1 += v
	}
	for j, v := range grid[0] {
		s1 -= v
		ans = min(ans, max(s1, s2))
		s2 += grid[1][j]
	}
	return int64(ans)
}
```

### Rust

> 源码：[2017 Grid Game.rs](./2017%20Grid%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/grid-game/description/

impl Solution {
    pub fn grid_game(grid: Vec<Vec<i32>>) -> i64 {
        let [first_row, second_row]: &[_; 2] = grid.as_slice().try_into().ok().unwrap();
        let first_row_sum = first_row
            .iter()
            .fold(0_u64, |sum, &x| sum + u64::from(x.cast_unsigned()));
        let mut result = u64::MAX;
        let mut top_sum = 0_u64;
        let mut bottom_sum = 0_u64;

        for (&top, &bottom) in first_row.iter().zip(second_row) {
            top_sum += u64::from(top.cast_unsigned());
            result = result.min(bottom_sum.max(first_row_sum - top_sum));
            bottom_sum += u64::from(bottom.cast_unsigned());
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2017](https://leetcode.cn/problems/grid-game/description/) · [LeetCode #2017](https://leetcode.com/problems/grid-game/description/)。
