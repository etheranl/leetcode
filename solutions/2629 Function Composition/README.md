# [2629. 复合函数 (Function Composition)](https://leetcode.cn/problems/function-composition/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/function-composition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/function-composition/description/) | 源码：[JavaScript](./2629%20Function%20Composition.js)

## 题目描述

<p>请你编写一个函数，它接收一个函数数组 <code>[f<sub>1</sub>, f<sub>2</sub>, f<sub>3</sub>，…， f<sub>n</sub>]</code> ，并返回一个新的函数 <code>fn</code>&nbsp;，它是函数数组的 <strong>复合函数</strong> 。</p>

<p><code>[f(x)， g(x)， h(x)]</code> 的 <strong>复合函数</strong> 为 <code>fn(x) = f(g(h(x)))</code>&nbsp;。</p>

<p>一个空函数列表的 <strong>复合函数</strong> 是 <strong>恒等函数</strong> <code>f(x) = x</code> 。</p>

<p>你可以假设数组中的每个函数接受一个整型参数作为输入，并返回一个整型作为输出。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>functions = [x =&gt; x + 1, x =&gt; x * x, x =&gt; 2 * x], x = 4
<b>输出：</b>65
<strong>解释：</strong>
从右向左计算......
Starting with x = 4.
2 * (4) = 8
(8) * (8) = 64
(64) + 1 = 65
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>functions = [x =&gt; 10 * x, x =&gt; 10 * x, x =&gt; 10 * x], x = 1
<b>输出：</b>1000
<strong>解释：</strong>
从右向左计算......
10 * (1) = 10
10 * (10) = 100
10 * (100) = 1000
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>functions = [], x = 42
<b>输出：</b>42
<strong>解释：</strong>
空函数列表的复合函数就是恒等函数</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code><font face="monospace">-1000 &lt;= x &lt;= 1000</font></code></li>
	<li><code><font face="monospace">0 &lt;= functions.length &lt;= 1000</font></code></li>
	<li><font face="monospace">所有函数都接受并返回一个整型</font></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 复合函数应从右向左作用。若从左折叠，求值顺序与数学复合相反。函数个数有限，一次扫描即可。
>
> `reduceRight` 以 $x$ 为初值依次套用，空列表时恒等，符合约定。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Composition applies right to left. A left fold would reverse the mathematical order. A single scan over a short list is enough.
>
> `reduceRight` starts from $x$ and applies each function; an empty list is the identity, as required.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入函数数组 functions"]) --> A["返回接收初值 x 的组合函数"]
    A --> B["调用 reduceRight 从末尾向前迭代函数"]
    B --> C["依次执行 acc = fn(acc) 更新当前值"]
    C --> D{"全部函数执行完毕?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回最终复合结果 acc"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2629 Function Composition.js](./2629%20Function%20Composition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/function-composition/description/
 */

/**
 * @param {Function[]} functions
 * @return {Function}
 */
function compose(functions) {
    return function(x) {
        return functions.reduceRight((acc, fn)=>fn(acc), x);
    };
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2629](https://leetcode.cn/problems/function-composition/description/) · [LeetCode #2629](https://leetcode.com/problems/function-composition/description/)。
