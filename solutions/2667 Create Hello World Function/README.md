# [2667. 创建 Hello World 函数 (Create Hello World Function)](https://leetcode.cn/problems/create-hello-world-function/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/create-hello-world-function/description/) · [LeetCode 英文题面](https://leetcode.com/problems/create-hello-world-function/description/) | 源码：[JavaScript](./2667%20Create%20Hello%20World%20Function.js)

## 题目描述

请你编写一个名为 <code>createHelloWorld</code> 的函数。它应该返回一个新的函数，该函数总是返回 <code>"Hello World"</code>&nbsp;。
<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>args = []
<b>输出：</b>"Hello World"
<strong>解释：</strong>
const f = createHelloWorld();
f(); // "Hello World"

createHelloWorld 返回的函数应始终返回 "Hello World"。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>args = [{},null,42]
<b>输出：</b>"Hello World"
<strong>解释：</strong>
const f = createHelloWorld();
f({}, null, 42); // "Hello World"

可以传递任何参数给函数，但它应始终返回 "Hello World"。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= args.length &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 工厂须返回忽略全部参数、恒输出固定字符串的函数。内层函数不读取 `args`，即可满足「任意输入同一结果」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The factory must return a function that ignores every argument and always yields a fixed string. The inner function never reads `args`, so every input produces the same result.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 createHelloWorld()"]) --> A["生成内层闭包函数"]
    A --> B["接收并忽略任意实参 ...args"]
    B --> C["固定生成字符串 'Hello World'"]
    C --> Z(["返回 'Hello World'"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2667 Create Hello World Function.js](./2667%20Create%20Hello%20World%20Function.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/create-hello-world-function/description/
 */

/**
 * @return {Function}
 */
function createHelloWorld() {
    return function(...args) {
        return 'Hello World';
    };
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2667](https://leetcode.cn/problems/create-hello-world-function/description/) · [LeetCode #2667](https://leetcode.com/problems/create-hello-world-function/description/)。
