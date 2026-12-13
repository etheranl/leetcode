# [670. 最大交换 (Maximum Swap)](https://leetcode.cn/problems/maximum-swap/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-swap/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-swap/description/) · [源码文件](./670%20Maximum%20Swap.js)

## 题目描述

<p>给定一个非负整数，你<strong>至多</strong>可以交换一次数字中的任意两位。返回你能得到的最大值。</p>

<p><strong>示例 1 :</strong></p>

<pre>
<strong>输入:</strong> 2736
<strong>输出:</strong> 7236
<strong>解释:</strong> 交换数字2和数字7。
</pre>

<p><strong>示例 2 :</strong></p>

<pre>
<strong>输入:</strong> 9973
<strong>输出:</strong> 9973
<strong>解释:</strong> 不需要交换。
</pre>

<p><strong>注意:</strong></p>

<ol>
	<li>给定数字的范围是&nbsp;[0, 10<sup>8</sup>]</li>
</ol>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 至多交换两位使整数最大。枚举所有交换是平方级，位数很少也能更好。
>
> 从右往左记下每位右侧最大值下标；再从左往右找第一处 $s[i]<s[d[i]]$ 并交换。高位尽早换成更大数字。

我们先将数字转为字符串 $s$，然后从右往左遍历字符串 $s$，用数组或哈希表 $d$ 记录每个数字右侧的最大数字的位置（可以是数字本身的位置）。

接着从左到右遍历 $d$，如果 $s[i] \lt s[d[i]]$，则进行交换，并退出遍历的过程。

最后将字符串 $s$ 转为数字，即为答案。

时间复杂度 $O(\log M)$，空间复杂度 $O(\log M)$。其中 $M$ 是数字 $\textit{num}$ 的取值范围。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> Swap at most two digits to maximize the number. Trying every pair is unnecessary.
>
> From the right, record the index of the largest digit to the right (inclusive). From the left, swap at the first $s[i]<s[d[i]]$. That raises the highest possible place.

First, we convert the number into a string $s$. Then, we traverse the string $s$ from right to left, using an array or hash table $d$ to record the position of the maximum number to the right of each number (it can be the position of the number itself).

Next, we traverse $d$ from left to right. If $s[i] < s[d[i]]$, we swap them and exit the traversal process.

Finally, we convert the string $s$ back into a number, which is the answer.

The time complexity is $O(\log M)$, and the space complexity is $O(\log M)$, where $M$ is the range of the number $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 num"]) --> A["转为数字字符数组 s，初始化后缀最大值下标"]
    A --> B["从右向左扫描 i，动态更新右侧最大值下标 maybeMax"]
    B --> C{"s[i] 小于 s[maybeMax]?"}
    C -->|"是"| D["更新最优交换位置对 (min = i, max = maybeMax)"]
    C -->|"否"| E["继续向左扫描直到结束"]
    D --> E
    E --> F["若存在可交换对则交换 s[min] 与 s[max]"]
    F --> Z(["转回整数并返回结果"])
```

## 代码实现 / Implementation

> 源码：[670 Maximum Swap.js](./670%20Maximum%20Swap.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-swap/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function maximumSwap(num) {
    const ans = [...String(num)];
    let [min, max, maybeMax, n] = [-1, -1, -1, ans.length];

    for (let i = n - 1; i >= 0; i--) {
        if (ans[i] > (ans[maybeMax] ?? -1)) maybeMax = i;
        if (i < maybeMax && ans[i] < ans[maybeMax]) {
            [min, max] = [i, maybeMax];
        }
    }

    if (~min && ~max && min < max) {
        [ans[min], ans[max]] = [ans[max], ans[min]];
    }

    return +ans.join('');
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #670](https://leetcode.cn/problems/maximum-swap/description/) · [LeetCode #670](https://leetcode.com/problems/maximum-swap/description/)。
