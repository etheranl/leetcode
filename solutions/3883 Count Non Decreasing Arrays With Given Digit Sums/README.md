# [3883. 统计满足数位和数组的非递减数组数目 (Count Non Decreasing Arrays With Given Digit Sums)](https://leetcode.cn/problems/count-non-decreasing-arrays-with-given-digit-sums/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-non-decreasing-arrays-with-given-digit-sums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-non-decreasing-arrays-with-given-digit-sums/description/) · [源码文件](./3883%20Count%20Non%20Decreasing%20Arrays%20With%20Given%20Digit%20Sums.js)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>digitSum</code>。</p>

<p>如果一个长度为 <code>n</code> 的数组 <code>arr</code> 满足以下条件，则认为它是 <strong>有效</strong> 的：</p>

<ul>
	<li><code>0 &lt;= arr[i] &lt;= 5000</code></li>
	<li>它是 <strong>非递减</strong> 的。</li>
	<li><code>arr[i]</code> 的 <strong>数位和</strong> <strong>等于</strong> <code>digitSum[i]</code>。</li>
</ul>

<p>返回一个整数，表示 <strong>不同的有效数组</strong> 的数量。由于答案可能很大，请将其对 <code>10<sup>9</sup> + 7</code> 取模后返回。</p>

<p>如果一个数组的每个元素都大于或等于它的前一个元素（如果存在），则称该数组是 <strong>非递减</strong> 的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">digitSum = [25,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>数位和为 25 的数字有 799、889、898、979、988 和 997。</p>

<p>数位和为 1 且可以出现在这些值之后同时保持数组非递减的唯一数字是 1000。</p>

<p>因此，有效数组为 <code>[799, 1000]</code>、<code>[889, 1000]</code>、<code>[898, 1000]</code>、<code>[979, 1000]</code>、<code>[988, 1000]</code> 和 <code>[997, 1000]</code>。</p>

<p>因此，答案是 6。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">digitSum = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>有效数组为 <code>[1]</code>、<code>[10]</code>、<code>[100]</code> 和 <code>[1000]</code>。</p>

<p>因此，答案是 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">digitSum = [2,49,23]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>在范围 [0, 5000] 内没有数位和为 49 的整数。因此，答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= digitSum.length &lt;= 1000</code></li>
	<li><code>0 &lt;= digitSum[i] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 构造非递减、 $0 \le \textit{arr}[i] \le 5000$ 且数位和等于 $\textit{digitSum}[i]$ 的数组个数。 $n \le 1000$，数位和 $\le 50$。
>
> 相邻非递减把问题收成按位置选值，且当前值 $\ge$ 上一个。每个数位和对应有限个候选整数。
>
> 可对每个和预处理合法数，再 DP：位置 $i$、上一个取值，转移为不小于它的候选。
>
> 模 $10^9+7$。值上界 $5000$，需控制状态，按候选排序后前缀和加速转移。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count nondecreasing arrays with $0 \le \textit{arr}[i] \le 5000$ whose digit sums equal $\textit{digitSum}[i]$. $n \le 1000$ and digit sums $\le 50$.
>
> Monotonicity reduces the task to choosing a value at each index no smaller than the previous. Each digit sum has finitely many candidates.
>
> Precompute legal numbers per sum, then DP on index and last value, moving to a candidate at least as large.
>
> Modulo $10^9+7$. Values go up to $5000$, so sort candidates and use prefix sums to speed transitions.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 digitSum"]) --> A["预处理 DIGIT_SUM_LOOKUP[s]: 0..5000 中数位和为 s 的有序表"]
    A --> B["初始化第 0 位各候选值方案数为 1"]
    B --> C["逐位遍历 digitSum[i]，构造上一层候选方案的前缀和"]
    C --> D["对当前候选值 v，双指针定位不大于 v 的上层前缀和并取模"]
    D --> C
    C -->|"处理完所有位"| Z(["累加末位所有候选方案数 mod 10^9+7 返回"])
```

## 代码实现 / Implementation

> 源码：[3883 Count Non Decreasing Arrays With Given Digit Sums.js](./3883%20Count%20Non%20Decreasing%20Arrays%20With%20Given%20Digit%20Sums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-non-decreasing-arrays-with-given-digit-sums/description/
 */

const DIGIT_SUM_LOOKUP = (() => {
  const res = Array.from({ length: 51 }, () => []);
  for (let i = 0; i <= 5000; i++) {
    let x = i, s = 0;
    while (x > 0) {
      s += x % 10;
      x = Math.floor(x / 10);
    }
    res[s].push(i);
  }
  return res;
})();

/**
 * @param {number[]} digitSum
 * @return {number}
 */
var countArrays = function(digitSum) {
  const MOD = 1000000007;
  let dp = [[0, 1]];
  for (let idx = 0; idx < digitSum.length; idx++) {
    const vals = DIGIT_SUM_LOOKUP[digitSum[idx]];
    if (!vals || vals.length === 0) return 0;
    const next = [];
    let prefix = 0, i = 0;
    for (let j = 0; j < vals.length; j++) {
      const v = vals[j];
      while (i < dp.length && dp[i][0] <= v) {
        prefix += dp[i][1];
        if (prefix >= MOD) prefix -= MOD;
        i++;
      }
      if (prefix > 0) {
        next.push([v, prefix]);
      }
    }
    if (next.length === 0) return 0;
    dp = next;
  }
  let ans = 0;
  for (let i = 0; i < dp.length; i++) {
    ans += dp[i][1];
    if (ans >= MOD) ans -= MOD;
  }
  return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3883](https://leetcode.cn/problems/count-non-decreasing-arrays-with-given-digit-sums/description/) · [LeetCode #3883](https://leetcode.com/problems/count-non-decreasing-arrays-with-given-digit-sums/description/)。
