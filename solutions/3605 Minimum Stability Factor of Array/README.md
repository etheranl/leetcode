# [3605. 数组的最小稳定性因子 (Minimum Stability Factor of Array)](https://leetcode.cn/problems/minimum-stability-factor-of-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`线段树`、`数组`、`数学`、`二分查找`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-stability-factor-of-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-stability-factor-of-array/description/) · [源码文件](./3605%20Minimum%20Stability%20Factor%20of%20Array.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>maxC</code>。</p>

<p>如果一个&nbsp;<strong>子数组&nbsp;</strong>的所有元素的最大公因数（简称 HCF）&nbsp;<strong>大于或等于</strong> 2，则称该子数组是<strong>稳定的</strong>。</p>

<p>一个数组的&nbsp;<strong>稳定性因子&nbsp;</strong>定义为其&nbsp;<strong>最长&nbsp;</strong>稳定子数组的长度。</p>

<p>你 <strong>最多</strong> 可以修改数组中的 <code>maxC</code> 个元素为任意整数。</p>

<p>在最多 <code>maxC</code> 次修改后，返回数组的&nbsp;<strong>最小&nbsp;</strong>可能稳定性因子。如果没有稳定的子数组，则返回 0。</p>

<p><strong>注意:</strong></p>

<ul>
	<li><strong>子数组&nbsp;</strong>是数组中连续的元素序列。</li>
	<li>数组的&nbsp;<strong>最大公因数（HCF）</strong>是能同时整除数组中所有元素的最大整数。</li>
	<li>如果长度为 1 的 <strong>子数组</strong> 中唯一元素大于等于 2，那么它是稳定的，因为&nbsp;<code>HCF([x]) = x</code>。</li>
</ul>

<div class="notranslate" style="all: initial;">&nbsp;</div>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,5,10], maxC = 1</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>稳定的子数组 <code>[5, 10]</code> 的 <code>HCF = 5</code>，其稳定性因子为 2。</li>
	<li>由于 <code>maxC = 1</code>，一个最优策略是将 <code>nums[1]</code> 改为 <code>7</code>，得到 <code>nums = [3, 7, 10]</code>。</li>
	<li>现在，没有长度大于 1 的子数组的 <code>HCF &gt;= 2</code>。因此，最小可能稳定性因子是 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,6,8], maxC = 2</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>子数组 <code>[2, 6, 8]</code> 的 <code>HCF = 2</code>，其稳定性因子为 3。</li>
	<li>由于 <code>maxC = 2</code>，一个最优策略是将 <code>nums[1]</code> 改为 3，并将 <code>nums[2]</code> 改为 5，得到 <code>nums = [2, 3, 5]</code>。</li>
	<li>现在，没有长度大于 1 的子数组的 <code>HCF &gt;= 2</code>。因此，最小可能稳定性因子是 1。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,4,9,6], maxC = 1</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>稳定的子数组有：
	<ul>
		<li><code>[2, 4]</code> 的 <code>HCF = 2</code>，稳定性因子为 2。</li>
		<li><code>[9, 6]</code> 的 <code>HCF = 3</code>，稳定性因子为 2。</li>
	</ul>
	</li>
	<li>由于 <code>maxC = 1</code>，由于存在两个独立的稳定子数组，稳定性因子 2 无法被进一步降低。因此，最小可能稳定性因子是 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= maxC &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 稳定性因子是最长「区间 $\gcd\ge 2$」的长度。至多修改 $\textit{maxC}$ 个位置后要最小化该长度。枚举修改方案不可行。
>
> 若长度 $L$ 可通过不超过 $\textit{maxC}$ 次修改使所有长为 $L+1$ 的窗口不再稳定，则更短的目标也可行，因此对答案二分。
>
> 区间 $\gcd$ 可用稀疏表在常数时间求出。判定时扫描每个长度为 $\textit{mid}+1$ 的窗口，若 $\gcd\ge 2$ 则必须在窗口内修改一点；将修改点尽量靠右，以便覆盖后续重叠窗口，所需修改次数与 $\textit{maxC}$ 比较即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The stability factor is the length of the longest subarray whose $\gcd$ is at least $2$. After at most $\textit{maxC}$ edits we want that length minimized. Enumerating edits is impossible.
>
> If a length $L$ can be forced so that every window of length $L+1$ is unstable using at most $\textit{maxC}$ edits, every smaller target is feasible, so the answer is binary-searched.
>
> Range $\gcd$ is $O(1)$ with a sparse table. For a candidate $\textit{mid}$, scan windows of length $\textit{mid}+1$ and edit one position in each window whose $\gcd$ is at least $2$. Place the edit as far right as possible to cover later overlapping windows, then compare the edit count with $\textit{maxC}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与修改上限 maxC"]) --> A["预处理稀疏表以 O(1) 查询区间 GCD"]
    A --> B["二分最大稳定长度 mid"]
    B --> C["贪心扫描长为 mid + 1 的区间计算 GCD"]
    C --> D{"区间 GCD ≥ 2?"}
    D -->|"是"| E["在区间右端修改一点 次数加一并跳过重叠段"]
    D -->|"否"| F["左端点右移一位继续检查"]
    E --> G{"总修改次数 ≤ maxC?"}
    F --> G
    G --> Z(["收敛后返回最小稳定因子"])
```

## 代码实现 / Implementation

> 源码：[3605 Minimum Stability Factor of Array.js](./3605%20Minimum%20Stability%20Factor%20of%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-stability-factor-of-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} maxC
 * @return {number}
 */
var minStable = function(nums, maxC) {
  const gcd = (a, b) => {
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  };

  const n = nums.length;
  const k = 31 - Math.clz32(n);
  const st = Array.from({ length: k + 1 }, () => new Int32Array(n));
  for (let j = 0; j < n; j++) st[0][j] = nums[j];
  for (let i = 1; i <= k; i++) {
    const half = 1 << (i - 1);
    const limit = n - (1 << i) + 1;
    const prev = st[i - 1];
    const curr = st[i];
    for (let j = 0; j < limit; j++) {
      curr[j] = gcd(prev[j], prev[j + half]);
    }
  }

  const query = (l, r) => {
    const p = 31 - Math.clz32(r - l + 1);
    return gcd(st[p][l], st[p][r - (1 << p) + 1]);
  };

  const exceedsMaxC = (len) => {
    let cnt = 0;
    for (let i = 0; i + len - 1 < n; ) {
      if (query(i, i + len - 1) >= 2) {
        cnt++;
        if (cnt > maxC) return true;
        i += len;
      } else {
        i++;
      }
    }
    return false;
  };

  let left = 1;
  let right = n;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (exceedsMaxC(mid)) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return right;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3605](https://leetcode.cn/problems/minimum-stability-factor-of-array/description/) · [LeetCode #3605](https://leetcode.com/problems/minimum-stability-factor-of-array/description/)。
