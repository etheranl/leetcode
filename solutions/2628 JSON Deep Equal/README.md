# [2628. 完全相等的 JSON 对象 (JSON Deep Equal) 🔒](https://leetcode.cn/problems/json-deep-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/json-deep-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/json-deep-equal/description/) | 源码：[JavaScript](./2628%20JSON%20Deep%20Equal.js)

## 题目描述

<p>给定两个对象 <code>o1</code> 和 <code>o2</code> ，请你检查它们是否 <strong>完全相等</strong> 。</p>

<p>对于两个 <strong>完全相等</strong> 的对象，必须满足以下条件：</p>

<ul>
	<li>如果两个值都是原始类型，它们通过了&nbsp;<code>===</code> 等式检查，则认为这两个值是 <strong>完全相等</strong> 的。</li>
	<li>如果两个值都是数组，在它们具有相同元素且顺序相同，并且每个元素在这些条件下也 <strong>完全相等&nbsp;</strong>时，认为这两个值是&nbsp;<strong>完全相等</strong>&nbsp;的。</li>
	<li>如果两个值都是对象，在它们具有相同键，并且每个键关联的值在这些条件下也 <strong>完全相等</strong> 时，认为这两个值是 <strong>完全相等</strong> 的。</li>
</ul>

<p>你可以假设这两个对象都是 <code>JSON.parse</code> 的输出。换句话说，它们是有效的 <code>JSON</code> 。</p>

<p>请你在不使用 lodash 的 <code>_.isEqual()</code> 函数的前提下解决这个问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>o1 = {"x":1,"y":2}, o2 = {"x":1,"y":2}
<b>输出：</b>true
<b>输入：</b>键和值完全匹配。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>o1 = {"y":2,"x":1}, o2 = {"x":1,"y":2}
<b>输出：</b>true
<b>解释：</b>尽管键的顺序不同，但它们仍然完全匹配。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>o1 = {"x":null,"L":[1,2,3]}, o2 = {"x":null,"L":["1","2","3"]}
<b>输出：</b>false
<b>解释：</b>数字数组不同于字符串数组。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<b>输入：</b>o1 = true, o2 = false
<b>输出：</b>false
<b>解释：</b>true !== false</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= JSON.stringify(o1).length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= JSON.stringify(o2).length &lt;= 10<sup>5</sup></code></li>
	<li><code>maxNestingDepth &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 要比较任意 JSON 值，`===` 只能处理基本类型，对象与数组需递归。数组与普通对象不能互等，键集合也须一致。
>
> 先处理 `null` 与非对象；类型或「是否为数组」不同则否。数组按下标递归，对象按键递归，长度或键数不一致即失败。

我们先判断 `o1` 是否为空，或者 `o1` 是否非对象类型。如果是，则直接返回 `o1` 和 `o2` 是否相等。

否则，我们判断 `o1` 和 `o2` 的类型是否相同。如果不同，则返回 `false`。

接下来，我们判断 `o1` 和 `o2` 是否都是数组。如果不是，则返回 `false`。

如果是数组，则判断两个数组的长度是否相同。如果不同，则返回 `false`。否则，我们遍历两个数组对应位置的元素，递归调用 `areDeeplyEqual` 函数，判断两个元素是否相等。如果有一个元素不相等，则返回 `false`。否则，返回 `true`。

如果 `o1` 和 `o2` 都不是数组，则判断两个对象的键的个数是否相同。如果不同，则返回 `false`。否则，我们遍历 `o1` 的所有键，递归调用 `areDeeplyEqual` 函数，判断两个键对应的值是否相等。如果有一个键对应的值不相等，则返回 `false`。否则，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{o1}$ 和 $\textit{o2}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Arbitrary JSON values cannot be compared with `===` alone; objects and arrays need recursion. Arrays must not equal plain objects, and key sets must match.
>
> Handle `null` and non-objects first; reject a type or array/object mismatch. Recurse by index on arrays and by key on objects, failing on length or key-count differences.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 JSON 值 o1, o2"]) --> A{"o1 为 null 或非对象?"}
    A -->|"是"| B(["直接返回 o1 === o2"])
    A -->|"否"| C{"typeof 与 isArray 类型一致?"}
    C -->|"否"| D(["返回 false"])
    C -->|"是"| E{"两者均为数组?"}
    E -->|"是"| F["长度一致时逐下标递归比较元素"]
    E -->|"否"| G["键数量一致时逐键递归比较属性值"]
    F --> Z(["全部匹配返 true 否则返 false"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2628 JSON Deep Equal.js](./2628%20JSON%20Deep%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/json-deep-equal/description/
 */

function areDeeplyEqual(o1, o2) {
    if (o1 === null || typeof o1 !== 'object') {
        return o1 === o2;
    }
    if (typeof o1 !== typeof o2) {
        return false;
    }
    if (Array.isArray(o1) !== Array.isArray(o2)) {
        return false;
    }
    if (Array.isArray(o1)) {
        if (o1.length !== o2.length) {
            return false;
        }
        for(let i = 0; i < o1.length; i++){
            if (!areDeeplyEqual(o1[i], o2[i])) {
                return false;
            }
        }
        return true;
    } else {
        const keys1 = Object.keys(o1);
        const keys2 = Object.keys(o2);
        if (keys1.length !== keys2.length) {
            return false;
        }
        for (const key of keys1){
            if (!areDeeplyEqual(o1[key], o2[key])) {
                return false;
            }
        }
        return true;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2628](https://leetcode.cn/problems/json-deep-equal/description/) · [LeetCode #2628](https://leetcode.com/problems/json-deep-equal/description/)。
