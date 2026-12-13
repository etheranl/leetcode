# [3500. 将数组分割为子数组的最小代价 (Minimum Cost to Divide Array Into Subarrays)](https://leetcode.cn/problems/minimum-cost-to-divide-array-into-subarrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-divide-array-into-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays/description/) · [源码文件](./3500%20Minimum%20Cost%20to%20Divide%20Array%20Into%20Subarrays.js)

## 题目描述

<p>给你两个长度相等的整数数组&nbsp;<code>nums</code> 和 <code>cost</code>，和一个整数 <code>k</code>。</p>

<p>你可以将 <code>nums</code> 分割成多个子数组。第 <code>i</code>&nbsp;个子数组由元素 <code>nums[l..r]</code> 组成，其代价为：</p>

<ul>
	<li><code>(nums[0] + nums[1] + ... + nums[r] + k * i) * (cost[l] + cost[l + 1] + ... + cost[r])</code>。</li>
</ul>

<p><strong>注意</strong>，<code>i</code> 表示子数组的顺序：第一个子数组为 1，第二个为 2，依此类推。</p>

<p>返回通过任何有效划分得到的 <strong>最小</strong> 总代价。</p>

<p><strong>子数组</strong> 是一个连续的 <b>非空</b> 元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,4], cost = [4,6,6], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">110</span></p>

<p><strong>解释：</strong></p>
将 <code>nums</code> 分割为子数组 <code>[3, 1]</code> 和 <code>[4]</code>&nbsp;，得到最小总代价。

<ul>
	<li>第一个子数组 <code>[3,1]</code> 的代价是 <code>(3 + 1 + 1 * 1) * (4 + 6) = 50</code>。</li>
	<li>第二个子数组 <code>[4]</code> 的代价是 <code>(3 + 1 + 4 + 1 * 2) * 6 = 60</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,8,5,1,14,2,2,12,1], cost = [7,2,8,4,2,2,1,1,2], k = 7</span></p>

<p><strong>输出：</strong> 985</p>

<p><strong>解释：</strong></p>
将 <code>nums</code> 分割为子数组 <code>[4, 8, 5, 1]</code>&nbsp;，<code>[14, 2, 2]</code> 和 <code>[12, 1]</code>&nbsp;，得到最小总代价。

<ul>
	<li>第一个子数组 <code>[4, 8, 5, 1]</code> 的代价是 <code>(4 + 8 + 5 + 1 + 7 * 1) * (7 + 2 + 8 + 4) = 525</code>。</li>
	<li>第二个子数组 <code>[14, 2, 2]</code> 的代价是 <code>(4 + 8 + 5 + 1 + 14 + 2 + 2 + 7 * 2) * (2 + 2 + 1) = 250</code>。</li>
	<li>第三个子数组 <code>[12, 1]</code> 的代价是 <code>(4 + 8 + 5 + 1 + 14 + 2 + 2 + 12 + 1 + 7 * 3) * (1 + 2) = 210</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>cost.length == nums.length</code></li>
	<li><code>1 &lt;= nums[i], cost[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 划分方案数为 $2^{n-1}$，而 $n \le 1000$，枚举全部切分不可行。第 $i$ 段 $[l,r]$ 的代价为 $(\textit{prefN}[r] + k \cdot i) \cdot (\textit{prefC}[r] - \textit{prefC}[l-1])$，只依赖前缀和与段序号。
>
> 为此定义将前 $j$ 个元素划分的最小代价，枚举上一段终点即可在 $O(n^2)$ 内递推。代价中与段数线性相关的 $k \cdot i$ 可并入同一前缀和框架，无需另建图模型。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> There are $2^{n-1}$ partitions and $n \le 1000$, so enumerating every cut is infeasible. The cost of the $i$-th segment $[l,r]$ is $(\textit{prefN}[r] + k \cdot i) \cdot (\textit{prefC}[r] - \textit{prefC}[l-1])$, which depends only on prefix sums and the segment index.
>
> Define the minimum cost of partitioning the first $j$ elements and enumerate the previous cut; the recurrence is $O(n^2)$. The $k \cdot i$ term is linear in the number of segments and stays inside the same prefix-sum framework.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、cost 与常数 k"]) --> A["计算前缀和 p1 与 p2，初始化 dp[0]=0"]
    A --> B["枚举当前段右端点 j = 1..n"]
    B --> C["枚举上一段终点 i 小于 j，合并段号偏移 k×(p2[n]-p2[j])"]
    C --> D["取最优转移更新 dp[j]"]
    D --> B
    B -->|"递推完成"| Z(["返回最小总代价 dp[n]"])
```

## 代码实现 / Implementation

> 源码：[3500 Minimum Cost to Divide Array Into Subarrays.js](./3500%20Minimum%20Cost%20to%20Divide%20Array%20Into%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function(nums, cost, k) {
  const n = nums.length;
  const p1 = new Float64Array(n + 1);
  const p2 = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    p1[i + 1] = p1[i] + nums[i];
    p2[i + 1] = p2[i] + cost[i];
  }
  const hullA = [];
  const hullB = [];
  let head = 0;

  const isBad = (a1, b1, a2, b2, a3, b3) =>
    BigInt(b2 - b3) * BigInt(a2 - a1) >= BigInt(b1 - b2) * BigInt(a3 - a2);

  let dp = 0;
  for (let i = n - 1; i >= 0; i--) {
    const a = -p1[i + 1];
    const b = dp + p1[i + 1] * p2[i + 1];
    while (
      hullA.length - head >= 2 &&
      isBad(
        hullA[hullA.length - 2],
        hullB[hullB.length - 2],
        hullA[hullA.length - 1],
        hullB[hullB.length - 1],
        a,
        b
      )
    ) {
      hullA.pop();
      hullB.pop();
    }
    hullA.push(a);
    hullB.push(b);

    const x = p2[i];
    while (
      head + 1 < hullA.length &&
      hullA[head + 1] * x + hullB[head + 1] <= hullA[head] * x + hullB[head]
    ) {
      head++;
    }
    dp = hullA[head] * x + hullB[head] + k * (p2[n] - p2[i]);
  }
  return dp;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3500](https://leetcode.cn/problems/minimum-cost-to-divide-array-into-subarrays/description/) · [LeetCode #3500](https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays/description/)。
