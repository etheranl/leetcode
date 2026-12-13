# [3956. M 个非重叠子数组最大和 I (Maximum Sum of M Non-Overlapping Subarrays I)](https://leetcode.cn/problems/maximum-sum-of-m-non-overlapping-subarrays-i/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`二分查找`、`动态规划`、`前缀和`、`滑动窗口`、`单调队列`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-of-m-non-overlapping-subarrays-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-i/description/) · [源码文件](./3956%20Maximum%20Sum%20of%20M%20Non-Overlapping%20Subarrays%20I.js)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，以及三个整数 <code>m</code>、<code>l</code> 和 <code>r</code>。</p>

<p>你的任务是从 <code>nums</code> 中选择<strong>&nbsp;至少&nbsp;</strong>一个且&nbsp;<strong>至多</strong> <code>m</code> 个&nbsp;<strong>互不重叠的子数组</strong>，并满足：</p>

<ul>
	<li>每个被选择的&nbsp;<strong>子数组</strong>&nbsp;的长度都在 <code>[l, r]</code> 范围内（包含两端）。</li>
	<li>所有被选择<strong>&nbsp;子数组&nbsp;</strong>的总和&nbsp;<strong>最大</strong>&nbsp;。</li>
</ul>

<p>返回你能够取得的&nbsp;<strong>最大&nbsp;</strong>总和。</p>

<p><strong>子数组</strong>&nbsp;是数组中一个连续的<b>&nbsp;非空</b>&nbsp;元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,1,-5,2], m = 2, l = 1, r = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>一种最优策略是：</p>

<ul>
	<li>选择子数组 <code>[4, 1]</code>，其和为 <code>4 + 1 = 5</code>；再选择子数组 <code>[2]</code>，其和为 2。两个子数组的长度都在 <code>[l, r]</code> 范围内。</li>
	<li>这些子数组的总和为 <code>5 + 2 = 7</code>，这是在至多 <code>m = 2</code> 个子数组下能够取得的最大总和。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,0,3,4], m = 2, l = 1, r = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p>一种最优策略是：</p>

<ul>
	<li>选择子数组 <code>[1]</code>，其和为 <code>1</code>；再选择子数组 <code>[3, 4]</code>，其和为 <code>3 + 4 = 7</code>。两个子数组的长度都在 <code>[l, r]</code> 范围内。</li>
	<li>这些子数组的总和为 <code>1 + 7 = 8</code>，这是在至多 <code>m = 2</code> 个子数组下能够取得的最大总和。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-1,7,-4], m = 1, l = 2, r = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择 <code>nums</code> 中的子数组 <code>[-1, 7]</code>，其长度在 <code>[l, r]</code> 范围内。</li>
	<li>该子数组的总和为 <code>-1 + 7 = 6</code>，这是在至多 <code>m = 1</code> 个子数组下能够取得的最大总和。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-3,-4,-1], m = 2, l = 1, r = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 的所有子数组和均为负数。最优策略是选择子数组 <code>[-1]</code>，它的长度在 <code>[l, r]</code> 范围内。</li>
	<li>该子数组的总和为 -1，这是在至多 <code>m = 2</code> 个子数组下能够取得的最大总和。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 1000</code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= m &lt;= n</code></li>
	<li><code>1 &lt;= l &lt;= r &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 至多 $m$ 段、每段长度在 $[l,r]$，求段和最大。若 DP 再枚举段长，复杂度随 $n,m,r-l$ 而定；I 的数据通常允许 $O(nm(r-l))$ 或前缀和优化后的 $O(nm)$。
