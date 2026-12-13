# [2727. 判断对象是否为空 (Is Object Empty)](https://leetcode.cn/problems/is-object-empty/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/is-object-empty/description/) · [LeetCode 英文题面](https://leetcode.com/problems/is-object-empty/description/) | 源码：[JavaScript](./2727%20Is%20Object%20Empty.js)

## 题目描述

<p>给定一个对象或数组，判断它是否为空。</p>

<ul>
	<li>一个空对象不包含任何键值对。</li>
	<li>一个空数组不包含任何元素。</li>
</ul>

<p>你可以假设对象或数组是通过 <code>JSON.parse</code> 解析得到的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>obj = {"x": 5, "y": 42}
<b>输出：</b>false
<b>解释：</b>这个对象有两个键值对，所以它不为空。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>obj = {}
<b>输出：</b>true
<b>解释：</b>这个对象没有任何键值对，所以它为空。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>obj = [null, false, 0]
<b>输出：</b>false
<b>解释：</b>这个数组有 3 个元素，所以它不为空。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>obj</code> 是一个有效的 JSON 对象或数组</li>
	<li><code>2 &lt;= JSON.stringify(obj).length &lt;= 10<sup>5</sup></code></li>
</ul>

<p>&nbsp;</p>
<strong>你可以在 O(1) 时间复杂度内解决这个问题吗？</strong>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 判断对象或数组是否没有任何可枚举键。取 $\textit{Object}.\textit{keys}$ 再比长度可以得到答案，同时会先物化全部键。
>
> 用 $\textit{for}\cdots in$ 一旦碰到第一个自有或继承的可枚举键即返回 $\textit{false}$，否则为空。对 JSON 解析得到的普通对象与数组，这一遍历即为是否为空。

我们可以遍历对象或数组，如果遍历到了第一个元素，就返回 `false`，否则返回 `true`。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Decide whether an object or array has no enumerable keys. $\textit{Object}.\textit{keys}$ plus a length check is correct but materializes every key.
>
> A $\textit{for}\cdots in$ loop returns $\textit{false}$ at the first enumerable key and $\textit{true}$ otherwise. For JSON objects and arrays that is exactly emptiness.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入对象或数组 obj"]) --> A["执行 for (const x in obj) 遍历可枚举键"]
    A --> B{"迭代到第一个键 x?"}
    B -->|"是"| Z1(["说明非空，立即返回 false"])
    B -->|"否"| Z2(["循环结束无键，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2727 Is Object Empty.js](./2727%20Is%20Object%20Empty.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/is-object-empty/description/
 */

/**
 * @param {Object | Array} obj
 * @return {boolean}
 */
var isEmpty = function (obj) {
    for (const x in obj) {
        return false;
    }
    return true;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2727](https://leetcode.cn/problems/is-object-empty/description/) · [LeetCode #2727](https://leetcode.com/problems/is-object-empty/description/)。
