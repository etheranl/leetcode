# [2705. 精简对象 (Compact Object)](https://leetcode.cn/problems/compact-object/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/compact-object/description/) · [LeetCode 英文题面](https://leetcode.com/problems/compact-object/description/) | 源码：[JavaScript](./2705%20Compact%20Object.js)

## 题目描述

<p>现给定一个对象或数组 <code>obj</code>，返回一个 <strong>精简对象</strong> 。</p>

<p><strong>精简对象</strong> 与原始对象相同，只是将包含 <strong>假</strong> 值的键移除。该操作适用于对象及其嵌套对象。数组被视为索引作为键的对象。当 <code>Boolean(value)</code> 返回 <code>false</code> 时，值被视为 <strong>假</strong> 值。</p>

<p>你可以假设 <code>obj</code> 是 <code>JSON.parse</code> 的输出结果。换句话说，它是有效的 JSON。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>obj = [null, 0, false, 1]
<b>输出：</b>[1]
<b>解释：</b>数组中的所有假值已被移除。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>obj = {"a": null, "b": [false, 1]}
<b>输出：</b>{"b": [1]}
<b>解释：</b>obj["a"] 和 obj["b"][0] 包含假值，因此被移除。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>obj = [null, 0, 5, [0], [false, 16]]
<b>输出：</b>[5, [], [16]]
<b>解释：</b>obj[0], obj[1], obj[3][0], 和 obj[4][0] 包含假值，因此被移除。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>obj</code> 是一个有效的 JSON 对象</li>
	<li><code>2 &lt;= JSON.stringify(obj).length &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 需要去掉对象与数组中的假值，并递归处理嵌套结构。先序列化再过滤会破坏键的语义，且无法区分数组与普通对象。
>
> 非对象原样返回；数组先滤掉假值再对每个元素递归；普通对象只保留真值键，并对值继续压缩。这样空对象与空数组作为真值会被保留，符合题意。

如果 `obj` 不是对象或为空，函数会原封不动地返回，因为无需检查非对象值中的键。

如果 `obj` 是一个数组，它会使用 `obj.filter(Boolean)` 过滤掉虚假值（如 `null`、`undefined`、`false`、0、""），然后使用 `map(compactObject)` 对每个元素递归调用 `compactObject`。这样可以确保嵌套数组也被压缩。

如果 `obj` 是一个对象，则会创建一个新的空对象 `compactedObj`。它会遍历 `obj` 的所有键，并对每个键在相应的值上递归调用 `compactObject`，然后将结果存储在值变量中。如果值是真实的（即不是虚假的），它就会将其赋值给具有相应键的压缩对象。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Falsy entries must be dropped from both objects and arrays, including nested ones. Serializing first would lose key semantics and blur the array/object distinction.
>
> Non-objects are returned as-is. Arrays filter falsy items then recurse; plain objects keep only truthy values and compact them. Empty objects and arrays are truthy, so they stay, which matches the statement.

If `obj` is not an object or is null, the function will return it as is, because there's no need to check for keys in non-object values.

If `obj` is an array, it will use `obj.filter(Boolean)` to filter out falsy values (like `null`, `undefined`, `false`, 0, ""), then use `map(compactObject)` to recursively call `compactObject` on each element. This ensures that nested arrays are also compacted.

If `obj` is an object, it will create a new empty object `compactedObj`. It will iterate over all keys of `obj`, and for each key, it will recursively call `compactObject` on the corresponding value, then store the result in the value variable. If the value is truthy (i.e., not falsy), it will assign it to the compacted object with the corresponding key.

The time complexity is $O(n)$, and the space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 JSON 值 obj"]) --> A{"!obj 或非对象类型?"}
    A -->|"是"| Z1(["原样返回 obj"])
    A -->|"否"| B{"是否为数组?"}
    B -->|"是"| C["过滤假值后再对每项递归 compactObject"]
    B -->|"否"| D["遍历键值对，仅保留真值键并递归压缩值"]
    C --> Z2(["返回压缩后的对象或数组"])
    D --> Z2
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2705 Compact Object.js](./2705%20Compact%20Object.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/compact-object/description/
 */

/**
 * @param {Object|Array} obj
 * @return {Object|Array}
 */
var compactObject = function (obj) {
    if (!obj || typeof obj !== 'object') {
        return obj;
    }
    if (Array.isArray(obj)) {
        return obj.filter(Boolean).map(compactObject);
    }
    return Object.entries(obj).reduce((acc, [key, value]) => {
        if (value) {
            set(acc, key, compactObject(value));
        }
        return acc;
    }, {});
};

function set(target, key, value) {
    Object.defineProperty(target, key, {
        value,
        writable: true,
        enumerable: true,
        configurable: true,
    });
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2705](https://leetcode.cn/problems/compact-object/description/) · [LeetCode #2705](https://leetcode.com/problems/compact-object/description/)。
