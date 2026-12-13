# [2803. 阶乘生成器 (Factorial Generator) 🔒](https://leetcode.cn/problems/factorial-generator/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/factorial-generator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/factorial-generator/description/) | 源码：[JavaScript](./2803%20Factorial%20Generator.js)

## 题目描述

<p>编写一个生成器函数，该函数以一个整数 <code>n</code> 作为参数，并返回一个生成器对象，该生成器对象可以生成 <strong>阶乘序列</strong> 。</p>

<p><strong>阶乘序列</strong> 的定义如下：<code>n! = n * (n-1) * (n-2) * ... * 2 * 1</code>&nbsp;。</p>

<p>0 的阶乘被定义为 1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>n = 5
<b>输出：</b>[1,2,6,24,120]
<b>解释：</b>
const gen = factorial(5)
gen.next().value // 1
gen.next().value // 2
gen.next().value // 6
gen.next().value // 24
gen.next().value // 120
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>n = 2
<b>输出：</b>[1,2]
<b>解释：</b>
const gen = factorial(2) 
gen.next().value // 1 
gen.next().value // 2 
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>n = 0
<b>输出：</b>[1]
<b>解释：</b>
const gen = factorial(0) 
gen.next().value // 1 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 18</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 题目要求按需依次给出 $0!$ 或 $1!$ 至 $n!$，预先算完全部阶乘并无必要。生成器保存累积乘积，每次乘上下一个因子后产出；若 $n=0$，则单独产出 $0! = 1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The generator should yield $0!$ or $1!$ through $n!$ on demand; precomputing every factorial is unnecessary. We keep a running product, multiply by the next factor, and yield. When $n=0$, we yield $0! = 1$ once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 n"]) --> A{"n 等于 0?"}
    A -->|"是"| B(["yield 1 后结束"])
    A -->|"否"| C["初始化累积乘积 ans = 1, i = 1"]
    C --> D{"i ≤ n?"}
    D -->|"是"| E["ans 乘等于 i 并 yield ans，i 加 1"]
    E --> D
    D -->|"否"| Z(["生成器迭代结束"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2803 Factorial Generator.js](./2803%20Factorial%20Generator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/factorial-generator/description/
 */

function* factorial(n) {
    if (n === 0) {
        yield 1;
    }
    let ans = 1;
    for(let i = 1; i <= n; ++i){
        ans *= i;
        yield ans;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2803](https://leetcode.cn/problems/factorial-generator/description/) · [LeetCode #2803](https://leetcode.com/problems/factorial-generator/description/)。
