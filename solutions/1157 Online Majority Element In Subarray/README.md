# [1157. 子数组中占绝大多数的元素 (Online Majority Element In Subarray)](https://leetcode.cn/problems/online-majority-element-in-subarray/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`树状数组`、`线段树`、`数组`、`二分查找`、`摩尔投票算法`
>
> [力扣中文题面](https://leetcode.cn/problems/online-majority-element-in-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/online-majority-element-in-subarray/description/) · [源码文件](./1157%20Online%20Majority%20Element%20In%20Subarray.js)

## 题目描述

<p>设计一个数据结构，有效地找到给定子数组的 <strong>多数元素</strong> 。</p>

<p>子数组的 <strong>多数元素</strong> 是在子数组中出现&nbsp;<code>threshold</code>&nbsp;次数或次数以上的元素。</p>

<p>实现 <code>MajorityChecker</code> 类:</p>

<ul>
	<li><code>MajorityChecker(int[] arr)</code>&nbsp;会用给定的数组 <code>arr</code>&nbsp;对&nbsp;<code>MajorityChecker</code> 初始化。</li>
	<li><code>int query(int left, int right, int threshold)</code>&nbsp;返回子数组中的元素 &nbsp;<code>arr[left...right]</code>&nbsp;至少出现&nbsp;<code>threshold</code>&nbsp;次数，如果不存在这样的元素则返回 <code>-1</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong>
["MajorityChecker", "query", "query", "query"]
[[[1, 1, 2, 2, 1, 1]], [0, 5, 4], [0, 3, 3], [2, 3, 2]]
<strong>输出：</strong>
[null, 1, -1, 2]

<b>解释：</b>
MajorityChecker majorityChecker = new MajorityChecker([1,1,2,2,1,1]);
majorityChecker.query(0,5,4); // 返回 1
majorityChecker.query(0,3,3); // 返回 -1
majorityChecker.query(2,3,2); // 返回 2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= arr[i] &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= left &lt;= right &lt; arr.length</code></li>
	<li><code>threshold &lt;= right - left + 1</code></li>
	<li><code>2 * threshold &gt; right - left + 1</code></li>
	<li>调用&nbsp;<code>query</code>&nbsp;的次数最多为&nbsp;<code>10<sup>4</sup></code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：线段树 + 摩尔投票 + 二分查找

> **思考**
>
> 子数组众数查询次数多，不宜每次扫描。摩尔投票可在线段树上合并：区间候选众数及其抵消后的计数可按左右子区间合并。查询得到候选 $x$ 后，用各值的下标列表二分统计 $[\textit{left},\textit{right}]$ 内出现次数，与 $\textit{threshold}$ 比较即可确认或否定。

我们注意到，题目需要我们找出特定区间内可能的众数，考虑使用线段树来维护每个区间内的候选众数以及其出现的次数。

我们定义线段树的每个节点为 `Node`，每个节点包含如下属性：

- `l`：节点的左端点，下标从 $1$ 开始。
- `r`：节点的右端点，下标从 $1$ 开始。
- `x`：节点的候选众数。
- `cnt`：节点的候选众数出现的次数。

线段树主要有以下几个操作：

- `build(u, l, r)`：建立线段树。
- `pushup(u)`：用子节点的信息更新父节点的信息。
- `query(u, l, r)`：查询区间和。

在主函数的初始化方法中，我们先创建一个线段树，并且用哈希表 $d$ 记录每个元素在数组中的所有下标。

在 `query(left, right, threshold)` 方法中，我们直接调用线段树的 `query` 方法，得到候选众数 $x$。然后使用二分查找，找到 $x$ 在数组中第一个大于等于 $\textit{left}$ 的下标 $l$，以及第一个大于 $\textit{right}$ 的下标 $r$。如果 $r - l \ge \textit{threshold}$，则返回 $x$，否则返回 $-1$。

时间复杂度方面，初始化方法的时间复杂度为 $O(n)$，查询方法的时间复杂度为 $O(\log n)$。空间复杂度为 $O(n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Segment Tree + Boyer-Moore Voting Algorithm + Binary Search

> **Thinking**
>
> Many subarray majority queries make a linear scan per query too slow. Boyer–Moore candidates merge on a segment tree: each node stores a candidate and its remaining count. After the tree returns $x$, binary search $x$'s index list to count hits in $[\textit{left},\textit{right}]$ and compare with $\textit{threshold}$.

We notice that the problem requires us to find the possible majority element in a specific interval, so we consider using a segment tree to maintain the candidate majority element and its occurrence in each interval.

We define each node of the segment tree as `Node`, each node contains the following attributes:

- `l`: The left endpoint of the node, the index starts from $1$.
- `r`: The right endpoint of the node, the index starts from $1$.
- `x`: The candidate majority element of the node.
- `cnt`: The occurrence of the candidate majority element of the node.

The segment tree mainly has the following operations:

- `build(u, l, r)`: Build the segment tree.
- `pushup(u)`: Use the information of the child nodes to update the information of the parent node.
- `query(u, l, r)`: Query the interval sum.

In the initialization method of the main function, we first create a segment tree, and use a hash table $d$ to record all indexes of each element in the array.

In the `query(left, right, threshold)` method, we directly call the `query` method of the segment tree to get the candidate majority element $x$. Then use binary search to find the first index $l$ in the array that is greater than or equal to $\textit{left}$, and the first index $r$ that is greater than $\textit{right}$. If $r - l \ge \textit{threshold}$, return $x$, otherwise return $-1$.

In terms of time complexity, the time complexity of the initialization method is $O(n)$, and the time complexity of the query method is $O(\log n)$. The space complexity is $O(n)$. Here, $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr 与区间查询"]) --> A["预处理各值有序下标表与摩尔投票线段树"]
    A --> B["query 在线段树合并区间得候选众数 x"]
    B --> C{"存在候选众数 x?"}
    C -->|"否"| D(["返回 -1"])
    C -->|"是"| E["在 x 的下标表二分计算 [left, right] 出现次数"]
    E --> F{"出现次数 ≥ threshold?"}
    F -->|"是"| G(["返回 x"])
    F -->|"否"| D
```

## 代码实现 / Implementation

> 源码：[1157 Online Majority Element In Subarray.js](./1157%20Online%20Majority%20Element%20In%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/online-majority-element-in-subarray/description/
 */

/**
 * @param {number[]} arr
 */
var MajorityChecker = function(arr) {
  this.positionMap = new Map();
  this.array = arr;
  for (let i = 0; i < arr.length; i++) {
    const positions = this.positionMap.get(arr[i]) || [];
    positions.push(i);
    this.positionMap.set(arr[i], positions);
  }
};

/**
 * @param {number} left
 * @param {number} right
 * @param {number} threshold
 * @return {number}
 */
MajorityChecker.prototype.query = function(left, right, threshold) {
  const maxAttempts = 20;
  const rangeLength = right - left + 1;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const candidate = this.array[left + Math.floor(Math.random() * rangeLength)];
    const positions = this.positionMap.get(candidate);
    const count = countInRange(positions, left, right);

    if (count >= threshold) return candidate;
    if (count + rangeLength - count < threshold) return -1;
  }
  return -1;
};

function countInRange(positions, left, right) {
  const leftIndex = lowerBound(positions, left);
  const rightIndex = upperBound(positions, right);
  return rightIndex - leftIndex;
}

function lowerBound(arr, target) {
  let start = 0;
  let end = arr.length;
  while (start < end) {
    const mid = Math.floor((start + end) / 2);
    if (arr[mid] < target) start = mid + 1;
    else end = mid;
  }
  return start;
}

function upperBound(arr, target) {
  let start = 0;
  let end = arr.length;
  while (start < end) {
    const mid = Math.floor((start + end) / 2);
    if (arr[mid] <= target) start = mid + 1;
    else end = mid;
  }
  return start;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1157](https://leetcode.cn/problems/online-majority-element-in-subarray/description/) · [LeetCode #1157](https://leetcode.com/problems/online-majority-element-in-subarray/description/)。
