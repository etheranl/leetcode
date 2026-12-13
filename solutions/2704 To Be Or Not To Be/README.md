# [2704. 相等还是不相等 (To Be Or Not To Be)](https://leetcode.cn/problems/to-be-or-not-to-be/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/to-be-or-not-to-be/description/) · [LeetCode 英文题面](https://leetcode.com/problems/to-be-or-not-to-be/description/) | 源码：[JavaScript](./2704%20To%20Be%20Or%20Not%20To%20Be.js)

## 题目描述

<p>请你编写一个名为 <code>expect</code> 的函数，用于帮助开发人员测试他们的代码。它应该接受任何值 <code>val</code> 并返回一个包含以下两个函数的对象。</p>

<ul>
	<li><code>toBe(val)</code> 接受另一个值并在两个值相等（ <code>===</code> ）时返回 <code>true</code> 。如果它们不相等，则应抛出错误 <code>"Not Equal"</code> 。</li>
	<li><code>notToBe(val)</code> 接受另一个值并在两个值不相等（ <code>!==</code> ）时返回 <code>true</code> 。如果它们相等，则应抛出错误 <code>"Equal"</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>func = () =&gt; expect(5).toBe(5)
<b>输出：</b>{"value": true}
<b>解释：</b>5 === 5 因此该表达式返回 true。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>func = () =&gt; expect(5).toBe(null)
<b>输出：</b>{"error": "Not Equal"}
<b>解释：</b>5 !== null 因此抛出错误 "Not Equal".
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>func = () =&gt; expect(5).notToBe(null)
<b>输出：</b>{"value": true}
<b>解释：</b>5 !== null 因此该表达式返回 true.
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 断言接口需要在相等与不相等两条路径上分别抛出约定错误，并在成功时返回 $\textit{true}$。写成两个独立函数会重复比较逻辑。
>
> 闭包保存期望值 $\textit{val}$，返回含 $\textit{toBe}$ 与 $\textit{notToBe}$ 的对象：前者在 `!==` 时抛出 Not Equal，后者在 `===` 时抛出 Equal。链式调用所需的状态都落在这一层闭包里。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The assertion object must throw the prescribed errors on the equal and unequal paths and return $\textit{true}$ on success. Two free-standing helpers would duplicate the comparison.
>
> A closure keeps the expected value $\textit{val}$ and returns $\{\textit{toBe}, \textit{notToBe}\}$: the former throws Not Equal on `!==`, the latter throws Equal on `===`. All state needed for chaining lives in that closure.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 expect(val)"]) --> A["闭包保存期望值 val 并返回断言对象"]
    A --> B{"调用哪个断言方法?"}
    B -->|"toBe(e)"| C{"val === e?"}
    B -->|"notToBe(e)"| D{"val !== e?"}
    C -->|"是"| Z1(["返回 true"])
    C -->|"否"| Z2(["抛出错误 'Not Equal'"])
    D -->|"是"| Z1
    D -->|"否"| Z3(["抛出错误 'Equal'"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2704 To Be Or Not To Be.js](./2704%20To%20Be%20Or%20Not%20To%20Be.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/to-be-or-not-to-be/description/
 */

/**
 * @param {string} val
 * @return {Object}
 */
var expect = function (val) {
    return {
        toBe: function (expected) {
            if (val !== expected) {
                throw new Error('Not Equal');
            }
            return true;
        },
        notToBe: function (expected) {
            if (val === expected) {
                throw new Error('Equal');
            }
            return true;
        },
    };
};

/**
 * expect(5).toBe(5); // true
 * expect(5).notToBe(5); // throws "Equal"
 */
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2704](https://leetcode.cn/problems/to-be-or-not-to-be/description/) · [LeetCode #2704](https://leetcode.com/problems/to-be-or-not-to-be/description/)。
