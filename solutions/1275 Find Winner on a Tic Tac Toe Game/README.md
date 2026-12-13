# [1275. 找出井字棋的获胜者 (Find Winner on a Tic Tac Toe Game)](https://leetcode.cn/problems/find-winner-on-a-tic-tac-toe-game/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-winner-on-a-tic-tac-toe-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-winner-on-a-tic-tac-toe-game/description/) · [源码文件](./1275%20Find%20Winner%20on%20a%20Tic%20Tac%20Toe%20Game.js)

## 题目描述

<p><strong>井字棋&nbsp;</strong>是由两个玩家<i>&nbsp;</i><code>A</code>&nbsp;和&nbsp;<code>B</code>&nbsp;在&nbsp;<code>3 x 3</code>&nbsp;的棋盘上进行的游戏。井字棋游戏的规则如下：</p>

<ul>
	<li>玩家轮流将棋子放在空方格 (<code>' '</code>) 上。</li>
	<li>第一个玩家 <code>A</code> 总是用&nbsp;<code>'X'</code> 作为棋子，而第二个玩家 <code>B</code> 总是用 <code>'O'</code> 作为棋子。</li>
	<li><code>'X'</code> 和 <code>'O'</code> 只能放在空方格中，而不能放在已经被占用的方格上。</li>
	<li>只要有 <strong>3</strong> 个相同的（非空）棋子排成一条直线（行、列、对角线）时，游戏结束。</li>
	<li>如果所有方块都放满棋子（不为空），游戏也会结束。</li>
	<li>游戏结束后，棋子无法再进行任何移动。</li>
</ul>

<p>给你一个数组 <code>moves</code>，其中 <code>moves[i] = [row<sub>i</sub>, col<sub>i</sub>]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;次移动在&nbsp;<code>grid[row<sub>i</sub>][col<sub>i</sub>]</code>。如果游戏存在获胜者（<code>A</code> 或 <code>B</code>），就返回该游戏的获胜者；如果游戏以平局结束，则返回 <code>"Draw"</code>；如果仍会有行动（游戏未结束），则返回 <code>"Pending"</code>。</p>

<p>你可以假设&nbsp;<code>moves</code>&nbsp;都 <strong>有效</strong>（遵循 <strong>井字棋</strong> 规则），网格最初是空的，<code>A</code> 将先行动。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/xo1-grid.jpg" style="width: 244px; height: 245px;" />
<pre>
<strong>输入：</strong>moves = [[0,0],[2,0],[1,1],[2,1],[2,2]]
<strong>输出：</strong>"A"
<strong>解释：</strong>"A" 获胜，他总是先走。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/xo2-grid.jpg" style="width: 244px; height: 245px;" />
<pre>
<strong>输入：</strong>moves = [[0,0],[1,1],[0,1],[0,2],[1,0],[2,0]]
<strong>输出：</strong>"B"
<strong>解释：</strong>"B" 获胜。
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/xo3-grid.jpg" style="width: 244px; height: 245px;" />
<pre>
<strong>输入：</strong>moves = [[0,0],[1,1],[2,0],[1,0],[1,2],[2,1],[0,1],[0,2],[2,2]]
<strong>输出：</strong>"Draw"
<strong>解释：</strong>由于没有办法再行动，游戏以平局结束。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= moves.length &lt;= 9</code></li>
	<li><code>moves[i].length == 2</code></li>
	<li><code>0 &lt;= moves[i][j] &lt;= 2</code></li>
	<li><code>moves</code>&nbsp;里没有重复的元素。</li>
	<li><code>moves</code> 遵循井字棋的规则。</li>
</ul>

## 解题思路（中文）

### 方法一：判断最后一个落棋的人能否获胜

> **思考**
>
> $\textit{moves}$ 合法且某人获胜后不会再下，故只需检查最后落子方是否已连成三。从后向前隔步取该方棋子，累计行、列、对角次数，达到 $3$ 即胜。否则满 $9$ 步为平局，未满则未结束。

