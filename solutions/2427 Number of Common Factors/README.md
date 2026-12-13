# [2427. 公因子的数目 (Number of Common Factors)](https://leetcode.cn/problems/number-of-common-factors/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`、`最大公约数`、`数论`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-common-factors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-common-factors/description/) · [源码文件](./2427%20Number%20of%20Common%20Factors.js)

## 题目描述

<p>给你两个正整数 <code>a</code> 和 <code>b</code> ，返回 <code>a</code> 和 <code>b</code> 的 <strong>公</strong> 因子的数目。</p>

<p>如果 <code>x</code> 可以同时整除 <code>a</code> 和 <code>b</code> ，则认为 <code>x</code> 是 <code>a</code> 和 <code>b</code> 的一个 <strong>公因子</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>a = 12, b = 6
<strong>输出：</strong>4
<strong>解释：</strong>12 和 6 的公因子是 1、2、3、6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>a = 25, b = 30
<strong>输出：</strong>2
<strong>解释：</strong>25 和 30 的公因子是 1、5 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a, b &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 公因子必整除 $\gcd(a,b)$。 $a,b \le 1000$，枚举 $[1,g]$ 判断是否整除 $g$ 即可，不必分别检查 $a$ 与 $b$。

我们可以先算出 $a$ 和 $b$ 的最大公约数 $g$，然后枚举 $[1,..g]$ 中的每个数，判断其是否是 $g$ 的因子，如果是，则答案加一。

时间复杂度 $O(\min(a, b))$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Every common factor divides $g=\gcd(a,b)$. With $a,b\le 1000$, test each integer in $[1,g]$ against $g$; there is no need to test $a$ and $b$ separately.

We can first calculate the greatest common divisor $g$ of $a$ and $b$, then enumerate each number in $[1,..g]$, check whether it is a factor of $g$, if it is, then increment the answer by one.

The time complexity is $O(\min(a, b))$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 a 与 b"]) --> A["欧几里得算法计算 g = gcd(a, b)"]
    A --> B["初始化计数 ans = 0，枚举 x 从 1 到 g"]
    B --> C{"g 模 x == 0?"}
    C -->|"是"| D["x 为公因子，ans 加 1"]
    C -->|"否"| E["跳过非因子 x"]
    D --> F{"x 是否达到 g?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回公因子总数 ans"])
```

## 代码实现 / Implementation

> 源码：[2427 Number of Common Factors.js](./2427%20Number%20of%20Common%20Factors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-common-factors/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function commonFactors(a, b) {
    const g = gcd(a, b);
    let ans = 0;
    for(let x = 1; x <= g; ++x){
        if (g % x === 0) {
            ++ans;
        }
    }
    return ans;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2427](https://leetcode.cn/problems/number-of-common-factors/description/) · [LeetCode #2427](https://leetcode.com/problems/number-of-common-factors/description/)。
