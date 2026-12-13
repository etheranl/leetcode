# [1284. 转化为全零矩阵的最少反转次数 (Minimum Number of Flips to Convert Binary Matrix to Zero Matrix)](https://leetcode.cn/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`广度优先搜索`、`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/description/) | 源码：[JavaScript](./1284%20Minimum%20Number%20of%20Flips%20to%20Convert%20Binary%20Matrix%20to%20Zero%20Matrix.js) · [Go](./1284%20Minimum%20Number%20of%20Flips%20to%20Convert%20Binary%20Matrix%20to%20Zero%20Matrix.go) · [Rust](./1284%20Minimum%20Number%20of%20Flips%20to%20Convert%20Binary%20Matrix%20to%20Zero%20Matrix.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的二进制矩阵&nbsp;<code>mat</code>。每一步，你可以选择一个单元格并将它反转（反转表示 <code>0</code> 变 <code>1</code> ，<code>1</code> 变 <code>0</code> ）。如果存在和它相邻的单元格，那么这些相邻的单元格也会被反转。相邻的两个单元格共享同一条边。</p>

<p>请你返回将矩阵&nbsp;<code>mat</code> 转化为全零矩阵的<em>最少反转次数</em>，如果无法转化为全零矩阵，请返回&nbsp;<code>-1</code>&nbsp;。</p>

<p><strong>二进制矩阵</strong>&nbsp;的每一个格子要么是 <code>0</code> 要么是 <code>1</code> 。</p>

<p><strong>全零矩阵</strong>&nbsp;是所有格子都为 <code>0</code> 的矩阵。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<p><img alt="" src="./images/matrix.png" /></p>

<pre>
<strong>输入：</strong>mat = [[0,0],[0,1]]
<strong>输出：</strong>3
<strong>解释：</strong>一个可能的解是反转 (1, 0)，然后 (0, 1) ，最后是 (1, 1) 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>mat = [[0]]
<strong>输出：</strong>0
<strong>解释：</strong>给出的矩阵是全零矩阵，所以你不需要改变它。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>mat = [[1,0,0],[1,0,0]]
<strong>输出：</strong>-1
<strong>解释：</strong>该矩阵无法转变成全零矩阵
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m ==&nbsp;mat.length</code></li>
	<li><code>n ==&nbsp;mat[0].length</code></li>
	<li><code>1 &lt;= m&nbsp;&lt;= 3</code></li>
	<li><code>1 &lt;= n&nbsp;&lt;= 3</code></li>
	<li><code>mat[i][j]</code>&nbsp;是 0 或 1 。</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + BFS