>
> 令 $f[i][t]$ 为前 $i$ 个元素至多用 $t$ 段的最大和，转移为不选 $f[i-1][t]$，或枚举最后一段 $[j,i)$ 且长度合法时 $f[j][t-1]+(s_i-s_j)$。至少选一段，答案取 $t\ge 1$ 的最大。
>
> 仓库中该题尚无实现代码，思考止于该段划分 DP。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> At most $m$ non-overlapping segments of length in $[l,r]$ should maximize the sum of their sums. A DP that also enumerates length is governed by $n,m,r-l$; part I typically allows $O(nm(r-l))$ or an $O(nm)$ prefix-sum form.
>
> Let $f[i][t]$ be the best sum on the first $i$ elements with at most $t$ segments: skip as $f[i-1][t]$, or end a legal segment $[j,i)$ as $f[j][t-1]+(s_i-s_j)$. The answer is the best among $t\ge 1$.
>
> This directory has no implemented solution yet; the walkthrough stops at that partition DP.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、段数 m 与段长 [l, r]"]) --> A["预处理前缀和数组 prefix"]
    A --> B["设 f[i][t] 为前 i 项至多选 t 段的最大和"]
    B --> C["按段数 t 分层转移"]
    C --> D["维护单调队列保存合法窗口内最大 f[j][t-1] - prefix[j]"]
    D --> E["比较不选当前项与队头加 prefix[i] 更新 f[i][t]"]
    E --> C
    C -->|"完成 m 层"| Z(["返回跨各段数的最大和"])
```

## 代码实现 / Implementation

> 源码：[3956 Maximum Sum of M Non-Overlapping Subarrays I.js](./3956%20Maximum%20Sum%20of%20M%20Non-Overlapping%20Subarrays%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} m
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var maximumSum = function(nums, m, l, r) {
  const n = nums.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];

  const dq = new Int32Array(n + 1);
  const dpVal = new Float64Array(n + 1);
  const dpCnt = new Int32Array(n + 1);

  const bestSingle = () => {
    let result = -Infinity;
    let head = 0, tail = 0;
    for (let i = 1; i <= n; i++) {
      const j = i - l;
      if (j >= 0) {
        const pj = prefix[j];
        while (head < tail && prefix[dq[tail - 1]] >= pj) tail--;
        dq[tail++] = j;
      }
      while (head < tail && dq[head] < i - r) head++;
      if (head < tail) {
        const cand = prefix[i] - prefix[dq[head]];
        if (cand > result) result = cand;
      }
    }
    return result;
  };

  const evaluate = (penalty) => {
    dpVal[0] = 0;
    dpCnt[0] = 0;
    let head = 0, tail = 0;
    for (let i = 1; i <= n; i++) {
      const j = i - l;
      if (j >= 0) {
        const vj = dpVal[j] - prefix[j];
        const cj = dpCnt[j];
        while (head < tail) {
          const b = dq[tail - 1];
          const vb = dpVal[b] - prefix[b];
          if (vj > vb || (vj === vb && cj < dpCnt[b])) tail--;
          else break;
        }
        dq[tail++] = j;
      }
      while (head < tail && dq[head] < i - r) head++;
      let bestV = dpVal[i - 1];
      let bestC = dpCnt[i - 1];
      if (head < tail) {
        const f = dq[head];
        const candV = (dpVal[f] - prefix[f]) + prefix[i] - penalty;
        const candC = dpCnt[f] + 1;
        if (candV > bestV || (candV === bestV && candC < bestC)) {
          bestV = candV;
          bestC = candC;
        }
      }
      dpVal[i] = bestV;
      dpCnt[i] = bestC;
    }
    return [dpVal[n], dpCnt[n]];
  };

  const single = bestSingle();
  const [dp0, cnt0] = evaluate(0);
  if (cnt0 === 0) return single;
  if (cnt0 <= m) return dp0;

  let left = 1, right = single;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (evaluate(mid)[1] <= m) right = mid - 1;
    else left = mid + 1;
  }
  return evaluate(left)[0] + m * left;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3956](https://leetcode.cn/problems/maximum-sum-of-m-non-overlapping-subarrays-i/description/) · [LeetCode #3956](https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-i/description/)。
