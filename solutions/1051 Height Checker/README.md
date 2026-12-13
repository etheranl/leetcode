# [1051. 高度检查器 (Height Checker)](https://leetcode.cn/problems/height-checker/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`冒泡排序`、`计数排序`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/height-checker/description/) · [LeetCode 英文题面](https://leetcode.com/problems/height-checker/description/) · [源码文件](./1051%20Height%20Checker.js)

## 题目描述

<p>学校打算为全体学生拍一张年度纪念照。根据要求，学生需要按照 <strong>非递减</strong> 的高度顺序排成一行。</p>

<p>排序后的高度情况用整数数组 <code>expected</code> 表示，其中 <code>expected[i]</code> 是预计排在这一行中第 <code>i</code> 位的学生的高度（<strong>下标从 0 开始</strong>）。</p>

<p>给你一个整数数组 <code>heights</code> ，表示 <strong>当前学生站位</strong> 的高度情况。<code>heights[i]</code> 是这一行中第 <code>i</code> 位学生的高度（<strong>下标从 0 开始</strong>）。</p>

<p>返回满足<em> </em><code>heights[i] != expected[i]</code> 的 <strong>下标数量</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>heights =&nbsp;[1,1,4,2,1,3]
<strong>输出：</strong>3 
<strong>解释：</strong>
高度：[1,1,<em><strong>4</strong></em>,2,<em><strong>1</strong></em>,<em><strong>3</strong></em>]
预期：[1,1,<em><strong>1</strong></em>,2,<em><strong>3</strong></em>,<em><strong>4</strong></em>]
下标 2 、4 、5 处的学生高度不匹配。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>heights = [5,1,2,3,4]
<strong>输出：</strong>5
<strong>解释：</strong>
高度：[<em><strong>5</strong></em>,<em><strong>1</strong></em>,<em><strong>2</strong></em>,<em><strong>3</strong></em>,<em><strong>4</strong></em>]
预期：[<em><strong>1</strong></em>,<em><strong>2</strong></em>,<em><strong>3</strong></em>,<em><strong>4</strong></em>,<em><strong>5</strong></em>]
所有下标的对应学生高度都不匹配。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>heights = [1,2,3,4,5]
<strong>输出：</strong>0
<strong>解释：</strong>
高度：[1,2,3,4,5]
预期：[1,2,3,4,5]
所有下标的对应学生高度都匹配。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= heights.length &lt;= 100</code></li>
	<li><code>1 &lt;= heights[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 不在位的学生数等于原序列与非降序排列在对应位置上不同的个数。 $n\le 100$，排序后逐位比较即可。
>
> 复制一份排序得到 $\textit{expected}$，统计与 $\textit{heights}$ 不等的下标个数。

我们可以先对学生的高度进行排序，然后比较排序后的高度和原始高度，统计不同的位置即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是学生的数量。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> The number of misplaced students is the number of positions where the array differs from its nondecreasing version. $n\le 100$, so sort and compare.
>
> A sorted copy $\textit{expected}$ is zipped with $\textit{heights}$ and mismatches are counted.

We can first sort the heights of the students, then compare the sorted heights with the original heights, and count the positions that are different.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of students.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 heights"]) --> A["复制并升序排序得到 expected"]
    A --> B["初始化不匹配计数 ans = 0"]
    B --> C["遍历下标 i = 0 到 n - 1"]
    C --> D{"heights[i] ≠ expected[i]?"}
    D -->|"是"| E["ans 加 1"]
    D -->|"否"| F["继续下一位置"]
    E --> C
    F --> C
    C -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

> 源码：[1051 Height Checker.js](./1051%20Height%20Checker.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/height-checker/description/
 */

/**
 * @param {number[]} heights
 * @return {number}
 */
function heightChecker(heights) {
    const expected = [
        ...heights
    ].sort((a, b)=>a - b);
    return heights.reduce((acc, cur, i)=>acc + (cur !== expected[i] ? 1 : 0), 0);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1051](https://leetcode.cn/problems/height-checker/description/) · [LeetCode #1051](https://leetcode.com/problems/height-checker/description/)。
