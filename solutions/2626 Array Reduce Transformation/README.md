# [2626. 数组归约运算 (Array Reduce Transformation)](https://leetcode.cn/problems/array-reduce-transformation/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/array-reduce-transformation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/array-reduce-transformation/description/) | 源码：[JavaScript](./2626%20Array%20Reduce%20Transformation.js)

## 题目描述

<p>给定一个整数数组 <code>nums</code>、一个 reducer 函数 <code>fn</code> 和一个初始值 <code>init</code>，返回通过依次对数组的每个元素执行 <code>fn</code> 函数得到的最终结果。</p>

<p>通过以下操作实现这个结果：<code>val = fn(init, nums[0])，val = fn(val, nums[1])，val = fn(val, nums[2])，...</code> 直到处理数组中的每个元素。然后返回 <code>val</code> 的最终值。</p>

<p>如果数组的长度为 0，则函数应返回 <code>init</code>。</p>

<p>请你在不使用内置数组方法的&nbsp;<code>Array.reduce</code>&nbsp;前提下解决这个问题。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>
nums = [1,2,3,4]
fn = function sum(accum, curr) { return accum + curr; }
init = 0
<strong>输出：</strong>10
<strong>解释：</strong>
初始值为 init=0 。
(0) + nums[0] = 1
(1) + nums[1] = 3
(3) + nums[2] = 6
(6) + nums[3] = 10
Val 最终值为 10。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong> 
nums = [1,2,3,4]
fn = function sum(accum, curr) { return accum + curr * curr; }
init = 100
<strong>输出：</strong>130
<strong>解释：</strong>
初始值为 init=100 。
(100) + nums[0]^2 = 101
(101) + nums[1]^2 = 105
(105) + nums[2]^2 = 114
(114) + nums[3]^2 = 130
Val 最终值为 130。
</pre>

<p><strong class="example">示例3:</strong></p>

<pre>
<strong>输入：</strong> 
nums = []
fn = function sum(accum, curr) { return 0; }
init = 25
<strong>输出：</strong>25
<b>解释：</b>这是一个空数组，所以返回 init 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>0 &lt;= init &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 禁止使用内置 `reduce`，需从初值开始依次折叠。空数组应返回 $\textit{init}$，故循环体可以为空。
>
> 设累加器为 $\textit{init}$，对每个元素执行 $fn(\textit{acc},x)$ 并写回。顺序与原生 reduce 一致。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Built-in `reduce` is forbidden; we fold from the initializer. An empty array must return $\textit{init}$, so the loop may do nothing.
>
> Start from $\textit{init}$ and replace the accumulator with $fn(\textit{acc},x)$ for each element, matching native left-fold order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, fn, init"]) --> A["初始化累加器 acc = init"]
    A --> B["按顺序遍历 nums 中元素 x"]
    B --> C["调用归约函数更新 acc = fn(acc, x)"]
    C --> D{"是否遍历完所有元素?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回最终累加值 acc"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2626 Array Reduce Transformation.js](./2626%20Array%20Reduce%20Transformation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/array-reduce-transformation/description/
 */

/**
 * @param {number[]} nums
 * @param {Function} fn
 * @param {number} init
 * @return {number}
 */
function reduce(nums, fn, init) {
    let acc = init;
    for (const x of nums){
        acc = fn(acc, x);
    }
    return acc;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2626](https://leetcode.cn/problems/array-reduce-transformation/description/) · [LeetCode #2626](https://leetcode.com/problems/array-reduce-transformation/description/)。
