# [488. 祖玛游戏 (Zuma Game)](https://leetcode.cn/problems/zuma-game/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`广度优先搜索`、`记忆化`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/zuma-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/zuma-game/description/) · [源码文件](./488%20Zuma%20Game.js)

## 题目描述

<p>你正在参与祖玛游戏的一个变种。</p>

<p>在这个祖玛游戏变体中，桌面上有 <strong>一排</strong> 彩球，每个球的颜色可能是：红色 <code>'R'</code>、黄色 <code>'Y'</code>、蓝色 <code>'B'</code>、绿色 <code>'G'</code> 或白色 <code>'W'</code> 。你的手中也有一些彩球。</p>

<p>你的目标是 <strong>清空</strong> 桌面上所有的球。每一回合：</p>

<ul>
	<li>从你手上的彩球中选出 <strong>任意一颗</strong> ，然后将其插入桌面上那一排球中：两球之间或这一排球的任一端。</li>
	<li>接着，如果有出现 <strong>三个或者三个以上</strong> 且 <strong>颜色相同</strong> 的球相连的话，就把它们移除掉。
	<ul>
		<li>如果这种移除操作同样导致出现三个或者三个以上且颜色相同的球相连，则可以继续移除这些球，直到不再满足移除条件。</li>
	</ul>
	</li>
	<li>如果桌面上所有球都被移除，则认为你赢得本场游戏。</li>
	<li>重复这个过程，直到你赢了游戏或者手中没有更多的球。</li>
</ul>

<p>给你一个字符串 <code>board</code> ，表示桌面上最开始的那排球。另给你一个字符串 <code>hand</code> ，表示手里的彩球。请你按上述操作步骤移除掉桌上所有球，计算并返回所需的 <strong>最少</strong> 球数。如果不能移除桌上所有的球，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>board = "WRRBBW", hand = "RB"
<strong>输出：</strong>-1
<strong>解释：</strong>无法移除桌面上的所有球。可以得到的最好局面是：
- 插入一个 'R' ，使桌面变为 WRR<em><strong>R</strong></em>BBW 。W<em><strong>RRR</strong></em>BBW -&gt; WBBW
- 插入一个 'B' ，使桌面变为 WBB<em><strong>B</strong></em>W 。W<em><strong>BBB</strong></em>W -&gt; WW
桌面上还剩着球，没有其他球可以插入。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>board = "WWRRBBWW", hand = "WRBRW"
<strong>输出：</strong>2
<strong>解释：</strong>要想清空桌面上的球，可以按下述步骤：
- 插入一个 'R' ，使桌面变为 WWRR<strong><em>R</em></strong>BBWW 。WW<em><strong>RRR</strong></em>BBWW -&gt; WWBBWW
- 插入一个 'B' ，使桌面变为 WWBB<em><strong>B</strong></em>WW 。WW<em><strong>BBB</strong></em>WW -&gt; <em><strong>WWWW</strong></em> -&gt; empty
只需从手中出 2 个球就可以清空桌面。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>board = "G", hand = "GGGGG"
<strong>输出：</strong>2
<strong>解释：</strong>要想清空桌面上的球，可以按下述步骤：
- 插入一个 'G' ，使桌面变为 G<em><strong>G</strong></em> 。
- 插入一个 'G' ，使桌面变为 GG<em><strong>G</strong></em> 。<em><strong>GGG</strong></em> -&gt; empty
只需从手中出 2 个球就可以清空桌面。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>board = "RBYYBBRRB", hand = "YRBGB"
<strong>输出：</strong>3
<strong>解释：</strong>要想清空桌面上的球，可以按下述步骤：
- 插入一个 'Y' ，使桌面变为 RBYY<em><strong>Y</strong></em>BBRRB 。RB<em><strong>YYY</strong></em>BBRRB -&gt; R<em><strong>BBB</strong></em>RRB -&gt; <em><strong>RRR</strong></em>B -&gt; B
- 插入一个 'B' ，使桌面变为 B<em><strong>B</strong></em> 。
- 插入一个 'B' ，使桌面变为 BB<em><strong>B</strong></em> 。<em><strong>BBB</strong></em> -&gt; empty
只需从手中出 3 个球就可以清空桌面。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= board.length &lt;= 16</code></li>
	<li><code>1 &lt;= hand.length &lt;= 5</code></li>
	<li><code>board</code> 和 <code>hand</code> 由字符 <code>'R'</code>、<code>'Y'</code>、<code>'B'</code>、<code>'G'</code> 和 <code>'W'</code> 组成</li>
	<li>桌面上一开始的球中，不会有三个及三个以上颜色相同且连着的球</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 手中的球插入棋盘，三颗及以上同色消去，求最少步数清空。插入位置与颜色的组合很多，但棋盘与手球都短。
