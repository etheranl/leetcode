# [2631. 分组 (Group By)](https://leetcode.cn/problems/group-by/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/group-by/description/) · [LeetCode 英文题面](https://leetcode.com/problems/group-by/description/) | 源码：[JavaScript](./2631%20Group%20By.js)

## 题目描述

<p>请你编写一段可应用于所有数组的代码，使任何数组调用 <code>array. groupBy(fn)</code> 方法时，它返回对该数组 <strong>分组后</strong> 的结果。</p>

<p>数组 <strong>分组</strong> 是一个对象，其中的每个键都是 <code>fn(arr[i])</code> 的输出的一个数组，该数组中含有原数组中具有该键的所有项。</p>

<p>提供的回调函数 <code>fn</code> 将接受数组中的项并返回一个字符串类型的键。</p>

<p>每个值列表的顺序应该与元素在数组中出现的顺序相同。任何顺序的键都是可以接受的。</p>

<p>请在不使用 lodash 的&nbsp;<code>_.groupBy</code> 函数的前提下解决这个问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>
array = [
&nbsp; {"id":"1"},
&nbsp; {"id":"1"},
&nbsp; {"id":"2"}
], 
fn = function (item) { 
&nbsp; return item.id; 
}
<b>输出：</b>
{ 
&nbsp; "1": [{"id": "1"}, {"id": "1"}], &nbsp; 
&nbsp; "2": [{"id": "2"}] 
}
<strong>解释：</strong>
输出来自函数 array.groupBy(fn)。
分组选择方法是从数组中的每个项中获取 "id" 。
有两个 "id" 为 1 的对象。所以将这两个对象都放在第一个数组中。
有一个 "id" 为 2 的对象。所以该对象被放到第二个数组中。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>
array = [
&nbsp; [1, 2, 3],
&nbsp; [1, 3, 5],
&nbsp; [1, 5, 9]
]
fn = function (list) { 
&nbsp; return String(list[0]); 
}
<b>输出：</b>
{ 
&nbsp; "1": [[1, 2, 3], [1, 3, 5], [1, 5, 9]] 
}
<strong>解释：</strong>
数组可以是任何类型的。在本例中，分组选择方法是将键定义为数组中的第一个元素。
所有数组的第一个元素都是1，所以它们被组合在一起。
{
  "1": [[1, 2, 3], [1, 3, 5], [1, 5, 9]]
}
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输出：</b>
array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
fn = function (n) { 
&nbsp; return String(n &gt; 5);
}
<strong>输入：</strong>
{
&nbsp; "true": [6, 7, 8, 9, 10],
&nbsp; "false": [1, 2, 3, 4, 5]
}
<strong>解释：</strong>
分组选择方法是根据每个数字是否大于 5 来分割数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= array.length &lt;= 10<sup>5</sup></code></li>
	<li><code>fn 返回一个字符串</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按回调返回的键归类元素。若先收集全部键再二次扫描，多一遍遍历。一次 `reduce` 即可边算键边推入对应数组。
>
> 键不存在时新建列表，存在则追加，最终得到分组对象。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Elements must be grouped by a callback key. Collecting keys first would take a second pass. One `reduce` computes the key and pushes into that bucket.
>
> Create a list on the first sighting of a key and append afterwards.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 arr.groupBy(fn)"]) --> A["在 Array.prototype 上执行 reduce 初始化 acc={}"]
    A --> B["遍历数组元素 item 并计算键 key = fn(item)"]
    B --> C{"acc 是否已有自有属性 key?"}
    C -->|"是"| D["将 item 推入已有分组列表 acc[key]"]
    C -->|"否"| E["创建新分组 acc[key] = [item]"]
    D -->|"继续遍历"| B
    E -->|"继续遍历"| B
    B -->|"遍历完成"| Z(["返回分组对象 acc"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2631 Group By.js](./2631%20Group%20By.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/group-by/description/
 */

/**
 * @param {Function} fn
 * @return {Object}
 */
Array.prototype.groupBy = function(fn) {
    return this.reduce((acc, item)=>{
        const key = fn(item);
        if (Object.prototype.hasOwnProperty.call(acc, key)) {
            own(acc, key).push(item);
        } else {
            set(acc, key, [
                item
            ]);
        }
        return acc;
    }, {});
};
function own(target, key) {
    return Object.getOwnPropertyDescriptor(target, key)?.value;
}
function set(target, key, value) {
    Object.defineProperty(target, key, {
        value,
        writable: true,
        enumerable: true,
        configurable: true
    });
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2631](https://leetcode.cn/problems/group-by/description/) · [LeetCode #2631](https://leetcode.com/problems/group-by/description/)。
