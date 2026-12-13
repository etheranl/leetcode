# [4078. 连续三项斐波那契数之和 (Three Fibonacci Sum)](https://leetcode.cn/problems/three-fibonacci-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/three-fibonacci-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/three-fibonacci-sum/description/) · [源码文件](./4078%20Three%20Fibonacci%20Sum.js)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p><strong>斐波那契数列&nbsp;</strong>以 0 和 1 开始，之后的每个数都是前两个数之和。它的前几项为 <code>0, 1, 1, 2, 3, 5, 8, 13, ...</code>。</p>

<p>如果 <code>n</code> 可以表示为斐波那契数列中<strong>&nbsp;连续三项之和</strong>，则返回 <code>true</code>；否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 16</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>连续三项 3、5 和 8 的和为 <code>3 + 5 + 8 = 16</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>虽然 <code>1 + 2 + 5 = 8</code>，但这三项在斐波那契数列中并不连续。不存在连续三项的和等于 8。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>斐波那契数列的前三项之和为 <code>0 + 1 + 1 = 2</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：斐波那契数判定

> **思考**
>
> $n$ 可以到 $10^9$，从 $1$ 累加到 $n$ 不现实。不超过这个上界的斐波那契数只有几十项，生成之后检查每一组连续三项就已经够用。
>
> 连续三项之间还有更紧的关系。由递推， $F_{i+2}=F_i+F_{i+1}$，三项之和正好是最后一项的两倍。
>
> 问题就变成判断 $n$ 是否为偶数，以及 $n/2$ 是否落在斐波那契数里。这些数可以事先放进哈希集合，查询时做一次成员判断。

斐波那契数列定义为 $F_0=0$、 $F_1=1$，以及 $F_{i+2}=F_i+F_{i+1}$。连续三项之和满足

$$
F_i+F_{i+1}+F_{i+2}=2F_{i+2}.
$$

当 $i\ge 0$ 时， $F_{i+2}$ 取遍所有不小于 $1$ 的斐波那契数。预先生成不超过 $10^9$ 的斐波那契数，放入哈希集合 $f$。 $n$ 为偶数且 $n/2\in f$ 时返回 $\textit{true}$，否则返回 $\textit{false}$。

预处理的时间复杂度与空间复杂度均为 $O(\log M)$，单次查询的时间复杂度为 $O(1)$。其中 $M=10^9$。

## Solution Explanation (English)

### Solution 1: Fibonacci Membership

> **Thinking**
>
> $n$ can be as large as $10^9$, so counting up from $1$ to $n$ is not usable. Only a few dozen Fibonacci numbers stay within that bound, and checking every block of three consecutive terms is already enough.
>
> Those three terms are tied together more tightly than a plain sum. The recurrence gives $F_{i+2}=F_i+F_{i+1}$, so the three-term sum is exactly twice the last term.
>
> The question is then whether $n$ is even and whether $n/2$ is a Fibonacci number. Those numbers can be stored in a hash set in advance, and each query is one membership test.

The Fibonacci sequence is defined by $F_0=0$, $F_1=1$, and $F_{i+2}=F_i+F_{i+1}$. The sum of three consecutive terms is

$$
F_i+F_{i+1}+F_{i+2}=2F_{i+2}.
$$

For $i\ge 0$, $F_{i+2}$ runs through every Fibonacci number that is at least $1$. Generate every Fibonacci number up to $10^9$ in advance and store it in a hash set $f$. Return $\textit{true}$ when $n$ is even and $n/2\in f$, and return $\textit{false}$ otherwise.

Preprocessing takes $O(\log M)$ time and $O(\log M)$ space, and each query takes $O(1)$ time, where $M=10^9$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["生成不超过 10^9 的斐波那契数存入哈希集合 f"]
    A --> B["利用性质 F_i + F_{i+1} + F_{i+2} = 2×F_{i+2}"]
    B --> C{"n 为偶数且 f 包含 n / 2?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| E(["返回 false"])
```

## 代码实现 / Implementation

> 源码：[4078 Three Fibonacci Sum.js](./4078%20Three%20Fibonacci%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/three-fibonacci-sum/description/
 */

const f = new Set();
for(let a = 0, b = 1; b < 1000000001;){
    [a, b] = [
        b,
        a + b
    ];
    f.add(b);
}
/**
 * @param {number} n
 * @return {boolean}
 */
function threeFibonacciSum(n) {
    return n % 2 === 0 && f.has(n / 2);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4078](https://leetcode.cn/problems/three-fibonacci-sum/description/) · [LeetCode #4078](https://leetcode.com/problems/three-fibonacci-sum/description/)。
