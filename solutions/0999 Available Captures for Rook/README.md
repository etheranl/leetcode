# [999. 可以被一步捕获的棋子数 (Available Captures for Rook)](https://leetcode.cn/problems/available-captures-for-rook/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/available-captures-for-rook/description/) · [LeetCode 英文题面](https://leetcode.com/problems/available-captures-for-rook/description/) | 源码：[JavaScript](./999%20Available%20Captures%20for%20Rook.js) · [Go](./999%20Available%20Captures%20for%20Rook.go) · [Rust](./999%20Available%20Captures%20for%20Rook.rs)

## 题目描述

<p>给定一个&nbsp;<code>8 x 8</code> 的棋盘，<strong>只有一个</strong> 白色的车，用字符 <code>'R'</code> 表示。棋盘上还可能存在白色的象&nbsp;<code>'B'</code>&nbsp;以及黑色的卒&nbsp;<code>'p'</code>。空方块用字符 <code>'.'</code>&nbsp;表示。</p>

<p>车可以按水平或竖直方向（上，下，左，右）移动任意个方格直到它遇到另一个棋子或棋盘的边界。如果它能够在一次移动中移动到棋子的方格，则能够 <strong>吃掉</strong> 棋子。</p>

<p>注意：车不能穿过其它棋子，比如象和卒。这意味着如果有其它棋子挡住了路径，车就不能够吃掉棋子。</p>

<p>返回白车 <strong>攻击</strong>&nbsp;范围内 <strong>兵的数量</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1253_example_1_improved.png" style="height: 305px; width: 300px;" /></p>

