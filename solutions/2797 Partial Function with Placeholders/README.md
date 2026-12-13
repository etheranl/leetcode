# [2797. 带有占位符的部分函数 (Partial Function with Placeholders) 🔒](https://leetcode.cn/problems/partial-function-with-placeholders/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/partial-function-with-placeholders/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partial-function-with-placeholders/description/) | 源码：[JavaScript](./2797%20Partial%20Function%20with%20Placeholders.js)

## 题目描述

<p>给定函数 <code>fn</code> 和数组 <code>args</code>，返回一个函数 <code>partialFn</code>。</p>

<p><code>args</code> 中的占位符 <code>"_"</code> 需要用&nbsp;<code>restArgs</code> 中索引从&nbsp;<code>0</code> 开始的值替换。 <code>restArgs</code> 中剩余的值则添加到 <code>args</code> 的末尾。</p>

<p><code>partialFn</code> 应该返回 <code>fn</code> 的结果。<code>fn</code> 应该使用修改后的 <code>args</code> 的元素作为单独的参数调用。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>fn = (...args) =&gt; args, args = [2,4,6], restArgs = [8,10]
<strong>输出：</strong>[2,4,6,8,10]
<strong>解释：</strong>
const partialFn = partial(fn, args)
const result = partialFn(...restArgs) 
console.log(result) //&nbsp;[2,4,6,8,10]

args 中没有占位符 "_"，因此 restArgs 只是添加到 args 的末尾。然后将 args 的元素作为单独的参数传递给 fn，fn 返回传递的参数作为数组。
</pre>

<strong class="example">示例 2：</strong>

<pre>
<strong>输入：</strong>fn = (...args) =&gt; args, args = [1,2,"_",4,"_",6], restArgs = [3,5]
<strong>输出：</strong>[1,2,3,4,5,6]
<strong>解释：</strong>
const partialFn = partial(fn, args) 
const result = partialFn(...restArgs) 
console.log(result) //&nbsp;[1,2,3,4,5,6] 

占位符 "_" 被 restArgs 中的值替换。然后将 args 的元素作为单独的参数传递给 fn，fn 返回传递的参数作为数组。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>fn = (a, b, c) =&gt; b + a - c, args = ["_", 5], restArgs = [5, 20]
<strong>输出：</strong>-10
<strong>解释：
</strong>const partialFn = partial(fn, args)
const result = partialFn(...restArgs)
console.log(result) //&nbsp;-10

占位符 "_" 被替换为 5，并将 20 添加到 args 的末尾。然后将 args 的元素作为单独的参数传递给 fn，fn 返回 -10（5 + 5 - 20）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>fn</code> 是一个函数</li>
	<li><code>args</code> 和 <code>restArgs</code> 都是有效的 JSON 数组</li>
	<li><code>1 &lt;= args.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;=&nbsp;restArgs.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= number of placeholders &lt;= restArgs.length</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 部分应用：预填参数里的 $\_$ 由后到的实参按顺序补齐，多余实参接到末尾。简单 $\textit{bind}$ 不能表达占位符。
>
> 返回的函数扫描预填数组，把 $\_$ 换成 $\textit{restArgs}$ 的下一项，再用剩余实参 $\textit{push}$ 到末尾，最后 $\textit{apply}$ 原函数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Partial application should fill $\_$ placeholders from later arguments in order and append leftovers. Ordinary $\textit{bind}$ cannot express placeholders.
>
> The returned function walks the preset array, replaces each $\_$ with the next rest argument, $\textit{push}$es any unused rest arguments, and $\textit{apply}$s the original function.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入原函数 fn 与预填参数 args"]) --> A["返回接收剩余实参 (...restArgs) 的函数"]
    A --> B["遍历 args，遇占位符 '_' 则依次填入 restArgs[i++]"]
    B --> C["将未消耗完的 restArgs 追加到参数数组末尾"]
    C --> D["执行 fn.apply(this, args)"]
    D --> Z(["返回调用结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2797 Partial Function with Placeholders.js](./2797%20Partial%20Function%20with%20Placeholders.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partial-function-with-placeholders/description/
 */

/**
 * @param {Function} fn
 * @param {Array} args
 * @return {Function}
 */
var partial = function (fn, args) {
    return function (...restArgs) {
        let i = 0;
        for (let j = 0; j < args.length; ++j) {
            if (args[j] === '_') {
                args[j] = restArgs[i++];
            }
        }
        while (i < restArgs.length) {
            args.push(restArgs[i++]);
        }
        return fn.apply(this, args);
    };
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2797](https://leetcode.cn/problems/partial-function-with-placeholders/description/) · [LeetCode #2797](https://leetcode.com/problems/partial-function-with-placeholders/description/)。
