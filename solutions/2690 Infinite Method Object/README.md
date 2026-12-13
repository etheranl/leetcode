# [2690. 无穷方法对象 (Infinite Method Object) 🔒](https://leetcode.cn/problems/infinite-method-object/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/infinite-method-object/description/) · [LeetCode 英文题面](https://leetcode.com/problems/infinite-method-object/description/) | 源码：[JavaScript](./2690%20Infinite%20Method%20Object.js)

## 题目描述

<p>请你编写一个函数，返回一个 <strong>无穷方法对象</strong> 。</p>

<p><strong>无穷方法对象</strong> 被定义为一个对象，它允许您调用任何方法，并始终返回方法的名称。</p>

<p>例如，如果执行 <code>obj.abc123()</code> ，它将返回 <code>"abc123"</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>method = "abc123"
<b>输出：</b>"abc123"
<strong>解释：</strong>
const obj = createInfiniteObject();
obj['abc123'](); // "abc123"
返回的字符串应始终与方法名称匹配。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>method = ".-qw73n|^2It"
<strong>输出：</strong>".-qw73n|^2It"
<b>解释：</b>返回的字符串应始终与方法名称匹配。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= method.length &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 任意属性访问都须返回「给出该属性名」的函数。预先枚举无限键不可能。`Proxy` 的 `get` 捕获属性名并返回闭包，调用时再 `toString`。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every property access must return a function that yields that property name. Enumerating infinitely many keys is impossible. A `Proxy` `get` trap captures the name and returns a closure that `toString`s it.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 createInfiniteObject()"]) --> A["构造空对象的 Proxy 代理"]
    A --> B["拦截属性读取陷阱 get(_, prop)"]
    B --> C["动态返回箭头函数 () → prop.toString()"]
    C --> Z(["任意方法调用返回对应属性名"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2690 Infinite Method Object.js](./2690%20Infinite%20Method%20Object.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/infinite-method-object/description/
 */

function createInfiniteObject() {
    return new Proxy({}, {
        get: (_, prop)=>()=>prop.toString()
    });
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2690](https://leetcode.cn/problems/infinite-method-object/description/) · [LeetCode #2690](https://leetcode.com/problems/infinite-method-object/description/)。
