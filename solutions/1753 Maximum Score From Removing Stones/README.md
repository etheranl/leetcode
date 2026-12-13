# [1753. 移除石子的最大得分 (Maximum Score From Removing Stones)](https://leetcode.cn/problems/maximum-score-from-removing-stones/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-from-removing-stones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-from-removing-stones/description/) · [源码文件](./1753%20Maximum%20Score%20From%20Removing%20Stones.js)

## 题目描述

<p>你正在玩一个单人游戏，面前放置着大小分别为 <code>a</code>​​​​​​、<code>b</code> 和 <code>c</code>​​​​​​ 的 <strong>三堆</strong> 石子。</p>

<p>每回合你都要从两个 <strong>不同的非空堆</strong> 中取出一颗石子，并在得分上加 <code>1</code> 分。当存在 <strong>两个或更多</strong> 的空堆时，游戏停止。</p>

<p>给你三个整数 <code>a</code> 、<code>b</code> 和 <code>c</code> ，返回可以得到的 <strong>最大分数</strong> 。</p>
 

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>a = 2, b = 4, c = 6
<strong>输出：</strong>6
<strong>解释：</strong>石子起始状态是 (2, 4, 6) ，最优的一组操作是：
- 从第一和第三堆取，石子状态现在是 (1, 4, 5)
- 从第一和第三堆取，石子状态现在是 (0, 4, 4)
- 从第二和第三堆取，石子状态现在是 (0, 3, 3)
- 从第二和第三堆取，石子状态现在是 (0, 2, 2)
- 从第二和第三堆取，石子状态现在是 (0, 1, 1)
- 从第二和第三堆取，石子状态现在是 (0, 0, 0)
总分：6 分 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>a = 4, b = 4, c = 6
<strong>输出：</strong>7
<strong>解释：</strong>石子起始状态是 (4, 4, 6) ，最优的一组操作是：
- 从第一和第二堆取，石子状态现在是 (3, 3, 6)
- 从第一和第三堆取，石子状态现在是 (2, 3, 5)
- 从第一和第三堆取，石子状态现在是 (1, 3, 4)
- 从第一和第三堆取，石子状态现在是 (0, 3, 3)
- 从第二和第三堆取，石子状态现在是 (0, 2, 2)
- 从第二和第三堆取，石子状态现在是 (0, 1, 1)
- 从第二和第三堆取，石子状态现在是 (0, 0, 0)
总分：7 分 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>a = 1, b = 8, c = 8
<strong>输出：</strong>8
<strong>解释：</strong>最优的一组操作是连续从第二和第三堆取 8 回合，直到将它们取空。
注意，由于第二和第三堆已经空了，游戏结束，不能继续从第一堆中取石子。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= a, b, c <= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 模拟

> **思考**
>
> 每次从两堆非空堆各取一石。贪心总是削减当前最大的两堆，直到至少两堆为空。石子总数有限，模拟可行。
>
> 将三元组排序后反复减少后两堆并重新排序，计数即得分。

每次贪心地从最大的两堆石子中取石头，直到至少有两堆石子为空。

时间复杂度 $O(n)$。其中 $n$ 为石子总数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each move takes one stone from two nonempty piles. Always reducing the two current largest piles is optimal, and the total number of stones is small enough to simulate.
>
> Sort the triple, repeatedly decrement the two largest, and sort again; the number of moves is the score.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三堆石子 a, b, c"]) --> A["放入数组 piles 并降序排序"]
    A --> B{"piles[0] 大于 0 且 piles[1] 大于 0?"}
    B -->|"是"| C["最大两堆各减 1，得分 score 加 1"]
    C --> D["重新降序排序 piles"]
    D --> B
    B -->|"否"| Z(["返回 score"])
```

## 代码实现 / Implementation

> 源码：[1753 Maximum Score From Removing Stones.js](./1753%20Maximum%20Score%20From%20Removing%20Stones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-from-removing-stones/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var maximumScore = function(a, b, c) {
  const piles = [a, b, c].sort((x, y) => y - x);
  let score = 0;

  while (piles[0] > 0 && piles[1] > 0) {
    piles[0]--;
    piles[1]--;
    score++;
    piles.sort((x, y) => y - x);
  }

  return score;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1753](https://leetcode.cn/problems/maximum-score-from-removing-stones/description/) · [LeetCode #1753](https://leetcode.com/problems/maximum-score-from-removing-stones/description/)。