由于 $\textit{moves}$ 都有效，也即是说，不存在某个人获胜后，其他人仍然落棋的情况。因此，只需判断最后一个落棋的人能否获胜即可。

我们用一个长度为 $8$ 的数组 $\textit{cnt}$ 记录行、列以及对角线的落棋次数。其中 $\textit{cnt}[0, 1, 2]$ 分别表示第 $0, 1, 2$ 行的落棋次数，而 $\textit{cnt}[3, 4, 5]$ 分别表示第 $0, 1, 2$ 列的落棋次数，另外 $\textit{cnt}[6]$ 和 $\textit{cnt}[7]$ 分别表示两条对角线的落棋次数。落棋过程中，如果某个人在某一行、列或对角线上落棋次数达到 $3$ 次，则该人获胜。

如果最后一个落棋的人没有获胜，那么我们判断棋盘是否已满，如果已满，则平局；否则，游戏尚未结束。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{moves}$ 的长度。

## Solution Explanation (English)

### Solution 1: Determine if the last player to move can win

> **Thinking**
>
> Moves are legal and play stops at a win, so we only test whether the last player already has three in a row. Walking backward every other move, we tally that player's rows, columns, and diagonals; a $3$ is a win. Otherwise nine moves is a draw, fewer is pending.

Since all `moves` are valid, that is, there is no situation where a person continues to play after someone has won. Therefore, we only need to determine whether the last player to move can win.

We use an array $\textit{cnt}$ of length $8$ to record the number of moves in rows, columns, and diagonals. Where $\textit{cnt}[0, 1, 2]$ represent the number of moves in the $0, 1, 2$ rows respectively, and $\textit{cnt}[3, 4, 5]$ represent the number of moves in the $0, 1, 2$ columns respectively. Additionally, $\textit{cnt}[6]$ and $\textit{cnt}[7]$ represent the number of moves on the two diagonals respectively. During the game, if a player makes $3$ moves in a row, column, or diagonal, that player wins.

If the last player to move does not win, then we determine whether the board is full. If it is full, it is a draw; otherwise, the game is not over yet.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{moves}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入棋步数组 moves"]) --> A["取最后落子方, 初始化 8 维计数 cnt"]
    A --> B["从末尾隔步回溯该方落子 (i, j)"]
    B --> C["累加对应行、列及主副对角线计数"]
    C --> D{"任一方向计数达到 3?"}
    D -->|"是"| E(["返回 A 或 B 获胜"])
    D -->|"否"| F{"总步数已满 9?"}
    F -->|"是"| G(["返回 Draw"])
    F -->|"否"| H(["返回 Pending"])
```

## 代码实现 / Implementation

> 源码：[1275 Find Winner on a Tic Tac Toe Game.js](./1275%20Find%20Winner%20on%20a%20Tic%20Tac%20Toe%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-winner-on-a-tic-tac-toe-game/description/
 */

/**
 * @param {number[][]} moves
 * @return {string}
 */
function tictactoe(moves) {
    const n = moves.length;
    const cnt = new Array(8).fill(0);
    for(let k = n - 1; k >= 0; k -= 2){
        const [i, j] = moves[k];
        cnt[i]++;
        cnt[j + 3]++;
        if (i == j) {
            cnt[6]++;
        }
        if (i + j == 2) {
            cnt[7]++;
        }
        if (cnt[i] == 3 || cnt[j + 3] == 3 || cnt[6] == 3 || cnt[7] == 3) {
            return k % 2 == 0 ? 'A' : 'B';
        }
    }
    return n == 9 ? 'Draw' : 'Pending';
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1275](https://leetcode.cn/problems/find-winner-on-a-tic-tac-toe-game/description/) · [LeetCode #1275](https://leetcode.com/problems/find-winner-on-a-tic-tac-toe-game/description/)。
