# [1925. 统计平方和三元组的数目 (Count Square Sum Triples)](https://leetcode.cn/problems/count-square-sum-triples/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-square-sum-triples/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-square-sum-triples/description/) · [源码文件](./1925%20Count%20Square%20Sum%20Triples.js)

## 题目描述

<p>一个 <strong>平方和三元组</strong> <code>(a,b,c)</code> 指的是满足 <code>a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup></code> 的 <strong>整数 </strong>三元组 <code>a</code>，<code>b</code> 和 <code>c</code> 。</p>

<p>给你一个整数 <code>n</code> ，请你返回满足<em> </em><code>1 &lt;= a, b, c &lt;= n</code> 的 <strong>平方和三元组</strong> 的数目。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>n = 5
<b>输出：</b>2
<b>解释：</b>平方和三元组为 (3,4,5) 和 (4,3,5) 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>n = 10
<b>输出：</b>4
<b>解释：</b>平方和三元组为 (3,4,5)，(4,3,5)，(6,8,10) 和 (8,6,10) 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 250</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n$ 通常不超过 $250$，枚举 $a,b$ 再检验 $a^2+b^2$ 是否为不超过 $n$ 的完全平方，次数为 $O(n^2)$，可以接受。
>
> 对每个数对取整数平方根 $c$，若 $c\cdot c$ 还原且 $c\le n$ 则计入。 $a$、 $b$ 独立枚举，故 $(a,b,c)$ 与 $(b,a,c)$ 均统计。

我们在 $[1, n)$ 的范围内枚举 $a$ 和 $b$，然后计算 $c = \sqrt{a^2 + b^2}$，如果 $c$ 是整数且 $c \leq n$，那么就找到了一个平方和三元组，答案加一。

枚举结束后，返回答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是给定的整数。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $n$ is at most a few hundred, so enumerating $a,b$ and testing whether $a^2+b^2$ is a perfect square $\le n$ is $O(n^2)$ and acceptable.
>
> Take $c=\lfloor\sqrt{a^2+b^2}\rfloor$ and accept when $c^2$ matches and $c\le n$. Independent loops count both $(a,b,c)$ and $(b,a,c)$.

We enumerate $a$ and $b$ in the range $[1, n)$, then calculate $c = \sqrt{a^2 + b^2}$. If $c$ is an integer and $c \leq n$, then we have found a Pythagorean triplet, and we increment the answer by one.

After the enumeration is complete, return the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数上限 n"]) --> A["外层枚举 a 从 1 到 n-1，内层枚举 b 从 1 到 n-1"]
    A --> B["计算平方和 x = a² + b² 与整数平方根 c = ⌊√x⌋"]
    B --> C{"c ≤ n 且 c×c 等于 x?"}
    C -->|"是"| D["合法平方和三元组计数 ans 加 1"]
    C -->|"否"| E["跳过当前数对"]
    D --> F{"双层枚举结束?"}
    E --> F
    F -->|"否"| A
    F -->|"是"| Z(["返回总数目 ans"])
```

## 代码实现 / Implementation

> 源码：[1925 Count Square Sum Triples.js](./1925%20Count%20Square%20Sum%20Triples.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-square-sum-triples/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countTriples(n) {
    let ans = 0;
    for(let a = 1; a < n; a++){
        for(let b = 1; b < n; b++){
            const x = a * a + b * b;
            const c = Math.floor(Math.sqrt(x));
            if (c <= n && c * c === x) {
                ans++;
            }
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1925](https://leetcode.cn/problems/count-square-sum-triples/description/) · [LeetCode #1925](https://leetcode.com/problems/count-square-sum-triples/description/)。
