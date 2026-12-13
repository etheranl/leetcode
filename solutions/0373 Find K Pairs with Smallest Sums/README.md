# [373. 查找和最小的 K 对数字 (Find K Pairs with Smallest Sums)](https://leetcode.cn/problems/find-k-pairs-with-smallest-sums/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-k-pairs-with-smallest-sums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-k-pairs-with-smallest-sums/description/) · [源码文件](./373%20Find%20K%20Pairs%20with%20Smallest%20Sums.js)

## 题目描述

<p>给定两个以 <strong>非递减顺序排列</strong> 的整数数组 <code>nums1</code> 和<strong> </strong><code>nums2</code><strong>&nbsp;</strong>,&nbsp;以及一个整数 <code>k</code><strong>&nbsp;</strong>。</p>

<p>定义一对值&nbsp;<code>(u,v)</code>，其中第一个元素来自&nbsp;<code>nums1</code>，第二个元素来自 <code>nums2</code><strong>&nbsp;</strong>。</p>

<p>请找到和最小的 <code>k</code>&nbsp;个数对&nbsp;<code>(u<sub>1</sub>,v<sub>1</sub>)</code>, <code>&nbsp;(u<sub>2</sub>,v<sub>2</sub>)</code> &nbsp;... &nbsp;<code>(u<sub>k</sub>,v<sub>k</sub>)</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums1 = [1,7,11], nums2 = [2,4,6], k = 3
<strong>输出:</strong> [[1,2],[1,4],[1,6]]
<strong>解释: </strong>返回序列中的前 3 对数：
     [1,2],[1,4],[1,6],[7,2],[7,4],[11,2],[7,6],[11,4],[11,6]
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入: </strong>nums1 = [1,1,2], nums2 = [1,2,3], k = 2
<strong>输出: </strong>[[1,1],[1,1]]
<strong>解释: </strong>返回序列中的前 2 对数：
&nbsp;    [1,1],[1,1],[1,2],[2,1],[1,2],[2,2],[1,3],[1,3],[2,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums1[i], nums2[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums1</code> 和 <code>nums2</code> 均为 <strong>升序排列</strong></li>
	<li><meta charset="UTF-8" /><code>1 &lt;= k &lt;= 10<sup>4</sup></code></li>
	<li><code>k &lt;=&nbsp;nums1.length *&nbsp;nums2.length</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两升序数组中和最小的 $k$ 对。枚举全部对再排序为 $O(mn \log(mn))$。固定 $\textit{nums1}[i]$ 后， $j$ 增大则和增大，可用堆弹出当前最小并只扩展 $j+1$。
>
> 先把 $(\textit{nums1}[i]+\textit{nums2}[0], i, 0)$ 对 $i<k$ 入堆。每次弹出一对，若 $j+1$ 合法则压入同 $i$ 的下一列。至多 $k$ 次弹出。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The $k$ pairs of smallest sums from two sorted arrays. Sorting all pairs is $O(mn \log(mn))$. For fixed $i$, increasing $j$ increases the sum, so a heap pops the current minimum and only advances $j$.
>
> Push $(\textit{nums1}[i]+\textit{nums2}[0], i, 0)$ for $i<k$. Each pop, if $j+1$ exists, pushes the next column of the same $i$. At most $k$ pops.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入升序数组 nums1、nums2 与 k"]) --> A["将 (nums1[i]+nums2[0], i, 0) 对 i 小于 k 入小根堆"]
    A --> B{"结果集不足 k 且小根堆非空?"}
    B -->|"是"| C["弹出当前最小和数对 (sum, i, j) 加入结果"]
    C --> D{"下标 j + 1 小于 nums2.length?"}
    D -->|"是"| E["将 (nums1[i]+nums2[j+1], i, j+1) 压入堆"]
    D -->|"否"| B
    E --> B
    B -->|"否"| Z(["返回前 k 小数对列表"])
```

## 代码实现 / Implementation

> 源码：[373 Find K Pairs with Smallest Sums.js](./373%20Find%20K%20Pairs%20with%20Smallest%20Sums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-k-pairs-with-smallest-sums/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number[][]}
 */
var kSmallestPairs = function (nums1, nums2, k) {
  const heap = new Heap((x, y) => x[0] - y[0]), result = [];
  for (let i = 0; i < Math.min(nums1.length, k); i++) heap.push([nums1[i] + nums2[0], i, 0]);
  while (result.length < k && heap.size) {
    const [, i, j] = heap.pop();
    result.push([nums1[i], nums2[j]]);
    if (j + 1 < nums2.length) heap.push([nums1[i] + nums2[j + 1], i, j + 1]);
  }
  return result;
};

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #373](https://leetcode.cn/problems/find-k-pairs-with-smallest-sums/description/) · [LeetCode #373](https://leetcode.com/problems/find-k-pairs-with-smallest-sums/description/)。