>
> BFS：状态为当前棋盘与剩余手球。对每种手球、每个插入下标生成新串，用正则反复消去连续三段及以上。空棋盘时步数是已用球数。
>
> 手球按颜色去重再插入，避免同色球重复扩展。访问过的棋盘不再入队。需要继续消去是因为一次消除可能引发连锁。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Insert a ball from the hand so runs of three or more vanish; we want the fewest inserts that clear the board. Positions and colors branch a lot, but both the board and the hand are short.
>
> BFS on (board, remaining hand). For each distinct color and each index, insert, then repeatedly strip runs of length at least $3$ with a regex. An empty board yields the number of balls used.
>
> Trying each color once avoids expanding identical hands. A visited set of boards stops repeats. The strip loop is required because one collapse can chain.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入初始棋盘 board 与手球 hand"]) --> A["整理 hand 并以 (board, hand, 0) 启动 BFS"]
    A --> B["出队当前状态并枚举去重手球与所有可插入位置"]
    B --> C["插入手球后循环消去所有长度 ≥ 3 的连续同色球"]
    C --> D{"消去后的棋盘为空?"}
    D -->|"是"| Z(["返回已使用手球数 steps + 1"])
    D -->|"否"| E["若新状态未访问过则加入 visited 并入队"]
    E --> B
    B -->|"队列空仍未清空"| F(["返回 -1"])
```

## 代码实现 / Implementation

> 源码：[488 Zuma Game.js](./488%20Zuma%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/zuma-game/description/
 */

/**
 * @param {string} board
 * @param {string} hand
 * @return {number}
 */
var findMinStep = function (board, hand) {
  const clean = (s) => {
    let prev;
    do {
      prev = s;
      s = s.replace(/(.)\1{2,}/g, '');
    } while (s !== prev);
    return s;
  };
  const sortedHand = hand.split('').sort().join('');
  const seen = new Set([board + '#' + sortedHand]);
  let queue = [[board, sortedHand]], steps = 0;
  while (queue.length) {
    steps++;
    const next = [];
    for (const [curBoard, curHand] of queue) {
      for (let i = 0; i <= curBoard.length; i++) {
        for (let j = 0; j < curHand.length; j++) {
          if (j > 0 && curHand[j] === curHand[j - 1]) continue;
          if (i > 0 && curBoard[i - 1] === curHand[j]) continue;
          const same = i < curBoard.length && curBoard[i] === curHand[j];
          const between = i > 0 && i < curBoard.length && curBoard[i - 1] === curBoard[i] && curBoard[i] !== curHand[j];
          if (!same && !between) continue;
          const newBoard = clean(curBoard.slice(0, i) + curHand[j] + curBoard.slice(i));
          if (!newBoard) return steps;
          const newHand = curHand.slice(0, j) + curHand.slice(j + 1), key = newBoard + '#' + newHand;
          if (seen.has(key)) continue;
          seen.add(key);
          next.push([newBoard, newHand]);
        }
      }
    }
    queue = next;
  }
  return -1;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #488](https://leetcode.cn/problems/zuma-game/description/) · [LeetCode #488](https://leetcode.com/problems/zuma-game/description/)。
