# [723. 粉碎糖果 (Candy Crush) 🔒](https://leetcode.cn/problems/candy-crush/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/candy-crush/description/) · [LeetCode 英文题面](https://leetcode.com/problems/candy-crush/description/) | 源码：[JavaScript](./723%20Candy%20Crush.js) · [Go](./723%20Candy%20Crush.go) · [Rust](./723%20Candy%20Crush.rs)

## 题目描述

<p>这个问题是实现一个简单的消除算法。</p>

<p>给定一个&nbsp;<code>m x n</code>&nbsp;的二维整数数组 <code>board</code> 代表糖果所在的方格，不同的正整数 <code>board[i][j]</code> 代表不同种类的糖果，如果 <code>board[i][j] == 0</code> 代表&nbsp;<code>(i, j)</code> 这个位置是空的。</p>

<p>给定的方格是玩家移动后的游戏状态，现在需要你根据以下规则粉碎糖果，使得整个方格处于稳定状态并最终输出：</p>

<ul>
	<li>如果有三个及以上水平或者垂直相连的同种糖果，同一时间将它们粉碎，即将这些位置变成空的。</li>
	<li>在同时粉碎掉这些糖果之后，如果有一个空的位置上方还有糖果，那么上方的糖果就会下落直到碰到下方的糖果或者底部，这些糖果都是同时下落，也不会有新的糖果从顶部出现并落下来。</li>
	<li>通过前两步的操作，可能又会出现可以粉碎的糖果，请继续重复前面的操作。</li>
	<li>当不存在可以粉碎的糖果，也就是状态稳定之后，请输出最终的状态。</li>
</ul>

<p>你需要模拟上述规则并使整个方格达到稳定状态，并输出。</p>

<p>&nbsp;</p>

<p><strong>示例 1 :</strong></p>

<p><img src="./images/candy_crush_example_2.png" style="height: 411px; width: 600px;" /></p>

<pre>
<strong>输入: </strong>board = [[110,5,112,113,114],[210,211,5,213,214],[310,311,3,313,314],[410,411,412,5,414],[5,1,512,3,3],[610,4,1,613,614],[710,1,2,713,714],[810,1,2,1,1],[1,1,2,2,2],[4,1,4,4,1014]]
<strong>输出: </strong>[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[110,0,0,0,114],[210,0,0,0,214],[310,0,0,113,314],[410,0,0,213,414],[610,211,112,313,614],[710,311,412,613,714],[810,411,512,713,1014]]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> board = [[1,3,5,5,2],[3,4,3,3,1],[3,2,4,5,2],[2,4,4,5,5],[1,4,4,1,1]]
<strong>输出:</strong> [[1,3,0,0,0],[3,4,0,5,2],[3,2,0,3,1],[2,4,0,5,2],[1,4,3,1,1]]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == board.length</code></li>
	<li><code>n == board[i].length</code></li>
	<li><code>3 &lt;= m, n &lt;= 50</code></li>
	<li><code>1 &lt;= board[i][j] &lt;= 2000</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 要反复消除横竖连续三个及以上的相同糖果并下落，直到稳定。棋盘不大，直接按规则模拟是可行的。
>
> 若边消边落，后一次消除可能破坏前一次尚未结算的连通，题目要求同一时刻所有稳定的三连一起消去。因此先整盘标记，再统一下落。
>
> 用负数标记待消格（比较时取绝对值），一行一列扫长度为 $3$ 的窗口；若本轮有标记，则每列自底向上把正数落下、上空填零，并继续下一轮。

我们可以逐行和逐列遍历矩阵，找到连续三个相同的元素，将它们标记为负数。如果成功标记，我们需要将矩阵中的元素下移，直到没有元素可以下移为止。

时间复杂度 $O(m^2n^2)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Crush every run of three or more equal candies, drop, and repeat until stable. The board is small enough to simulate.
>
> Crushing immediately would disturb other runs that should vanish in the same step. The rule is: mark all current runs, then drop once.
>
> Mark doomed cells with a negative value (compare by absolute value) using length-$3$ windows on rows and columns. If anything was marked, pack positives downward in each column, fill zeros, and repeat.

We can traverse the matrix row by row and column by column to find three consecutive identical elements and mark them as negative numbers. If marking is successful, we need to move the elements in the matrix down until no elements can move down.

