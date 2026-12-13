# [2775. 将 undefined 转为 null (Undefined to Null) 🔒](https://leetcode.cn/problems/undefined-to-null/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/undefined-to-null/description/) · [LeetCode 英文题面](https://leetcode.com/problems/undefined-to-null/description/) | 源码：[JavaScript](./2775%20Undefined%20to%20Null.js)

## 题目描述

<p>给定一个深层嵌套的对象或数组 <code>obj</code> ，并创建该对象&nbsp;<code>obj</code> 的副本，将其中的任何 <code>undefined</code> 值替换为 <code>null</code> 。</p>

<p>当使用 <code>JSON.stringify()</code> 将对象转换为 JSON 字符串时，<code>undefined</code> 值与&nbsp;<code>null</code> 值的处理方式不同。该函数有助于确保序列化数据不会出现意外错误。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>obj = {"a": undefined, "b": 3}
<b>输出：</b>{"a": null, "b": 3}
<b>解释：</b>obj.a 的值已从 undefined 更改为 null 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>obj = {"a": undefined, "b": ["a", undefined]}
<b>输出：</b>{"a": null,"b": ["a", null]}
<b>解释：</b>obj.a 和 obj.b[1] 的值已从 undefined 更改为 null 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>obj</code> 是一个有效的 JSON 对象或数组</li>
	<li><code>2 &lt;= JSON.stringify(obj).length &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 把对象或数组中的 $\textit{undefined}$ 换成 $\textit{null}$，并递归处理嵌套结构。序列化时 $\textit{undefined}$ 会被丢键，不能靠 $\textit{JSON}$ 往返。
>
> 遍历每个键：值仍是对象则先递归，再把仍然等于 $\textit{undefined}$ 的槽位写成 $\textit{null}$。数组下标同样被 $\textit{for}\cdots in$ 覆盖。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Replace $\textit{undefined}$ with $\textit{null}$ in an object or array, including nested values. $\textit{JSON}$ drops $\textit{undefined}$ keys, so a serialize/parse round trip would lose them.
>
> Walk every key: recurse when the value is still an object, then write $\textit{null}$ into any slot that remains $\textit{undefined}$. Array indices are visited by the same $\textit{for}\cdots in$ loop.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入对象或数组 obj"]) --> A["遍历 obj 的所有键 key"]
    A --> B{"typeof obj[key] == 'object'?"}
    B -->|"是"| C["递归调用 undefinedToNull(obj[key])"]
    B -->|"否"| D{"obj[key] === undefined?"}
    C --> D
    D -->|"是"| E["将 obj[key] 赋值为 null"]
    D -->|"否"| F{"是否遍历完所有键?"}
    E --> F
    F -->|"否"| A
    F -->|"是"| Z(["返回修改后的 obj"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2775 Undefined to Null.js](./2775%20Undefined%20to%20Null.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/undefined-to-null/description/
 */

function undefinedToNull(obj) {
    for(const key in obj){
        if (typeof obj[key] === 'object') {
            obj[key] = undefinedToNull(obj[key]);
        }
        if (obj[key] === undefined) {
            obj[key] = null;
        }
    }
    return obj;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2775](https://leetcode.cn/problems/undefined-to-null/description/) · [LeetCode #2775](https://leetcode.com/problems/undefined-to-null/description/)。
