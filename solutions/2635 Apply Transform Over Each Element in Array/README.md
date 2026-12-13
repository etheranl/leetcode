# [2635. 转换数组中的每个元素 (Apply Transform Over Each Element in Array)](https://leetcode.cn/problems/apply-transform-over-each-element-in-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-transform-over-each-element-in-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-transform-over-each-element-in-array/description/) | 源码：[JavaScript](./2635%20Apply%20Transform%20Over%20Each%20Element%20in%20Array.js)

## 题目描述

<p>编写一个函数，这个函数接收一个整数数组&nbsp;<code>arr</code> 和一个映射函数&nbsp; <code>fn</code>&nbsp;，通过该映射函数返回一个新的数组。</p>

<p>返回数组的创建语句应为 <code>returnedArray[i] = fn(arr[i], i)</code>&nbsp;。</p>

<p>请你在不使用内置方法&nbsp;<code>Array.map</code>&nbsp;的前提下解决这个问题。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3], fn = function plusone(n) { return n + 1; }
<strong>输出：</strong>[2,3,4]
<strong>解释： </strong>
const newArray = map(arr, plusone); // [2,3,4]
此映射函数返回值是将数组中每个元素的值加 1。
</pre>

<p><strong class="example">示例</strong><strong class="example"> 2:</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3], fn = function plusI(n, i) { return n + i; }
<strong>输出：</strong>[1,3,5]
<strong>解释：</strong>此映射函数返回值根据输入数组索引增加每个值。
</pre>

<p><strong class="example">示例&nbsp;3:</strong></p>

<pre>
<strong>输入：</strong>arr = [10,20,30], fn = function constant() { return 42; }
<strong>输出：</strong>[42,42,42]
<strong>解释：</strong>此映射函数返回值恒为 42。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= arr.length &lt;= 1000</code></li>
	<li><code><font face="monospace">-10<sup>9</sup>&nbsp;&lt;= arr[i] &lt;= 10<sup>9</sup></font></code></li>
	<li><font face="monospace"><code>fn</code> 返回一个整数。</font></li>
</ul>
<span style="display:block"><span style="height:0px"><span style="position:absolute">​​​​​​</span></span></span>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 不能使用 `Array.map`。题目允许原地改写，按线下标调用 $fn$ 写回即可，无需另开数组。

我们遍历数组 $\textit{arr}$，对于每个元素 $\textit{arr}[i]$，将其替换为 $fn(\textit{arr}[i], i)$。最后返回数组 $\textit{arr}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: traversal

> **Thinking**
>
> `Array.map` is forbidden. In-place writes are allowed, so we replace each index with $fn(\textit{arr}[i],i)$ and return the same array.

We traverse the array $\textit{arr}$, for each element $\textit{arr}[i]$, replace it with $fn(\textit{arr}[i], i)$. Finally, return the array $\textit{arr}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr 与映射函数 fn"]) --> A["初始化索引 i = 0"]
    A --> B{"i 小于 arr.length?"}
    B -->|"否"| Z(["返回原地修改后的 arr"])
    B -->|"是"| C["计算新值并原地覆写 arr[i] = fn(arr[i], i)"]
    C --> D["递增索引 i += 1"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2635 Apply Transform Over Each Element in Array.js](./2635%20Apply%20Transform%20Over%20Each%20Element%20in%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-transform-over-each-element-in-array/description/
 */

/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
function map(arr, fn) {
    for(let i = 0; i < arr.length; ++i){
        arr[i] = fn(arr[i], i);
    }
    return arr;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2635](https://leetcode.cn/problems/apply-transform-over-each-element-in-array/description/) · [LeetCode #2635](https://leetcode.com/problems/apply-transform-over-each-element-in-array/description/)。
