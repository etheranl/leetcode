# [2382. 删除操作后的最大子段和 (Maximum Segment Sum After Removals)](https://leetcode.cn/problems/maximum-segment-sum-after-removals/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`有序集合`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-segment-sum-after-removals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-segment-sum-after-removals/description/) · [源码文件](./2382%20Maximum%20Segment%20Sum%20After%20Removals.js)

## 题目描述

<p>给你两个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code> 和&nbsp;<code>removeQueries</code>&nbsp;，两者长度都为&nbsp;<code>n</code>&nbsp;。对于第&nbsp;<code>i</code>&nbsp;个查询，<code>nums</code>&nbsp;中位于下标&nbsp;<code>removeQueries[i]</code>&nbsp;处的元素被删除，将 <code>nums</code>&nbsp;分割成更小的子段。</p>

<p>一个 <strong>子段</strong>&nbsp;是 <code>nums</code>&nbsp;中连续 <strong>正</strong>&nbsp;整数形成的序列。<strong>子段和</strong>&nbsp;是子段中所有元素的和。</p>

<p>请你返回一个长度为 <code>n</code>&nbsp;的整数数组<em>&nbsp;</em><code>answer</code>&nbsp;，其中<em>&nbsp;</em><code>answer[i]</code>是第&nbsp;<code>i</code>&nbsp;次删除操作以后的&nbsp;<strong>最大</strong>&nbsp;子段和。</p>

<p><strong>注意：</strong>一个下标至多只会被删除一次。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,2,5,6,1], removeQueries = [0,3,2,4,1]
<b>输出：</b>[14,7,2,2,0]
<b>解释：</b>用 0 表示被删除的元素，答案如下所示：
查询 1 ：删除第 0 个元素，nums 变成 [0,2,5,6,1] ，最大子段和为子段 [2,5,6,1] 的和 14 。
查询 2 ：删除第 3 个元素，nums 变成 [0,2,5,0,1] ，最大子段和为子段 [2,5] 的和 7 。
查询 3 ：删除第 2 个元素，nums 变成 [0,2,0,0,1] ，最大子段和为子段 [2] 的和 2 。
查询 4 ：删除第 4 个元素，nums 变成 [0,2,0,0,0] ，最大子段和为子段 [2] 的和 2 。
查询 5 ：删除第 1 个元素，nums 变成 [0,0,0,0,0] ，最大子段和为 0 ，因为没有任何子段存在。
所以，我们返回 [14,7,2,2,0] 。</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [3,2,11,1], removeQueries = [3,2,1,0]
<b>输出：</b>[16,5,3,0]
<b>解释：</b>用 0 表示被删除的元素，答案如下所示：
查询 1 ：删除第 3 个元素，nums 变成 [3,2,11,0] ，最大子段和为子段 [3,2,11] 的和 16 。
查询 2 ：删除第 2 个元素，nums 变成 [3,2,0,0] ，最大子段和为子段 [3,2] 的和 5 。
查询 3 ：删除第 1 个元素，nums 变成 [3,0,0,0] ，最大子段和为子段 [3] 的和 3 。
查询 5 ：删除第 0 个元素，nums 变成 [0,0,0,0] ，最大子段和为 0 ，因为没有任何子段存在。
所以，我们返回 [16,5,3,0] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length == removeQueries.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= removeQueries[i] &lt; n</code></li>
	<li><code>removeQueries</code>&nbsp;中所有数字 <strong>互不相同</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：逆向思维 + 并查集

> **思考**
>
> 按给定顺序删点，每次询问剩余连续段的最大和。 $n \le 10^5$，正向删会反复切段。逆序加回则是合并。
>
> 从后往前把删除点重新插入，并用并查集与邻接已存在的点合并，维护段和。每次插入后的最大段和，对应上一次删除前的答案。