> **思考**
>
> 翻转一格会连带四邻， $m,n \le 3$，全部状态不超过 $2^9$。求最少翻转次数即最短路。把矩阵压成整数，每次枚举翻转位置并异或自身与邻居，BFS 到 $0$ 的层数即答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Flipping a cell also flips its neighbors. $m,n \le 3$, so there are at most $2^9$ states. Fewest flips is a shortest path. Pack the matrix into an integer; each move XORs a cell and its neighbors. The BFS layer that reaches $0$ is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0/1 矩阵 mat"]) --> A["将矩阵行优先压成整数状态 start"]
    A --> B["队列入队 (start, 0) 并记入集合 seen"]
    B --> C{"队列非空?"}
    C -->|"否"| Z(["返回 -1"])
    C -->|"是"| D{"出队状态 mask = 0?"}
    D -->|"是"| E(["返回步数 step"])
    D -->|"否"| F["枚举翻转位置, 异或自身及四邻掩码入队"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1284 Minimum Number of Flips to Convert Binary Matrix to Zero Matrix.js](./1284%20Minimum%20Number%20of%20Flips%20to%20Convert%20Binary%20Matrix%20to%20Zero%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/description/
 */

/**
 * @param {number[][]} mat
 * @return {number}
 */
var minFlips = function(mat) {
  const rows = mat.length;
  const cols = mat[0].length;
  const target = 0;
  const start = mat.flat().reduce((acc, val, idx) => acc | (val << idx), 0);
  const queue = [[start, 0]];
  const seen = new Set([start]);
  const directions = [[0, 0], [0, 1], [0, -1], [1, 0], [-1, 0]];

  while (queue.length) {
    const [state, steps] = queue.shift();

    if (state === target) return steps;

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        let nextState = state;
        for (const [di, dj] of directions) {
          const ni = i + di;
          const nj = j + dj;
          if (ni >= 0 && ni < rows && nj >= 0 && nj < cols) {
            const pos = ni * cols + nj;
            nextState ^= (1 << pos);
          }
        }
        if (!seen.has(nextState)) {
          seen.add(nextState);
          queue.push([nextState, steps + 1]);
        }
      }
    }
  }

  return -1;
};
```

### Go

> 源码：[1284 Minimum Number of Flips to Convert Binary Matrix to Zero Matrix.go](./1284%20Minimum%20Number%20of%20Flips%20to%20Convert%20Binary%20Matrix%20to%20Zero%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/description/

func minFlips(mat [][]int) int {
	m, n := len(mat), len(mat[0])
	state := 0
	for i, row := range mat {
		for j, v := range row {
			if v == 1 {
				state |= 1 << (i*n + j)
			}
		}
	}
	q := []int{state}
	vis := map[int]bool{state: true}
	ans := 0
	dirs := []int{0, -1, 0, 1, 0, 0}
	for len(q) > 0 {
		for t := len(q); t > 0; t-- {
			state = q[0]
			if state == 0 {
				return ans
			}
			q = q[1:]
			for i := 0; i < m; i++ {
				for j := 0; j < n; j++ {
					nxt := state
					for k := 0; k < 5; k++ {
						x, y := i+dirs[k], j+dirs[k+1]
						if x < 0 || x >= m || y < 0 || y >= n {
							continue
						}
						if (nxt & (1 << (x*n + y))) != 0 {
							nxt -= 1 << (x*n + y)
						} else {
							nxt |= 1 << (x*n + y)
						}
					}
					if !vis[nxt] {
						vis[nxt] = true
						q = append(q, nxt)
					}
				}
			}
		}
		ans++
	}
	return -1
}
```

### Rust

> 源码：[1284 Minimum Number of Flips to Convert Binary Matrix to Zero Matrix.rs](./1284%20Minimum%20Number%20of%20Flips%20to%20Convert%20Binary%20Matrix%20to%20Zero%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/description/

use std::collections::VecDeque;

impl Solution {
    pub fn min_flips(mat: Vec<Vec<i32>>) -> i32 {
        const FLIPS: [[u16; 3]; 3] = [
            [0b0_0000_1011, 0b0_0001_0111, 0b0_0010_0110],
            [0b0_0101_1001, 0b0_1011_1010, 0b1_0011_0100],
            [0b0_1100_1000, 0b1_1101_0000, 0b1_1010_0000],
        ];

        let mut mask = 0_u16;
        let mut state = 0_u16;
        let mut flips = [0; 9];
        let mut flips_length = 0;

        for (y, (row, row_flips)) in mat.iter().zip(FLIPS).enumerate() {
            for (x, (&value, flip)) in row.iter().zip(row_flips).enumerate() {
                let i = 3 * y + x;

                mask |= 1 << i;
                state |= u16::from(value != 0) << i;
                flips[flips_length] = flip;
                flips_length += 1;
            }
        }

        let flips = &flips[..flips_length];
        let mut result = 0;

        if state != 0 {
            let mut queue = VecDeque::from([state]);
            let mut visited = [false; 512];

            visited[usize::from(state)] = true;

            loop {
                result += 1;

                for _ in 0..queue.len() {
                    let state = queue.pop_front().unwrap();

                    for &flip in flips {
                        let next = state ^ flip;

                        if next & mask == 0 {
                            return result;
                        }

                        if let visited @ false = &mut visited[usize::from(next)] {
                            *visited = true;

                            queue.push_back(next);
                        }
                    }
                }

                if queue.is_empty() {
                    return -1;
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1284](https://leetcode.cn/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/description/) · [LeetCode #1284](https://leetcode.com/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/description/)。