<pre>
<strong>输入：</strong>[[".",".",".",".",".",".",".","."],[".",".",".","p",".",".",".","."],[".",".",".","R",".",".",".","p"],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".","p",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."]]
<strong>输出：</strong>3
<strong>解释：
</strong>在本例中，车能够吃掉所有的卒。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/1253_example_2_improved.png" style="height: 306px; width: 300px;" /></p>

<pre>
<strong>输入：</strong>[[".",".",".",".",".",".",".","."],[".","p","p","p","p","p",".","."],[".","p","p","B","p","p",".","."],[".","p","B","R","B","p",".","."],[".","p","p","B","p","p",".","."],[".","p","p","p","p","p",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."]]
<strong>输出：</strong>0
<strong>解释：
</strong>象阻止了车吃掉任何卒。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/1253_example_3_improved.png" style="height: 305px; width: 300px;" /></p>

<pre>
<strong>输入：</strong>[[".",".",".",".",".",".",".","."],[".",".",".","p",".",".",".","."],[".",".",".","p",".",".",".","."],["p","p",".","R",".","p","B","."],[".",".",".",".",".",".",".","."],[".",".",".","B",".",".",".","."],[".",".",".","p",".",".",".","."],[".",".",".",".",".",".",".","."]]
<strong>输出：</strong>3
<strong>解释： </strong>
车可以吃掉位置 b5，d6 和 f5 的卒。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>board.length == 8</code></li>
	<li><code>board[i].length == 8</code></li>
	<li><code>board[i][j]</code> 可以是&nbsp;<code>'R'</code>，<code>'.'</code>，<code>'B'</code>&nbsp;或&nbsp;<code>'p'</code></li>
	<li>只有一个格子上存在&nbsp;<code>board[i][j] == 'R'</code></li>
</ol>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $8\times 8$ 棋盘上一辆车，沿直线吃卒、象挡路。先定位 `'R'`，再向四向走：遇象停止，遇卒计数并停止该方向。规模固定，模拟即可。

我们先遍历棋盘，找到车的位置 $(i, j)$，然后从 $(i, j)$ 出发，向上下左右四个方向遍历：

- 如果不是边界且不是象，则继续向前走；
- 如果是卒，则答案加一，并停止该方向的遍历。

遍历完四个方向后，即可得到答案。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是棋盘的行数和列数，本题中 $m = n = 8$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> One rook on an $8\times 8$ board captures pawns along a ray until a bishop blocks. Find `'R'`, then walk four directions: stop at a bishop, and on a pawn increment and stop that ray. The board is tiny, so simulation is enough.

We first traverse the board to find the position of the rook $(i, j)$. Then, starting from $(i, j)$, we traverse in four directions: up, down, left, and right.

- If it is not the boundary and not a bishop, continue moving forward.
- If it is a pawn, increment the answer by one and stop traversing in that direction.

After traversing in all four directions, we get the answer.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the board, respectively. In this problem, $m = n = 8$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 8x8 棋盘 board"]) --> A["双重循环定位车 R 的坐标 (i, j)"]
    A --> B["依次向四个方向直线前进"]
    B --> C{"越界或遇到象 B?"}
    C -->|"是"| D["停止当前方向"]
    C -->|"否"| E{"遇到卒 p?"}
    E -->|"是"| F["ans++ 并停止当前方向"]
    E -->|"否"| B
    D --> Z(["四向结束后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[999 Available Captures for Rook.js](./999%20Available%20Captures%20for%20Rook.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/available-captures-for-rook/description/
 */

/**
 * @param {character[][]} board
 * @return {number}
 */
function numRookCaptures(board) {
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const n = board.length;
    for(let i = 0; i < n; i++){
        for(let j = 0; j < n; j++){
            if (board[i][j] === 'R') {
                let ans = 0;
                for(let k = 0; k < 4; k++){
                    let [x, y] = [
                        i + dirs[k],
                        j + dirs[k + 1]
                    ];
                    while(x >= 0 && x < n && y >= 0 && y < n && board[x][y] !== 'B'){
                        if (board[x][y] === 'p') {
                            ans++;
                            break;
                        }
                        x += dirs[k];
                        y += dirs[k + 1];
                    }
                }
                return ans;
            }
        }
    }
    return 0;
}
```

### Go

> 源码：[999 Available Captures for Rook.go](./999%20Available%20Captures%20for%20Rook.go)

```go
// @desc see:https://leetcode.com/problems/available-captures-for-rook/description/

func numRookCaptures(board [][]byte) (ans int) {
    dirs := []int{-1, 0, 1, 0, -1}
    n := len(board)
    for i := 0; i < n; i++ {
        for j := 0; j < n; j++ {
            if board[i][j] == 'R' {
                for k := 0; k < 4; k++ {
                    x, y := i + dirs[k], j + dirs[k+1]
                    for x >= 0 && x < n && y >= 0 && y < n && board[x][y] != 'B' {
                        if board[x][y] == 'p' {
                            ans++
                            break
                        }
                        x += dirs[k]
                        y += dirs[k+1]
                    }
                }
                return
            }
        }
    }
    return
}
```

### Rust

> 源码：[999 Available Captures for Rook.rs](./999%20Available%20Captures%20for%20Rook.rs)

```rust
// @desc see:https://leetcode.com/problems/available-captures-for-rook/description/

impl Solution {
    pub fn num_rook_captures(board: Vec<Vec<char>>) -> i32 {
        let dirs = [-1, 0, 1, 0, -1];
        let n = board.len();
        for i in 0..n {
            for j in 0..n {
                if board[i][j] == 'R' {
                    let mut ans = 0;
                    for k in 0..4 {
                        let mut x = i as i32 + dirs[k];
                        let mut y = j as i32 + dirs[k + 1];
                        while x >= 0
                            && x < n as i32
                            && y >= 0
                            && y < n as i32
                            && board[x as usize][y as usize] != 'B'
                        {
                            if board[x as usize][y as usize] == 'p' {
                                ans += 1;
                                break;
                            }
                            x += dirs[k];
                            y += dirs[k + 1];
                        }
                    }
                    return ans;
                }
            }
        }
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #999](https://leetcode.cn/problems/available-captures-for-rook/description/) · [LeetCode #999](https://leetcode.com/problems/available-captures-for-rook/description/)。