考虑**从后往前遍历**数组 $\textit{removeQueries}$ 中的每个元素 $i$，用并查集来维护以 $\textit{nums}[i]$ 所在的连续子数组的和。

遍历过程中：

对于 $\textit{removeQueries}$ 中的每一个 $i$，若下标 $i-1$ 对应的元素遍历过，可以将 $i-1$ 与 $i$ 进行合并，同理，若下标 $i+1$ 对应的元素也遍历过了，将 $i$ 与 $i+1$ 合并。合并过程中更新连通块的元素和。

时间复杂度 $O(n \log n)$。其中 $n$ 是 $\textit{nums}$ 中的元素个数。

相似题目：

- [2334. 元素值大于变化阈值的子数组](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2334.Subarray%20With%20Elements%20Greater%20Than%20Varying%20Threshold/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Delete indices in a given order and report the maximum remaining segment sum. $n \le 10^5$; deleting forward keeps splitting segments. Inserting backward is a merge.
>
> Reinsert deleted indices from the end, union with already-present neighbors, and maintain segment sums. The maximum after an insertion is the answer just before that deletion.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 removeQueries"]) --> A["逆序遍历 removeQueries，初始化并查集与最大段和 mx"]
    A --> B["将当前 mx 存入对应结果位，激活位置 idx"]
    B --> C{"相邻下标 idx-1 或 idx+1 已激活?"}
    C -->|"是"| D["并查集合并相邻段并累加段和"]
    C -->|"否"| E["保持单点段和 nums[idx]"]
    D --> F["更新 mx = max(mx, 当前段和)"]
    E --> F
    F --> Z(["逆序遍历结束，返回结果数组"])
```

## 代码实现 / Implementation

> 源码：[2382 Maximum Segment Sum After Removals.js](./2382%20Maximum%20Segment%20Sum%20After%20Removals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-segment-sum-after-removals/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} removeQueries
 * @return {number[]}
 */
var maximumSegmentSum = function(nums, removeQueries) {
  const n = nums.length;
  const result = new Array(n);
  const prefixSum = new Array(n + 1).fill(0);
  const parents = new Array(n).fill(-1);
  const sizes = new Array(n).fill(0);
  const sums = new Array(n).fill(0);
  let maxSum = 0;

  for (let i = 0; i < n; i++) {
    prefixSum[i + 1] = prefixSum[i] + nums[i];
  }

  for (let i = n - 1; i >= 0; i--) {
    result[i] = maxSum;
    const index = removeQueries[i];

    parents[index] = index;
    sizes[index] = 1;
    sums[index] = nums[index];

    if (index > 0 && parents[index - 1] !== -1) {
      const leftRoot = findRoot(parents, index - 1);
      const segmentSum = sums[leftRoot] + sums[index];

      parents[index] = leftRoot;
      sizes[leftRoot] += sizes[index];
      sums[leftRoot] = segmentSum;
    }

    if (index < n - 1 && parents[index + 1] !== -1) {
      const root = findRoot(parents, index);
      const rightRoot = findRoot(parents, index + 1);

      if (root !== rightRoot) {
        const segmentSum = sums[root] + sums[rightRoot];

        if (sizes[root] < sizes[rightRoot]) {
          parents[root] = rightRoot;
          sizes[rightRoot] += sizes[root];
          sums[rightRoot] = segmentSum;
        } else {
          parents[rightRoot] = root;
          sizes[root] += sizes[rightRoot];
          sums[root] = segmentSum;
        }
      }
    }

    maxSum = Math.max(maxSum, sums[findRoot(parents, index)]);
  }

  return result;
};

function findRoot(parents, x) {
  if (parents[x] !== x) {
    parents[x] = findRoot(parents, parents[x]);
  }
  return parents[x];
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2382](https://leetcode.cn/problems/maximum-segment-sum-after-removals/description/) · [LeetCode #2382](https://leetcode.com/problems/maximum-segment-sum-after-removals/description/)。
