# [2634. 过滤数组中的元素 (Filter Elements from Array)](https://leetcode.cn/problems/filter-elements-from-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/filter-elements-from-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/filter-elements-from-array/description/) | 源码：[JavaScript](./2634%20Filter%20Elements%20from%20Array.js)

## 题目描述

<p>给定一个整数数组&nbsp;<code>arr</code> 和一个过滤函数 <code>fn</code>，并返回一个过滤后的数组 <code>filteredArr</code> 。</p>

<p><code>fn</code> 函数接受一个或两个参数：</p>

<ul>
	<li><code>arr[i]</code> - <code>arr</code> 中的数字</li>
	<li><code>i</code> - <code>arr[i]</code> 的索引</li>
</ul>

<p><code>filteredArr</code> 应该只包含使表达式 <code>fn(arr[i], i)</code> 的值为 <strong>真值</strong> 的 <code>arr</code> 中的元素。<strong>真值</strong> 是指 <code>Boolean(value)</code>&nbsp;返回参数为&nbsp;<code>true</code> 的值。</p>

<p>请在不使用内置的 <code>Array.filter</code> 方法的情况下解决该问题。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [0,10,20,30], fn = function greaterThan10(n) { return n &gt; 10; }
<b>输出：</b> [20,30]
<b>解释：</b>
const newArray = filter(arr, fn); // [20, 30]
过滤函数过滤掉不大于 10 的值</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>arr = [1,2,3], fn = function firstIndex(n, i) { return i === 0; }
<b>输出：</b>[1]
<strong>解释：</strong>
过滤函数 fn 也可以接受每个元素的索引
在这种情况下，过滤函数删除索引不为 0 的元素
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>arr = [-2,-1,0,1,2], fn = function plusOne(n) { return n + 1 }
<b>输出：</b>[-2,0,1,2]
<strong>解释：</strong>
像 0 这样的假值应被过滤掉
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= arr.length &lt;= 1000</code></li>
	<li><code><font face="monospace">-10<sup>9</sup>&nbsp;&lt;= arr[i] &lt;= 10<sup>9</sup></font></code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 不能调用 `Array.filter`，须按真值回调筛选。一次顺序扫描即可保留满足 $fn(\textit{arr}[i],i)$ 的元素，并维持相对次序。

我们遍历数组 $\textit{arr}$，对于每个元素 $\textit{arr}[i]$，如果 $fn(\textit{arr}[i], i)$ 为真，则将其加入答案数组中。最后返回答案数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> `Array.filter` is disallowed. One sequential scan keeps elements for which $fn(\textit{arr}[i],i)$ is truthy, preserving order.

We traverse the array $\textit{arr}$ and for each element $\textit{arr}[i]$, if $fn(\textit{arr}[i], i)$ is true, we add it to the answer array. Finally, we return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr 与过滤函数 fn"]) --> A["初始化结果数组 ans = []"]
    A --> B["从 i = 0 到 n-1 顺序遍历元素"]
    B --> C{"fn(arr[i], i) 为真?"}
    C -->|"是"| D["将 arr[i] 推入 ans"]
    C -->|"否"| E{"是否到达末尾?"}
    D --> E
    E -->|"否"| B
    E -->|"是"| Z(["返回过滤后的数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2634 Filter Elements from Array.js](./2634%20Filter%20Elements%20from%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/filter-elements-from-array/description/
 */

/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
function filter(arr, fn) {
    const ans = [];
    for(let i = 0; i < arr.length; ++i){
        if (fn(arr[i], i)) {
            ans.push(arr[i]);
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2634](https://leetcode.cn/problems/filter-elements-from-array/description/) · [LeetCode #2634](https://leetcode.com/problems/filter-elements-from-array/description/)。
