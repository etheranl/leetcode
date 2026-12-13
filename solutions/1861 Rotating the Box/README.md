# [1861. 旋转盒子 (Rotating the Box)](https://leetcode.cn/problems/rotating-the-box/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/rotating-the-box/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rotating-the-box/description/) | 源码：[JavaScript](./1861%20Rotating%20the%20Box.js) · [Go](./1861%20Rotating%20the%20Box.go) · [Rust](./1861%20Rotating%20the%20Box.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的字符矩阵&nbsp;<code>boxGrid</code>&nbsp;，它表示一个箱子的侧视图。箱子的每一个格子可能为：</p>

<ul>
	<li><code>'#'</code>&nbsp;表示石头</li>
	<li><code>'*'</code>&nbsp;表示固定的障碍物</li>
	<li><code>'.'</code>&nbsp;表示空位置</li>
</ul>

<p>这个箱子被 <strong>顺时针旋转 90 度</strong>&nbsp;，由于重力原因，部分石头的位置会发生改变。每个石头会垂直掉落，直到它遇到障碍物，另一个石头或者箱子的底部。重力 <strong>不会</strong>&nbsp;影响障碍物的位置，同时箱子旋转不会产生<strong>惯性</strong>&nbsp;，也就是说石头的水平位置不会发生改变。</p>

<p>题目保证初始时&nbsp;<code>boxGrid</code>&nbsp;中的石头要么在一个障碍物上，要么在另一个石头上，要么在箱子的底部。</p>

<p>请你返回一个<em>&nbsp;</em><code>n x m</code>&nbsp;的矩阵，表示按照上述旋转后，箱子内的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/rotatingtheboxleetcodewithstones.png" style="width: 300px; height: 150px;" /></p>

<pre>
<b>输入：</b>box = [["#",".","#"]]
<b>输出：</b>[["."],
&nbsp;     ["#"],
&nbsp;     ["#"]]
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/rotatingtheboxleetcode2withstones.png" style="width: 375px; height: 195px;" /></p>

<pre>
<b>输入：</b>box = [["#",".","*","."],
&nbsp;           ["#","#","*","."]]
<b>输出：</b>[["#","."],
&nbsp;     ["#","#"],
&nbsp;     ["*","*"],
&nbsp;     [".","."]]
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/rotatingtheboxleetcode3withstone.png" style="width: 400px; height: 218px;" /></p>

