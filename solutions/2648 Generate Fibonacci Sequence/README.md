# [2648. 生成斐波那契数列 (Generate Fibonacci Sequence)](https://leetcode.cn/problems/generate-fibonacci-sequence/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/generate-fibonacci-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/generate-fibonacci-sequence/description/) | 源码：[JavaScript](./2648%20Generate%20Fibonacci%20Sequence.js)

## 题目描述

<p>请你编写一个生成器函数，并返回一个可以生成 <strong>斐波那契数列</strong> 的生成器对象。</p>

<p><strong>斐波那契数列</strong> 的递推公式为 <code>X<sub>n</sub>&nbsp;= X<sub>n-1</sub>&nbsp;+ X<sub>n-2</sub></code> 。</p>

<p>这个数列的前几个数字是 <code>0, 1, 1, 2, 3, 5, 8, 13</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>callCount = 5
<b>输出：</b>[0,1,1,2,3]
<strong>解释：</strong>
const gen = fibGenerator();
gen.next().value; // 0
gen.next().value; // 1
gen.next().value; // 1
gen.next().value; // 2
gen.next().value; // 3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>callCount = 0
<strong>输出：</strong>[]
<b>解释：</b>gen.next() 永远不会被调用，所以什么也不会输出
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= callCount &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要无限斐波那契流，预先生成数组既无法穷尽也不符合生成器接口。
>
> 维护相邻两项 $a,b$，每次 `yield a` 后滚动。生成器在调用方拉取时才前进。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An infinite Fibonacci stream cannot be materialized as an array and must speak the generator protocol.
>
> Keep adjacent terms $a,b$, yield $a$, then roll. The generator advances only when the caller pulls.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 fibGenerator()"]) --> A["初始化相邻两项 a = 0, b = 1"]
    A --> B["进入无限生成器循环"]
    B --> C["执行 yield a 产出当前斐波那契数"]
    C --> D["滚动更新 [a, b] = [b, a + b]"]
    D -->|"等待下次 next()"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2648 Generate Fibonacci Sequence.js](./2648%20Generate%20Fibonacci%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/generate-fibonacci-sequence/description/
 */

/**
 * @return {Generator<number>}
 */
function* fibGenerator() {
    let a = 0;
    let b = 1;
    while(true){
        yield a;
        [a, b] = [
            b,
            a + b
        ];
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2648](https://leetcode.cn/problems/generate-fibonacci-sequence/description/) · [LeetCode #2648](https://leetcode.com/problems/generate-fibonacci-sequence/description/)。
