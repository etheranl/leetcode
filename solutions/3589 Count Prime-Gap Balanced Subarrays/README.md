# [3589. 计数质数间隔平衡子数组 (Count Prime-Gap Balanced Subarrays)](https://leetcode.cn/problems/count-prime-gap-balanced-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`数学`、`数论`、`滑动窗口`、`单调队列`
>
> [力扣中文题面](https://leetcode.cn/problems/count-prime-gap-balanced-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-prime-gap-balanced-subarrays/description/) · [源码文件](./3589%20Count%20Prime-Gap%20Balanced%20Subarrays.js)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>。</p>

<p><strong>子数组</strong> 被称为 <strong>质数间隔平衡</strong>，如果：</p>

<ul>
	<li>其包含 <strong>至少两个质数</strong>，并且</li>
	<li>该 <strong>子数组</strong> 中 <strong>最大</strong> 和 <strong>最小</strong> 质数的差小于或等于 <code>k</code>。</li>
</ul>

<p>返回 <code>nums</code> 中质数间隔平衡子数组的数量。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>子数组</strong> 是数组中连续的 <strong>非空</strong> 元素序列。</li>
	<li>质数是大于 1 的自然数，它只有两个因数，即 1 和它本身。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>质数间隔平衡子数组有：</p>

<ul>
	<li><code>[2,3]</code>：包含 2 个质数（2 和 3），最大值 - 最小值 = <code>3 - 2 = 1 &lt;= k</code>。</li>
	<li><code>[1,2,3]</code>：包含 2 个质数（2 和 3）最大值 - 最小值 = <code>3 - 2 = 1 &lt;= k</code>。</li>
</ul>

<p>因此，答案为 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,3,5,7], k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>质数间隔平衡子数组有：</p>

<ul>
	<li><code>[2,3]</code>：包含 2 个质数（2 和 3），最大值 - 最小值 = <code>3 - 2 = 1 &lt;= k</code>.</li>
	<li><code>[2,3,5]</code>：包含 3&nbsp;个质数（2，3 和 5），最大值 - 最小值 = <code>5 - 2 = 3 &lt;= k</code>.</li>
	<li><code>[3,5]</code>：包含 2 个质数（3&nbsp;和 5），最大值 - 最小值&nbsp;=&nbsp;<code>5 - 3 = 2 &lt;= k</code>.</li>
	<li><code>[5,7]</code>：包含 2 个质数（5&nbsp;和 7），最大值 - 最小值 = <code>7 - 5 = 2 &lt;= k</code>.</li>
</ul>

<p>因此，答案为 4。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= k &lt;= 5 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子数组须含至少两个质数，且其中最大最小质数之差 $\le k$。 $n \le 5 \cdot 10^4$，应对质数位置做双指针。
>
> 预处理质数标记后，维护窗口内质数的最小、最大；当差超过 $k$ 时右移左端。对每个右端，合法左端形成一个区间，该区间内每个起点都给出一个平衡子数组，注意还要保证窗口内至少两个质数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subarray must contain at least two primes whose max–min gap is at most $k$. $n \le 5 \cdot 10^4$ suggests two pointers on prime positions.
>
> Sieve-mark primes, and keep the min and max prime inside a window; advance the left end when the gap exceeds $k$. For each right end the legal left ends form an interval, each giving one balanced subarray, provided the window still holds two primes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与阈值 k"]) --> A["埃氏筛预处理质数标记表"]
    A --> B["滑动窗口右移 r 并记录窗口内质数下标"]
    B --> C["用单调队列维护窗口内最大与最小质数值"]
    C --> D{"maxPrime - minPrime 大于 k?"}
    D -->|"是"| E["右移左边界 l 并弹出过期质数"]
    E --> D
    D -->|"否"| F{"窗口内至少有 2 个质数?"}
    F -->|"是"| G["累加倒数第二个质数位置 - l + 1"]
    F -->|"否"| B
    G --> Z(["返回平衡子数组总数"])
```

## 代码实现 / Implementation

> 源码：[3589 Count Prime-Gap Balanced Subarrays.js](./3589%20Count%20Prime-Gap%20Balanced%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-prime-gap-balanced-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var primeSubarray = function(nums, k) {
  const n = nums.length;
  let maxVal = 2;
  for (let i = 0; i < n; i++) {
    if (nums[i] > maxVal) maxVal = nums[i];
  }

  const isPrime = new Uint8Array(maxVal + 1).fill(1);
  isPrime[0] = 0;
  isPrime[1] = 0;
  for (let i = 2; i * i <= maxVal; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= maxVal; j += i) isPrime[j] = 0;
    }
  }

  const idxs = new Int32Array(n);
  const maxDq = new Int32Array(n);
  const minDq = new Int32Array(n);
  let iH = 0, iT = 0;
  let maxH = 0, maxT = 0;
  let minH = 0, minT = 0;

  let ans = 0;
  let left = 0;
  for (let right = 0; right < n; right++) {
    const x = nums[right];
    if (isPrime[x]) {
      idxs[iT++] = right;
      while (maxT > maxH && nums[maxDq[maxT - 1]] <= x) maxT--;
      maxDq[maxT++] = right;
      while (minT > minH && nums[minDq[minT - 1]] >= x) minT--;
      minDq[minT++] = right;
      while (nums[maxDq[maxH]] - nums[minDq[minH]] > k) {
        if (maxDq[maxH] === left) maxH++;
        if (minDq[minH] === left) minH++;
        if (idxs[iH] === left) iH++;
        left++;
      }
    }
    if (iT - iH >= 2) {
      ans += idxs[iT - 2] - left + 1;
    }
  }
  return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3589](https://leetcode.cn/problems/count-prime-gap-balanced-subarrays/description/) · [LeetCode #3589](https://leetcode.com/problems/count-prime-gap-balanced-subarrays/description/)。