<pre>
<b>输入：</b>box = [["#","#","*",".","*","."],
&nbsp;           ["#","#","#","*",".","."],
&nbsp;           ["#","#","#",".","#","."]]
<b>输出：</b>[[".","#","#"],
&nbsp;     [".","#","#"],
&nbsp;     ["#","#","*"],
&nbsp;     ["#","*","."],
&nbsp;     ["#",".","*"],
&nbsp;     ["#",".","."]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == boxGrid.length</code></li>
	<li><code>n == boxGrid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>boxGrid[i][j]</code>&nbsp;只可能是&nbsp;<code>'#'</code>&nbsp;，<code>'*'</code>&nbsp;或者&nbsp;<code>'.'</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：队列模拟

> **思考**
>
> 先顺时针转 $90^\circ$，再让石头在重力下下落，障碍挡住下落。逐格模拟下落可能反复移动同一颗石头。
>
> 旋转后按列从底向上扫描：空位下标入队，遇石头则与队首空位交换，遇障碍清空队列。每格处理一次，石头落到它能到达的最低空位。

我们先将矩阵顺时针旋转 90 度，然后模拟每一列石头的下落过程。

具体地，我们使用一个队列 $q$ 来存储当前列中空位置的行号。遍历每一列，我们从下往上扫描，如果遇到一个石头，我们就将它掉落到 $q$ 中第一个空位置，并将这个空位置从 $q$ 中移除，由于当前位置变成了空位置，我们就将它的行号加入 $q$ 中；如果遇到一个障碍物，我们就清空 $q$，因为石头无法穿过障碍物；如果遇到一个空位置，我们就将它的行号加入 $q$ 中。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Queue Simulation

> **Thinking**
>
> Rotate $90^\circ$ clockwise, then let stones fall until they hit an obstacle or the floor. Moving each stone step by step can revisit the same cells.
>
> After the rotation, scan each column from the bottom: enqueue empty rows, swap a stone with the first empty slot, and clear the queue at an obstacle. Each cell is handled once and stones settle in the lowest reachable empties.

We first rotate the matrix 90 degrees clockwise, then simulate the falling process of stones in each column.

Specifically, we use a queue $q$ to store the row indices of empty positions in the current column. When traversing each column, we scan from bottom to top. If we encounter a stone, we drop it to the first empty position in $q$, remove that empty position from $q$, and add the current position's row index to $q$ since it becomes empty. If we encounter an obstacle, we clear $q$ because stones cannot pass through obstacles. If we encounter an empty position, we add its row index to $q$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["将矩阵 boxGrid 顺时针旋转 90°"]) --> A["按列从底向上扫描每一格"]
    A --> B{"当前格类型?"}
    B -->|"空位 '.'"| C["行号入空位队列 q"]
    B -->|"障碍 '*'"| D["清空队列 q"]
    B -->|"石头 '#' 且 q 非空"| E["石头落至队首空位, 当前行号入队 q"]
    C --> A
    D --> A
    E --> A
    A -->|"全部列完成"| Z(["返回旋转并下落后的矩阵"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1861 Rotating the Box.js](./1861%20Rotating%20the%20Box.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rotating-the-box/description/
 */

/**
 * @param {character[][]} boxGrid
 * @return {character[][]}
 */
function rotateTheBox(boxGrid) {
    const m = boxGrid.length;
    const n = boxGrid[0].length;
    const ans = Array.from({
        length: n
    }, ()=>Array(m));
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            ans[j][m - i - 1] = boxGrid[i][j];
        }
    }
    for(let j = 0; j < m; j++){
        const q = [];
        for(let i = n - 1; i >= 0; i--){
            if (ans[i][j] === '*') {
                q.length = 0;
            } else if (ans[i][j] === '.') {
                q.push(i);
            } else if (q.length > 0) {
                const t = q.shift();
                ans[t][j] = '#';
                ans[i][j] = '.';
                q.push(i);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1861 Rotating the Box.go](./1861%20Rotating%20the%20Box.go)

```go
// @desc see:https://leetcode.com/problems/rotating-the-box/description/

func rotateTheBox(boxGrid [][]byte) [][]byte {
	m, n := len(boxGrid), len(boxGrid[0])
	ans := make([][]byte, n)
	for i := range ans {
		ans[i] = make([]byte, m)
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			ans[j][m-i-1] = boxGrid[i][j]
		}
	}
	for j := 0; j < m; j++ {
		q := []int{}
		for i := n - 1; i >= 0; i-- {
			if ans[i][j] == '*' {
				q = []int{}
			} else if ans[i][j] == '.' {
				q = append(q, i)
			} else if len(q) > 0 {
				ans[q[0]][j] = '#'
				q = q[1:]
				ans[i][j] = '.'
				q = append(q, i)
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1861 Rotating the Box.rs](./1861%20Rotating%20the%20Box.rs)

```rust
// @desc see:https://leetcode.com/problems/rotating-the-box/description/

use std::collections::VecDeque;

impl Solution {
    pub fn rotate_the_box(box_grid: Vec<Vec<char>>) -> Vec<Vec<char>> {
        let m: usize = box_grid.len();
        let n: usize = box_grid[0].len();
        let mut ans: Vec<Vec<char>> = vec![vec![' '; m]; n];

        for i in 0..m {
            for j in 0..n {
                ans[j][m - i - 1] = box_grid[i][j];
            }
        }

        for j in 0..m {
            let mut q: VecDeque<usize> = VecDeque::new();
            for i in (0..n).rev() {
                if ans[i][j] == '*' {
                    q.clear();
                } else if ans[i][j] == '.' {
                    q.push_back(i);
                } else if !q.is_empty() {
                    let t = q.pop_front().unwrap();
                    ans[t][j] = '#';
                    ans[i][j] = '.';
                    q.push_back(i);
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
- 题目来源：[力扣中文 #1861](https://leetcode.cn/problems/rotating-the-box/description/) · [LeetCode #1861](https://leetcode.com/problems/rotating-the-box/description/)。
