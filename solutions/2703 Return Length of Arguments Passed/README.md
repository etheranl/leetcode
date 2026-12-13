# [2703. 返回传递的参数的长度 (Return Length of Arguments Passed)](https://leetcode.cn/problems/return-length-of-arguments-passed/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/return-length-of-arguments-passed/description/) · [LeetCode 英文题面](https://leetcode.com/problems/return-length-of-arguments-passed/description/) | 源码：[JavaScript](./2703%20Return%20Length%20of%20Arguments%20Passed.js)

## 题目描述

请你编写一个函数 <code>argumentsLength</code>，返回传递给该函数的参数数量。
<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>args = [5]
<b>输出：</b>1
<strong>解释：</strong>
argumentsLength(5); // 1

只传递了一个值给函数，因此它应返回 1。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>args = [{}, null, "3"]
<b>输出：</b>3
<b>解释：</b>
argumentsLength({}, null, "3"); // 3

传递了三个值给函数，因此它应返回 3。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>args</code>&nbsp;是一个有效的 JSON 数组</li>
	<li><code>0 &lt;= args.length &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 题目只要求返回调用时实参的个数，不必关心参数类型或取值。收集为数组再取长度会多一次分配。
>
> 剩余参数本身已是数组，其 $\textit{length}$ 即为答案，一次读取即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The task is only to report how many arguments were passed; their types and values do not matter. Copying them into a new array just to read the length adds an allocation.
>
> A rest parameter is already an array, so its $\textit{length}$ is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 argumentsLength(...args)"]) --> A["剩余参数 ...args 将实参收为数组"]
    A --> B["无需遍历元素或额外分配新数组"]
    B --> C["直接读取数组属性 args.length"]
    C --> Z(["返回传递的参数个数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2703 Return Length of Arguments Passed.js](./2703%20Return%20Length%20of%20Arguments%20Passed.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/return-length-of-arguments-passed/description/
 */

/**
 * @param {...(null|boolean|number|string|Array|Object)} args
 * @return {number}
 */
function argumentsLength(...args) {
    return args.length;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2703](https://leetcode.cn/problems/return-length-of-arguments-passed/description/) · [LeetCode #2703](https://leetcode.com/problems/return-length-of-arguments-passed/description/)。
