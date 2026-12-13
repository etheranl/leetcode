# [2759. 将 JSON 字符串转换为对象 (Convert JSON String to Object) 🔒](https://leetcode.cn/problems/convert-json-string-to-object/description/)

> **难度**：困难 (`Hard`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-json-string-to-object/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-json-string-to-object/description/) | 源码：[JavaScript](./2759%20Convert%20JSON%20String%20to%20Object.js)

## 题目描述

<p>给定一个字符串 <code>str</code> ，返回 JSON 解析后的 <code>parsedStr</code> 。你可以假设 <code>str</code> 是一个有效的 JSON 字符串，因此它只包含字符串、数字、数组、对象、布尔值和 null。<code>str</code> 不会包含不可见字符和转义字符。</p>

<p>请在不使用内置的 <code>JSON.parse</code> 方法的情况下解决此问题。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>str = '{"a":2,"b":[1,2,3]}'
<b>输出：</b>{"a":2,"b":[1,2,3]}
<b>解释：</b>返回由 JSON 字符串表示的对象。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>str = 'true'
<b>输出：</b>true
<b>解释：</b>原始类型是有效的 JSON。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>str = '[1,5,"false",{"a":2}]'
<b>输出：</b>[1,5,"false",{"a":2}]
<b>解释：</b>返回由 JSON 字符串表示的数组。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>str</code> 是一个有效的 JSON 字符串</li>
	<li><code>1 &lt;= str.length &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 在禁止 $\textit{eval}$ 与 $\textit{JSON}.\textit{parse}$ 的前提下解析一段合法 JSON。正则切分难以处理嵌套与转义。
>
> 维护下标 $i$，按当前字符分派：对象、数组、字符串、数字与三个字面量各写一个递归下降函数。字符串处理反斜杠，复合结构在逗号与闭合括号处结束，从根调用一次即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Parse a well-formed JSON string without $\textit{eval}$ or $\textit{JSON}.\textit{parse}$. Splitting with regular expressions does not handle nesting or escapes.
>
> Keep an index $i$ and dispatch on the current character: recursive parsers for objects, arrays, strings, numbers, and the three literals. Strings honor backslashes; composites stop at commas or closing brackets. One call from the root parses the value.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入合法 JSON 字符串 str"]) --> A["维护全局扫描下标 i = 0，定义主分派 parseValue"]
    A --> B{"查看当前字符 str[i] 类型"}
    B -->|"左花括号"| C["parseObject：循环读取键与冒号并递归值"]
    B -->|"左方括号"| D["parseArray：循环递归元素直到右方括号"]
    B -->|"双引号或字面量"| E["调用 parseString / parseNumber / 字面量解析"]
    C --> Z(["返回解析后的 JavaScript 值"])
    D --> Z
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2759 Convert JSON String to Object.js](./2759%20Convert%20JSON%20String%20to%20Object.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-json-string-to-object/description/
 */

function jsonParse(str) {
    const n = str.length;
    let i = 0;
    const parseTrue = ()=>{
        i += 4;
        return true;
    };
    const parseFalse = ()=>{
        i += 5;
        return false;
    };
    const parseNull = ()=>{
        i += 4;
        return null;
    };
    const parseNumber = ()=>{
        let s = '';
        while(i < n){
            const c = str[i];
            if (c === ',' || c === '}' || c === ']') {
                break;
            }
            s += c;
            i++;
        }
        return Number(s);
    };
    const parseArray = ()=>{
        const arr = [];
        i++;
        while(i < n){
            const c = str[i];
            if (c === ']') {
                i++;
                break;
            }
            if (c === ',') {
                i++;
                continue;
            }
            const value = parseValue();
            arr.push(value);
        }
        return arr;
    };
    const parseString = ()=>{
        let s = '';
        i++;
        while(i < n){
            const c = str[i];
            if (c === '"') {
                i++;
                break;
            }
            if (c === '\\') {
                i++;
                s += str[i];
            } else {
                s += c;
            }
            i++;
        }
        return s;
    };
    const parseObject = ()=>{
        const obj = {};
        i++;
        while(i < n){
            const c = str[i];
            if (c === '}') {
                i++;
                break;
            }
            if (c === ',') {
                i++;
                continue;
            }
            const key = parseString();
            i++;
            const value = parseValue();
            Object.defineProperty(obj, key, {
                value,
                writable: true,
                enumerable: true,
                configurable: true
            });
        }
        return obj;
    };
    const parseValue = ()=>{
        const c = str[i];
        if (c === '{') {
            return parseObject();
        }
        if (c === '[') {
            return parseArray();
        }
        if (c === '"') {
            return parseString();
        }
        if (c === 't') {
            return parseTrue();
        }
        if (c === 'f') {
            return parseFalse();
        }
        if (c === 'n') {
            return parseNull();
        }
        return parseNumber();
    };
    return parseValue();
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2759](https://leetcode.cn/problems/convert-json-string-to-object/description/) · [LeetCode #2759](https://leetcode.com/problems/convert-json-string-to-object/description/)。
