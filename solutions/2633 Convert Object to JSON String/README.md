# [2633. 将对象转换为 JSON 字符串 (Convert Object to JSON String) 🔒](https://leetcode.cn/problems/convert-object-to-json-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-object-to-json-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-object-to-json-string/description/) | 源码：[JavaScript](./2633%20Convert%20Object%20to%20JSON%20String.js)

## 题目描述

<p>现给定一个值，返回该值的有效 JSON 字符串。你可以假设这个值只包括字符串、整数、数组、对象、布尔值和 null。返回的字符串不能包含额外的空格。键的返回顺序应该与 <code>Object.keys()</code> 的顺序相同。</p>

<p>请你在不使用内置方法 <code>JSON.stringify</code> 的前提下解决这个问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>object = {"y":1,"x":2}
<strong>输出：</strong>{"y":1,"x":2}
<strong>解释：</strong>
返回该对象的 JSON 表示形式。
注意，键的返回顺序应该与 Object.keys() 的顺序相同。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>object = {"a":"str","b":-12,"c":true,"d":null}
<strong>输出：</strong>{"a":"str","b":-12,"c":true,"d":null}
<strong>解释：</strong>
JSON 的基本类型是字符串、数字型、布尔值和 null。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>object = {"key":{"a":1,"b":[{},null,"Hello"]}}
<strong>输出：</strong>{"key":{"a":1,"b":[{},null,"Hello"]}}
<strong>解释：</strong>
对象和数组可以包括其他对象和数组。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>object = true
<strong>输出：</strong>true
<strong>解释：</strong>
基本类型是有效的输入</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>value</code>&nbsp;是一个有效的 JSON 值</li>
	<li><code>1 &lt;= JSON.stringify(object).length &lt;= 10<sup>5</sup></code></li>
	<li><code>maxNestingLevel &lt;= 1000</code></li>
	<li>所有字符串只包含字母数字字符</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 禁止 `JSON.stringify`，需按类型输出合法 JSON 文本。对象与数组互相嵌套，必须递归。输入保证无循环。
>
> `null`、字符串、数字、布尔各有字面格式；数组与对象分别加括号并递归序列化键值，键同样走字符串规则。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> `JSON.stringify` is forbidden, so each type must emit valid JSON text. Nested objects and arrays require recursion; the input is acyclic.
>
> `null`, strings, numbers, and booleans have fixed literals; arrays and objects wrap recursive entries, and keys reuse the string rule.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入对象 object"]) --> A{"判断数据类型?"}
    A -->|"null"| B(["返回字符串 'null'"])
    A -->|"string"| C(["返回双引号包裹字符串"])
    A -->|"number/boolean"| D(["调用 toString() 返回字面量"])
    A -->|"Array"| E["递归序列化各元素并用方括号拼接"]
    A -->|"Object"| F["递归序列化自有键值对并用花括号拼接"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2633 Convert Object to JSON String.js](./2633%20Convert%20Object%20to%20JSON%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-object-to-json-string/description/
 */

function jsonStringify(object) {
    if (object === null) {
        return 'null';
    }
    if (typeof object === 'string') {
        return `"${object}"`;
    }
    if (typeof object === 'number' || typeof object === 'boolean') {
        return object.toString();
    }
    if (Array.isArray(object)) {
        return `[${object.map(jsonStringify).join(',')}]`;
    }
    if (typeof object === 'object') {
        return `{${Object.entries(object).map(([key, value])=>`${jsonStringify(key)}:${jsonStringify(value)}`).join(',')}}`;
    }
    return '';
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2633](https://leetcode.cn/problems/convert-object-to-json-string/description/) · [LeetCode #2633](https://leetcode.com/problems/convert-object-to-json-string/description/)。