The time complexity is $O(m^2n^2)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入糖果矩阵 board"]) --> A["横竖扫描连续三个绝对值相等且非零的格子"]
    A --> B["将其标记为负数并记录本轮有消除"]
    B --> C{"本轮存在标记?"}
    C -->|"是"| D["每列自底向上下落正数糖果，上方空位填 0"]
    D --> A
    C -->|"否"| Z(["棋盘已稳定并返回 board"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[723 Candy Crush.js](./723%20Candy%20Crush.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/candy-crush/description/
 */

function candyCrush(board) {
    const m = board.length;
    const n = board[0].length;
    let run = true;
    while(run){
        run = false;
        for(let i = 0; i < m; i++){
            for(let j = 2; j < n; j++){
                if (board[i][j] !== 0 && Math.abs(board[i][j]) === Math.abs(board[i][j - 1]) && Math.abs(board[i][j]) === Math.abs(board[i][j - 2])) {
                    run = true;
                    const val = Math.abs(board[i][j]);
                    board[i][j] = board[i][j - 1] = board[i][j - 2] = -val;
                }
            }
        }
        for(let j = 0; j < n; j++){
            for(let i = 2; i < m; i++){
                if (board[i][j] !== 0 && Math.abs(board[i][j]) === Math.abs(board[i - 1][j]) && Math.abs(board[i][j]) === Math.abs(board[i - 2][j])) {
                    run = true;
                    const val = Math.abs(board[i][j]);
                    board[i][j] = board[i - 1][j] = board[i - 2][j] = -val;
                }
            }
        }
        if (run) {
            for(let j = 0; j < n; j++){
                let k = m - 1;
                for(let i = m - 1; i >= 0; i--){
                    if (board[i][j] > 0) {
                        board[k][j] = board[i][j];
                        k--;
                    }
                }
                while(k >= 0){
                    board[k][j] = 0;
                    k--;
                }
            }
        }
    }
    return board;
}
```

### Go

> 源码：[723 Candy Crush.go](./723%20Candy%20Crush.go)

```go
// @desc see:https://leetcode.com/problems/candy-crush/description/

func candyCrush(board [][]int) [][]int {
	m := len(board)
	n := len(board[0])
	run := true

	for run {
		run = false
		for i := 0; i < m; i++ {
			for j := 2; j < n; j++ {
				if board[i][j] != 0 && abs(board[i][j]) == abs(board[i][j-1]) && abs(board[i][j]) == abs(board[i][j-2]) {
					run = true
					val := abs(board[i][j])
					board[i][j] = -val
					board[i][j-1] = -val
					board[i][j-2] = -val
				}
			}
		}
		for j := 0; j < n; j++ {
			for i := 2; i < m; i++ {
				if board[i][j] != 0 && abs(board[i][j]) == abs(board[i-1][j]) && abs(board[i][j]) == abs(board[i-2][j]) {
					run = true
					val := abs(board[i][j])
					board[i][j] = -val
					board[i-1][j] = -val
					board[i-2][j] = -val
				}
			}
		}
		if run {
			for j := 0; j < n; j++ {
				k := m - 1
				for i := m - 1; i >= 0; i-- {
					if board[i][j] > 0 {
						board[k][j] = board[i][j]
						k--
					}
				}
				for k >= 0 {
					board[k][j] = 0
					k--
				}
			}
		}
	}

	return board
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[723 Candy Crush.rs](./723%20Candy%20Crush.rs)

```rust
// @desc see:https://leetcode.com/problems/candy-crush/description/

impl Solution {
    pub fn candy_crush(mut board: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let n = board.len();
        let m = board[0].len();
        let mut found = true;
        let mut marked = vec![vec![false; m]; n];
        while found {
            found = false;
            for i in 0..n {
                for j in 0..m {
                    let val = board[i][j];
                    if val == 0 {
                        continue;
                    }
                    if j + 2 < m && board[i][j + 1] == val && board[i][j + 2] == val {
                        found = true;
                        let mut k = j;
                        while k < m && board[i][k] == val {
                            marked[i][k] = true;
                            k += 1;
                        }
                    }
                    if i + 2 < n && board[i + 1][j] == val && board[i + 2][j] == val {
                        found = true;
                        let mut k = i;
                        while k < n && board[k][j] == val {
                            marked[k][j] = true;
                            k += 1;
                        }
                    }
                }
            }

            for i in 0..n {
                for j in 0..m {
                    if marked[i][j] {
                        marked[i][j] = false;
                        board[i][j] = 0;
                    }
                }
            }
            for j in 0..m {
                let mut k = n;
                for i in (0..n).rev() {
                    if board[i][j] > 0 {
                        let val = board[i][j];
                        board[i][j] = 0;
                        board[k - 1][j] = val;
                        k -= 1;
                    }
                }
            }
        }
        board
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #723](https://leetcode.cn/problems/candy-crush/description/) · [LeetCode #723](https://leetcode.com/problems/candy-crush/description/)。
