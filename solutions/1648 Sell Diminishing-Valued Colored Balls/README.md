# [1648. 销售价值减少的颜色球 (Sell Diminishing-Valued Colored Balls)](https://leetcode.cn/problems/sell-diminishing-valued-colored-balls/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`二分查找`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/sell-diminishing-valued-colored-balls/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sell-diminishing-valued-colored-balls/description/) · [源码文件](./1648%20Sell%20Diminishing-Valued%20Colored%20Balls.js)

## 题目描述

<p>你有一些球的库存 <code>inventory</code> ，里面包含着不同颜色的球。一个顾客想要 <strong>任意颜色</strong> 总数为 <code>orders</code> 的球。</p>

<p>这位顾客有一种特殊的方式衡量球的价值：每个球的价值是目前剩下的 <strong>同色球</strong> 的数目。比方说还剩下 <code>6</code> 个黄球，那么顾客买第一个黄球的时候该黄球的价值为 <code>6</code> 。这笔交易以后，只剩下 <code>5</code> 个黄球了，所以下一个黄球的价值为 <code>5</code> （也就是球的价值随着顾客购买同色球是递减的）</p>

<p>给你整数数组 <code>inventory</code> ，其中 <code>inventory[i]</code> 表示第 <code>i</code> 种颜色球一开始的数目。同时给你整数 <code>orders</code> ，表示顾客总共想买的球数目。你可以按照 <strong>任意顺序</strong> 卖球。</p>

<p>请你返回卖了 <code>orders</code> 个球以后 <strong>最大</strong> 总价值之和。由于答案可能会很大，请你返回答案对 <code>10<sup>9</sup> + 7</code> <strong>取余数</strong> 的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/jj.gif" style="width: 480px; height: 270px;" />
<pre>
<b>输入：</b>inventory = [2,5], orders = 4
<b>输出：</b>14
<b>解释：</b>卖 1 个第一种颜色的球（价值为 2 )，卖 3 个第二种颜色的球（价值为 5 + 4 + 3）。
最大总和为 2 + 5 + 4 + 3 = 14 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>inventory = [3,5], orders = 6
<b>输出：</b>19
<strong>解释：</strong>卖 2 个第一种颜色的球（价值为 3 + 2），卖 4 个第二种颜色的球（价值为 5 + 4 + 3 + 2）。
最大总和为 3 + 2 + 5 + 4 + 3 + 2 = 19 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>inventory = [2,8,4,10,6], orders = 20
<b>输出：</b>110
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<b>输入：</b>inventory = [1000000000], orders = 1000000000
<b>输出：</b>21
<strong>解释：</strong>卖 1000000000 次第一种颜色的球，总价值为 500000000500000000 。 500000000500000000 对 10<sup>9 </sup>+ 7 取余为 21 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= inventory.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= inventory[i] <= 10<sup>9</sup></code></li>
	<li><code>1 <= orders <= min(sum(inventory[i]), 10<sup>9</sup>)</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优化模拟

> **思考**
>
> 每次应卖出当前库存最大的颜色。 $\textit{orders}$ 可达 $10^9$，逐个卖会超时，需要按「同一最高库存的颜色个数」批量卖。
>
> 库存降序后，最高档与下一档的差值是一批，一批数量为档内颜色数乘以该差值；若超过剩余订单，再按等差数列求和拆成整轮与余数。
>
> 卖完一批后把最高库存降到下一档，继续直到订单耗尽，答案对 $10^9+7$ 取模。

要使得总价值最大，我们可以贪心地每次卖出数量最多的一种颜色的球。由于 $\textit{orders}$ 值域较大，如果直接简单地模拟，会超时。因此，我们需要优化模拟的过程。

实际上，我们不需要一次次进行模拟，我们可以跟踪数量最多的同色球的种类数 `cnt`，每一次可以卖出一批球，从而达到加速模拟的目的。

时间复杂度 $O(n \log n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{inventory}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We should always sell a color that currently has the largest stock. $\textit{orders}$ can be $10^9$, so selling one by one is impossible; sell a whole plateau of tied maxima at once.
>
> After sorting stock decreasingly, the gap down to the next distinct height is one batch whose size is $(\text{count of that height})\times(\textit{gap})$. If that exceeds remaining orders, sum an arithmetic series for full rounds plus a remainder.
>
> Lower the peak to the next height and repeat until orders run out, modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入库存 inventory 与订单 orders"]) --> A["降序排列 inventory 并在末尾追加哨兵 0"]
    A --> B["合并同最高库存的颜色数 w 与次高档差 diff"]
    B --> C{"本批总量 w * diff ≤ 剩余订单?"}
    C -->|"是"| D["等差数列批量累加价值并扣减订单"]
    C -->|"否"| E["拆成整轮与余数用等差数列收尾"]
    D --> F["降档至下一库存高度继续循环"]
    F --> B
    E --> Z(["对 1e9+7 取模返回总利润"])
```

## 代码实现 / Implementation

> 源码：[1648 Sell Diminishing-Valued Colored Balls.js](./1648%20Sell%20Diminishing-Valued%20Colored%20Balls.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sell-diminishing-valued-colored-balls/description/
 */

/**
 * @param {number[]} inventory
 * @param {number} orders
 * @return {number}
 */
var maxProfit = function(inventory, orders) {
  const MOD = 1e9 + 7;
  inventory.sort((a, b) => b - a);
  inventory.push(0);

  let totalProfit = 0;
  let currentColor = 0;
  let ballsSold = 0;

  while (ballsSold < orders) {
    const currentCount = inventory[currentColor];
    const nextCount = inventory[currentColor + 1];
    const colors = currentColor + 1;
    const ballsToSell = Math.min(
      orders - ballsSold,
      colors * (currentCount - nextCount)
    );

    const fullSets = Math.floor(ballsToSell / colors);
    const remainder = ballsToSell % colors;

    if (fullSets > 0) {
      const endValue = currentCount - fullSets + 1;
      let sequenceSum = (BigInt(colors) * BigInt(fullSets) % BigInt(MOD))
        * (BigInt(currentCount) + BigInt(endValue)) % BigInt(MOD);
      sequenceSum = (sequenceSum * BigInt(500000004)) % BigInt(MOD);
      totalProfit = (totalProfit + Number(sequenceSum)) % MOD;
    }

    if (remainder > 0) {
      totalProfit = (totalProfit + (remainder * (currentCount - fullSets)) % MOD) % MOD;
    }

    ballsSold += ballsToSell;
    currentColor++;
  }

  return totalProfit;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1648](https://leetcode.cn/problems/sell-diminishing-valued-colored-balls/description/) · [LeetCode #1648](https://leetcode.com/problems/sell-diminishing-valued-colored-balls/description/)。
