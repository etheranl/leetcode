# [361. 轰炸敌人 (Bomb Enemy) 🔒](https://leetcode.cn/problems/bomb-enemy/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/bomb-enemy/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bomb-enemy/description/) | 源码：[JavaScript](./361%20Bomb%20Enemy.js) · [Go](./361%20Bomb%20Enemy.go) · [Rust](./361%20Bomb%20Enemy.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的矩阵 <code>grid</code> ，其中每个单元格都放置有一个字符：</p>

<ul>
	<li><code>'W'</code>&nbsp;表示一堵墙</li>
	<li><code>'E'</code>&nbsp;表示一个敌人</li>
	<li><code>'0'</code>（数字 0）表示一个空位</li>
</ul>

<p>返回你使用 <strong>一颗炸弹</strong> 可以击杀的最大敌人数目。你只能把炸弹放在一个空位里。</p>

<p>由于炸弹的威力不足以穿透墙体，炸弹只能击杀同一行和同一列没被墙体挡住的敌人。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/bomb1-grid.jpg" style="width: 600px; height: 187px;" />
<pre>
<strong>输入：</strong>grid = [["0","E","0","0"],["E","0","W","E"],["0","E","0","0"]]
<strong>输出：</strong>3
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/bomb2-grid.jpg" style="width: 500px; height: 194px;" />
<pre>
<strong>输入：</strong>grid = [["W","W","W"],["0","0","0"],["E","E","E"]]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>grid[i][j]</code> 可以是 <code>'W'</code>、<code>'E'</code> 或 <code>'0'</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 空格放炸弹，沿四向直到墙，求能炸到的敌人最多。每个空格四向扫描为 $O(mn(m+n))$。同一行（列）相邻空格共享墙之间的敌人计数。
>
> 对每行左右各扫一遍、每列上下各扫一遍，把墙段内的敌人累加到格子上。空格上四向之和即炸杀数，取最大；无空格则为 $0$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A bomb on an empty cell kills enemies in four directions until a wall. Scanning from every empty cell is $O(mn(m+n))$. Cells in the same wall-bounded run share a count.
>
> Sweep each row both ways and each column both ways, adding enemies in the current run onto every cell. An empty cell’s four-way sum is the kill count; take the max, or $0$ if none.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符网格 grid"]) --> A["初始化列缓存 colHits 与行缓存 rowHits"]
    A --> B["逐格遍历 (i, j)"]
    B --> C{"在行首/列首或相邻墙 W?"}
    C -->|"是"| D["分别沿行向右、沿列向下重算至墙的敌人数"]
    C -->|"否"| E{"当前格为空地 0?"}
    D --> E
    E -->|"是"| F["用 rowHits + colHits[j] 更新最大击杀数"]
    E -->|"否"| B
    F --> Z(["遍历结束返回最大炸敌数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[361 Bomb Enemy.js](./361%20Bomb%20Enemy.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bomb-enemy/description/
 */

/**
 * @param {character[][]} grid
 * @return {number}
 */
var maxKilledEnemies = function(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const colHits = new Array(cols).fill(0);
  let rowHits = 0;
  let result = 0;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (j === 0 || grid[i][j-1] === 'W') {
        rowHits = 0;
        for (let k = j; k < cols && grid[i][k] !== 'W'; k++) {
          if (grid[i][k] === 'E') rowHits++;
        }
      }
      if (i === 0 || grid[i-1][j] === 'W') {
        colHits[j] = 0;
        for (let k = i; k < rows && grid[k][j] !== 'W'; k++) {
          if (grid[k][j] === 'E') colHits[j]++;
        }
      }
      if (grid[i][j] === '0') {
        result = Math.max(result, rowHits + colHits[j]);
      }
    }
  }

  return result;
};
```

### Go

> 源码：[361 Bomb Enemy.go](./361%20Bomb%20Enemy.go)

```go
// @desc see:https://leetcode.com/problems/bomb-enemy/description/

func maxKilledEnemies(grid [][]byte) int {
	m, n := len(grid), len(grid[0])
	g := make([][]int, m)
	for i := range g {
		g[i] = make([]int, n)
	}
	for i := 0; i < m; i++ {
		t := 0
		for j := 0; j < n; j++ {
			if grid[i][j] == 'W' {
				t = 0
			} else if grid[i][j] == 'E' {
				t++
			}
			g[i][j] += t
		}
		t = 0
		for j := n - 1; j >= 0; j-- {
			if grid[i][j] == 'W' {
				t = 0
			} else if grid[i][j] == 'E' {
				t++
			}
			g[i][j] += t
		}
	}
	for j := 0; j < n; j++ {
		t := 0
		for i := 0; i < m; i++ {
			if grid[i][j] == 'W' {
				t = 0
			} else if grid[i][j] == 'E' {
				t++
			}
			g[i][j] += t
		}
		t = 0
		for i := m - 1; i >= 0; i-- {
			if grid[i][j] == 'W' {
				t = 0
			} else if grid[i][j] == 'E' {
				t++
			}
			g[i][j] += t
		}
	}
	ans := 0
	for i, row := range grid {
		for j, v := range row {
			if v == '0' && ans < g[i][j] {
				ans = g[i][j]
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[361 Bomb Enemy.rs](./361%20Bomb%20Enemy.rs)

```rust
// @desc see:https://leetcode.com/problems/bomb-enemy/description/

impl Solution {
    pub fn max_killed_enemies(grid: Vec<Vec<char>>) -> i32 {
        let n = grid.len();
        if n == 0 {
            return 0;
        }
        let m = grid[0].len();
        let mut left = vec![vec![0; m]; n];
        let mut top = vec![vec![0; m]; n];
        let mut bottom = vec![vec![0; m]; n];
        let mut right = vec![vec![0; m]; n];
        for i in 0..n {
            for j in 0..m {
                match grid[i][j] {
                    'E' => {
                        top[i][j] = if i > 0 { top[i - 1][j] } else { 0 } + 1;
                        left[i][j] = if j > 0 { left[i][j - 1] } else { 0 } + 1;
                    }
                    'W' => {
                        top[i][j] = 0;
                        left[i][j] = 0;
                    }
                    _ => {
                        top[i][j] = if i > 0 { top[i - 1][j] } else { 0 };
                        left[i][j] = if j > 0 { left[i][j - 1] } else { 0 };
                    }
                }
            }
        }
        for i in (0..n).rev() {
            for j in (0..m).rev() {
                match grid[i][j] {
                    'E' => {
                        bottom[i][j] = if i + 1 < n { bottom[i + 1][j] } else { 0 } + 1;
                        right[i][j] = if j + 1 < m { right[i][j + 1] } else { 0 } + 1;
                    }
                    'W' => {
                        bottom[i][j] = 0;
                        right[i][j] = 0;
                    }
                    _ => {
                        bottom[i][j] = if i + 1 < n { bottom[i + 1][j] } else { 0 };
                        right[i][j] = if j + 1 < m { right[i][j + 1] } else { 0 };
                    }
                }
            }
        }
        let mut res = 0;
        for i in 0..n {
            for j in 0..m {
                if grid[i][j] == '0' {
                    res = res.max(top[i][j] + left[i][j] + bottom[i][j] + right[i][j]);
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #361](https://leetcode.cn/problems/bomb-enemy/description/) · [LeetCode #361](https://leetcode.com/problems/bomb-enemy/description/)。
