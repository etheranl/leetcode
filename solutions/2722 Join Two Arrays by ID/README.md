# [2722. 根据 ID 合并两个数组 (Join Two Arrays by ID)](https://leetcode.cn/problems/join-two-arrays-by-id/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/join-two-arrays-by-id/description/) · [LeetCode 英文题面](https://leetcode.com/problems/join-two-arrays-by-id/description/) | 源码：[JavaScript](./2722%20Join%20Two%20Arrays%20by%20ID.js)

## 题目描述

<p>现给定两个数组 <code>arr1</code> 和 <code>arr2</code> ，返回一个新的数组 <code>joinedArray</code> 。两个输入数组中的每个对象都包含一个 <code>id</code> 字段。</p>

<p><code>joinedArray</code> 是一个通过 <code>id</code> 将 <code>arr1</code> 和 <code>arr2</code> 连接而成的数组。<code>joinedArray</code> 的长度应为唯一值 <code>id</code> 的长度。返回的数组应按 <code>id</code> <strong>升序</strong> 排序。</p>

<p>如果一个 <code>id</code> 存在于一个数组中但不存在于另一个数组中，则该对象应包含在结果数组中且不进行修改。</p>

<p>如果两个对象共享一个 <code>id</code> ，则它们的属性应进行合并：</p>

<ul>
	<li>如果一个键只存在于一个对象中，则该键值对应该包含在对象中。</li>
	<li>如果一个键在两个对象中都包含，则 <code>arr2</code> 中的值应覆盖 <code>arr1</code> 中的值。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>
arr1 = [
&nbsp;   {"id": 1, "x": 1},
&nbsp;   {"id": 2, "x": 9}
], 
arr2 = [
    {"id": 3, "x": 5}
]
<b>输出：</b>
[
&nbsp;   {"id": 1, "x": 1},
&nbsp;   {"id": 2, "x": 9},
    {"id": 3, "x": 5}
]
<b>解释：</b>没有共同的 id，因此将 arr1 与 arr2 简单地连接起来。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>
arr1 = [
    {"id": 1, "x": 2, "y": 3},
    {"id": 2, "x": 3, "y": 6}
], 
arr2 = [
    {"id": 2, "x": 10, "y": 20},
    {"id": 3, "x": 0, "y": 0}
]
<b>输出：</b>
[
    {"id": 1, "x": 2, "y": 3},
    {"id": 2, "x": 10, "y": 20},
&nbsp;   {"id": 3, "x": 0, "y": 0}
]
<b>解释：</b>id 为 1 和 id 为 3 的对象在结果数组中保持不变。id 为 2 的两个对象合并在一起。arr2 中的键覆盖 arr1 中的值。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>
arr1 = [
    {"id": 1, "b": {"b": 94},"v": [4, 3], "y": 48}
]
arr2 = [
    {"id": 1, "b": {"c": 84}, "v": [1, 3]}
]
<strong>输出：</strong> [
    {"id": 1, "b": {"c": 84}, "v": [1, 3], "y": 48}
]
<b>解释：</b>具有 id 为 1 的对象合并在一起。对于键 "b" 和 "v" ，使用 arr2 中的值。由于键 "y" 只存在于 arr1 中，因此取 arr1 的值。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>arr1 和 arr2 都是有效的 JSON 数组</code></li>
	<li><code>在 arr1 和 arr2 中都有唯一的键值 id</code></li>
	<li><code>2 &lt;= JSON.stringify(arr1).length &lt;= 10<sup>6</sup></code></li>
	<li><code>2 &lt;= JSON.stringify(arr2).length &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按 $id$ 合并两个对象数组，同 $id$ 时 $\textit{arr2}$ 覆盖 $\textit{arr1}$ 的字段。嵌套循环配对在长度较大时偏慢。
>
> 先把 $\textit{arr1}$ 收入以 $id$ 为键的映射，再遍历 $\textit{arr2}$：已有则 $\textit{Object}.\textit{assign}$ 覆盖，否则新开一项。$\textit{Object}.\textit{values}$ 只会把数组下标按数值提前，负数等非下标键仍保持插入顺序，因此取出值列表后还要按 $id$ 排序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Merge two object arrays on $id$, with $\textit{arr2}$ winning on conflicts. Nested pairing is slow on large inputs.
>
> Index $\textit{arr1}$ by $id$, then scan $\textit{arr2}$: $\textit{Object}.\textit{assign}$ into an existing record or insert a new one. $\textit{Object}.\textit{values}$ only sorts array indexes. Negative ids and other non-index keys stay in insertion order, so the rows are sorted by $id$ before returning.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr1 与 arr2"]) --> A["将 arr1 按 id 为键存入字典对象 d"]
    A --> B["遍历 arr2 中的每个对象 x"]
    B --> C{"字典中已存在 d[x.id]?"}
    C -->|"是"| D["Object.assign(d[x.id], x) 覆盖合并属性"]
    C -->|"否"| E["直接新增键值对 d[x.id] = x"]
    D --> F["取 Object.values(d) 并按 id 升序排序返回"]
    E --> F
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2722 Join Two Arrays by ID.js](./2722%20Join%20Two%20Arrays%20by%20ID.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/join-two-arrays-by-id/description/
 */

/**
 * @param {Array} arr1
 * @param {Array} arr2
 * @return {Array}
 */
function join(arr1, arr2) {
    const r = (acc, x)=>(acc[x.id] = x, acc);
    const d = arr1.reduce(r, {});
    arr2.forEach((x)=>{
        if (d[x.id]) {
            Object.assign(d[x.id], x);
        } else {
            d[x.id] = x;
        }
    });
    return Object.values(d).sort((a, b)=>a.id - b.id);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2722](https://leetcode.cn/problems/join-two-arrays-by-id/description/) · [LeetCode #2722](https://leetcode.com/problems/join-two-arrays-by-id/description/)。
