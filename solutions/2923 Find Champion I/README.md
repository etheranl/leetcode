# [2923. 找到冠军 I (Find Champion I)](https://leetcode.cn/problems/find-champion-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/find-champion-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-champion-i/description/) | 源码：[JavaScript](./2923%20Find%20Champion%20I.js) · [Go](./2923%20Find%20Champion%20I.go) · [Rust](./2923%20Find%20Champion%20I.rs)

## 题目描述

<p>一场比赛中共有 <code>n</code> 支队伍，按从 <code>0</code> 到&nbsp; <code>n - 1</code> 编号。</p>

<p>给你一个下标从 <strong>0</strong> 开始、大小为 <code>n * n</code> 的二维布尔矩阵 <code>grid</code> 。对于满足&nbsp;<code>0 &lt;= i, j &lt;= n - 1</code> 且 <code>i != j</code> 的所有 <code>i, j</code> ：如果 <code>grid[i][j] == 1</code>，那么 <code>i</code> 队比 <code>j</code> 队 <strong>强</strong> ；否则，<code>j</code> 队比 <code>i</code> 队 <strong>强</strong> 。</p>

<p>在这场比赛中，如果不存在某支强于 <code>a</code> 队的队伍，则认为 <code>a</code> 队将会是 <strong>冠军</strong> 。</p>

<p>返回这场比赛中将会成为冠军的队伍。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>grid = [[0,1],[0,0]]
<strong>输出：</strong>0
<strong>解释：</strong>比赛中有两支队伍。
grid[0][1] == 1 表示 0 队比 1 队强。所以 0 队是冠军。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[0,0,1],[1,0,1],[0,0,0]]
<strong>输出：</strong>1
<strong>解释：</strong>比赛中有三支队伍。
grid[1][0] == 1 表示 1 队比 0 队强。
grid[1][2] == 1 表示 1 队比 2 队强。
所以 1 队是冠军。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li><code>grid[i][j]</code> 的值为 <code>0</code> 或 <code>1</code><meta charset="UTF-8" /></li>
	<li>对于所有&nbsp;<code>i</code>，<code> grid[i][i]</code>&nbsp;等于&nbsp;<code>0.</code></li>
	<li>对于满足&nbsp;<code>i != j</code> 的所有 <code>i, j</code> ，<code>grid[i][j] != grid[j][i]</code> 均成立</li>
	<li>生成的输入满足：如果 <code>a</code> 队比 <code>b</code> 队强，<code>b</code> 队比 <code>c</code> 队强，那么 <code>a</code> 队比 <code>c</code> 队强</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $\textit{grid}$ 是完全的胜负关系且具有传递性，冠军即击败其余所有队伍的那一支。 $n \le 100$，枚举每行检查除对角线外是否全为 $1$ 即可。
>
> 输入保证存在唯一冠军，因此找到第一支满足条件的队伍便可返回。无需建图或计算入度。

我们可以枚举每一支队伍 $i$，如果 $i$ 队的每一场比赛都赢了，那么 $i$ 队就是冠军，直接返回 $i$ 即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是队伍数量。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $\textit{grid}$ is a complete, transitive comparison; the champion is the team that beats every other. $n \le 100$, so it suffices to test whether each row is all ones off the diagonal.
>
> The input contains a unique champion, so the first such team may be returned. No graph or in-degree array is required.

We can enumerate each team $i$. If team $i$ has won every match, then team $i$ is the champion, and we can directly return $i$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the number of teams.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入胜负矩阵 grid"]) --> A["逐行枚举队伍 i"]
    A --> B["统计该行 i ≠ j 且 grid[i][j]==1 的胜场 cnt"]
    B --> C{"cnt == n - 1?"}
    C -->|"是"| Z(["击败其余所有队伍直接返回 i"])
    C -->|"否"| A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2923 Find Champion I.js](./2923%20Find%20Champion%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-champion-i/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function findChampion(grid) {
    for(let i = 0, n = grid.length;; ++i){
        let cnt = 0;
        for(let j = 0; j < n; ++j){
            if (i !== j && grid[i][j] === 1) {
                ++cnt;
            }
        }
        if (cnt === n - 1) {
            return i;
        }
    }
}
```

### Go

> 源码：[2923 Find Champion I.go](./2923%20Find%20Champion%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-champion-i/description/

func findChampion(grid [][]int) int {
	n := len(grid)
	for i := 0; ; i++ {
		cnt := 0
		for j, x := range grid[i] {
			if i != j && x == 1 {
				cnt++
			}
		}
		if cnt == n-1 {
			return i
		}
	}
}
```

### Rust

> 源码：[2923 Find Champion I.rs](./2923%20Find%20Champion%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-champion-i/description/

impl Solution {
    pub fn find_champion(grid: Vec<Vec<i32>>) -> i32 {
        grid.iter()
            .position(|row| row.iter().filter(|&&cell| cell == 0).count() == 1)
            .unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2923](https://leetcode.cn/problems/find-champion-i/description/) · [LeetCode #2923](https://leetcode.com/problems/find-champion-i/description/)。
