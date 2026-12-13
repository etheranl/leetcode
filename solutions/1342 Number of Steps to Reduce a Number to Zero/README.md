# [1342. 将数字变成 0 的操作次数 (Number of Steps to Reduce a Number to Zero)](https://leetcode.cn/problems/number-of-steps-to-reduce-a-number-to-zero/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-steps-to-reduce-a-number-to-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/description/) · [源码文件](./1342%20Number%20of%20Steps%20to%20Reduce%20a%20Number%20to%20Zero.js)

## 题目描述

<p>给你一个非负整数&nbsp;<code>num</code>&nbsp;，请你返回将它变成 0 所需要的步数。 如果当前数字是偶数，你需要把它除以 2 ；否则，减去 1 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num = 14
<strong>输出：</strong>6
<strong>解释：
</strong>步骤 1) 14 是偶数，除以 2 得到 7 。
步骤 2） 7 是奇数，减 1 得到 6 。
步骤 3） 6 是偶数，除以 2 得到 3 。
步骤 4） 3 是奇数，减 1 得到 2 。
步骤 5） 2 是偶数，除以 2 得到 1 。
步骤 6） 1 是奇数，减 1 得到 0 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>num = 8
<strong>输出：</strong>4
<strong>解释：</strong>
步骤 1） 8 是偶数，除以 2 得到 4 。
步骤 2） 4 是偶数，除以 2 得到 2 。
步骤 3） 2 是偶数，除以 2 得到 1 。
步骤 4） 1 是奇数，减 1 得到 0 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>num = 123
<strong>输出：</strong>12
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= num &lt;= 10^6</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 偶数除以 $2$，奇数减 $1$，问到 $0$ 的步数。 $\textit{num} \le 10^6$，直接模拟即可：奇数则减一，否则右移，计数直到变为 $0$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Halve an even number, decrement an odd one, and count steps to $0$. $\textit{num} \le 10^6$ is small enough to simulate: subtract one when the bit is set, otherwise shift right, until the value vanishes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 num"]) --> A["初始化步数 ans = 0"]
    A --> B{"num 等于 0?"}
    B -->|"是"| Z(["返回总操作次数 ans"])
    B -->|"否"| C{"num 为奇数?"}
    C -->|"是"| D["num 减 1, ans 加 1"]
    C -->|"否"| E["num 右移一位除以 2, ans 加 1"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

> 源码：[1342 Number of Steps to Reduce a Number to Zero.js](./1342%20Number%20of%20Steps%20to%20Reduce%20a%20Number%20to%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function numberOfSteps(num) {
    let ans = 0;
    while(num){
        num = num & 1 ? num - 1 : num >>> 1;
        ans++;
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1342](https://leetcode.cn/problems/number-of-steps-to-reduce-a-number-to-zero/description/) · [LeetCode #1342](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/description/)。
