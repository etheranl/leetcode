# [174. 地下城游戏 (Dungeon Game)](https://leetcode.cn/problems/dungeon-game/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/dungeon-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/dungeon-game/description/) | 源码：[JavaScript](./174%20Dungeon%20Game.js) · [Go](./174%20Dungeon%20Game.go) · [Rust](./174%20Dungeon%20Game.rs)

## 题目描述

<style type="text/css">table.dungeon, .dungeon th, .dungeon td {
  border:3px solid black;
}

 .dungeon th, .dungeon td {
    text-align: center;
    height: 70px;
    width: 70px;
}
</style>
<p>恶魔们抓住了公主并将她关在了地下城&nbsp;<code>dungeon</code> 的 <strong>右下角</strong> 。地下城是由 <code>m x n</code> 个房间组成的二维网格。我们英勇的骑士最初被安置在 <strong>左上角</strong> 的房间里，他必须穿过地下城并通过对抗恶魔来拯救公主。</p>

<p>骑士的初始健康点数为一个正整数。如果他的健康点数在某一时刻降至 0 或以下，他会立即死亡。</p>

<p>有些房间由恶魔守卫，因此骑士在进入这些房间时会失去健康点数（若房间里的值为<em>负整数</em>，则表示骑士将损失健康点数）；其他房间要么是空的（房间里的值为 <em>0</em>），要么包含增加骑士健康点数的魔法球（若房间里的值为<em>正整数</em>，则表示骑士将增加健康点数）。</p>

<p>为了尽快解救公主，骑士决定每次只 <strong>向右</strong> 或 <strong>向下</strong> 移动一步。</p>

<p>返回确保骑士能够拯救到公主所需的最低初始健康点数。</p>

<p><strong>注意：</strong>任何房间都可能对骑士的健康点数造成威胁，也可能增加骑士的健康点数，包括骑士进入的左上角房间以及公主被监禁的右下角房间。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/dungeon-grid-1.jpg" style="width: 253px; height: 253px;" />
<pre>
<strong>输入：</strong>dungeon = [[-2,-3,3],[-5,-10,1],[10,30,-5]]
<strong>输出：</strong>7
<strong>解释：</strong>如果骑士遵循最佳路径：右 -&gt; 右 -&gt; 下 -&gt; 下 ，则骑士的初始健康点数至少为 7 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>dungeon = [[0]]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == dungeon.length</code></li>
	<li><code>n == dungeon[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>-1000 &lt;= dungeon[i][j] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 骑士只能向右或向下，血量随时至少为 $1$，求出发前最少初始血量。自顶向下枚举路径在 $200\times 200$ 上不可行。前方需要的血量决定当前最低要求，因此从终点倒推：到达下一格所需血量减去本格收益，再与 $1$ 取最大，避免出现非正血量。两个方向取更省的那条。

我们定义 $dp[i][j]$ 表示从 $(i, j)$ 到终点所需的最小初始值，那么 $dp[i][j]$ 的值可以由 $dp[i+1][j]$ 和 $dp[i][j+1]$ 得到，即：

$$
dp[i][j] = \max(\min(dp[i+1][j], dp[i][j+1]) - \textit{dungeon}[i][j], 1)
$$

初始时 $dp[m][n-1]$ 和 $dp[m-1][n]$ 都为 $1$，其他位置的值为最大值。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为地牢的行数和列数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The knight may only move right or down and must stay at least at $1$ HP; we want the minimum starting HP. Enumerating paths on a $200\times 200$ grid is impossible. The HP needed ahead fixes the requirement here, so we work backward from the princess: next-cell need minus this cell's value, then at least $1$. Take the cheaper of the two exits.

We define $dp[i][j]$ as the minimum initial value needed from $(i, j)$ to the end point. The value of $dp[i][j]$ can be obtained from $dp[i+1][j]$ and $dp[i][j+1]$, that is:

$$
dp[i][j] = \max(\min(dp[i+1][j], dp[i][j+1]) - \textit{dungeon}[i][j], 1)
$$

Initially, $dp[m][n-1]$ and $dp[m-1][n]$ are both $1$, and the values at other positions are maximum.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the dungeon, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入地下城矩阵 dungeon"]) --> A["建一维滚动数组 dp, 终点外侧设为 1 其余无穷大"]
    A --> B["从右下角向左上角逆向遍历 (i, j)"]
    B --> C["取向右 dp[j+1] 与向下 dp[j] 的较小需求"]
    C --> D["减去本格收益并与 1 取最大更新 dp[j]"]
    D --> E{"是否递推完整个矩阵?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回起点最小初始血量 dp[0]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[174 Dungeon Game.js](./174%20Dungeon%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/dungeon-game/description/
 */

/**
 * @param {number[][]} dungeon
 * @return {number}
 */
var calculateMinimumHP = function (dungeon) {
  const m = dungeon.length, n = dungeon[0].length;
  const dp = new Array(n + 1).fill(Infinity);
  dp[n - 1] = 1;
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) dp[j] = Math.max(1, Math.min(dp[j], dp[j + 1]) - dungeon[i][j]);
  }
  return dp[0];
};
```

### Go

> 源码：[174 Dungeon Game.go](./174%20Dungeon%20Game.go)

```go
// @desc see:https://leetcode.com/problems/dungeon-game/description/

func calculateMinimumHP(dungeon [][]int) int {
	m, n := len(dungeon), len(dungeon[0])
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
		for j := range dp[i] {
			dp[i][j] = 1 << 30
		}
	}
	dp[m][n-1], dp[m-1][n] = 1, 1
	for i := m - 1; i >= 0; i-- {
		for j := n - 1; j >= 0; j-- {
			dp[i][j] = max(1, min(dp[i+1][j], dp[i][j+1])-dungeon[i][j])
		}
	}
	return dp[0][0]
}
```

### Rust

> 源码：[174 Dungeon Game.rs](./174%20Dungeon%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/dungeon-game/description/

impl Solution {
    pub fn calculate_minimum_hp(dungeon: Vec<Vec<i32>>) -> i32 {
        let columns = dungeon.first().map_or(0, Vec::len);
        let mut cache = vec![i32::MAX; columns];
        let (last_row, rest_rows) = dungeon.split_last().unwrap();
        let (last_cell, rest_cells) = last_row.split_last().unwrap();
        let mut prev = (1 - last_cell).max(1);

        *cache.last_mut().unwrap() = prev;

        for (cell, target) in rest_cells.iter().zip(&mut cache).rev() {
            prev = (prev - *cell).max(1);
            *target = prev;
        }

        for row in rest_rows.iter().rev() {
            for (i, cell) in row.iter().enumerate().rev() {
                let cost = cache.get(i + 1).map_or_else(|| cache[i], |&right| right.min(cache[i]));

                cache[i] = (cost - *cell).max(1);
            }
        }

        cache[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #174](https://leetcode.cn/problems/dungeon-game/description/) · [LeetCode #174](https://leetcode.com/problems/dungeon-game/description/)。
