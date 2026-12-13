# [3966. 统计范围内的好整数 (Count Good Integers in a Range)](https://leetcode.cn/problems/count-good-integers-in-a-range/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-good-integers-in-a-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-good-integers-in-a-range/description/) · [源码文件](./3966%20Count%20Good%20Integers%20in%20a%20Range.js)

## 题目描述

<p>给你三个整数 <code>l</code>，<code>r</code> 和 <code>k</code>。</p>

<p>如果一个数字中每一对 <strong>相邻</strong> 数位之间的 <strong>绝对差</strong> 都 <strong>至多</strong> 为 <code>k</code>，则称该数字为 <strong>好数</strong>。</p>

<p>返回在范围 <code>[l, r]</code>（包含边界）内的 <strong>好</strong> 整数的数量。</p>

<p>值 <code>x</code> 和 <code>y</code> 之间的 <strong>绝对差</strong> 定义为 <code>abs(x - y)</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = 10, r = 15, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>范围内的好整数有 10、11 和 12。</li>
	<li>对于 10，<code>abs(1 - 0) = 1</code>。</li>
	<li>对于 11，<code>abs(1 - 1) = 0</code>。</li>
	<li>对于 12，<code>abs(1 - 2) = 1</code>。</li>
	<li>所有这些差值都至多为 <code>k = 1</code>。因此，答案为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = 201, r = 204, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>范围内的好整数有 201 和 202。</li>
	<li>对于 201，<code>abs(2 - 0) = 2</code> 且 <code>abs(0 - 1) = 1</code>。</li>
	<li>对于 202，<code>abs(2 - 0) = 2</code> 且 <code>abs(0 - 2) = 2</code>。</li>
	<li>因此，答案为 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>10 &lt;= l &lt;= r &lt;= 10<sup>15</sup></code></li>
	<li><code>0 &lt;= k &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $l,r$ 达 $10^{15}$，不能枚举整数。好数要求相邻数位差至多为 $k$，是典型的数位约束。
>
> 计数化为 $[0,r]$ 减 $[0,l-1]$，数位 DP 状态记录位置、上一位数字、是否贴上界、是否仍前导零。转移时新位与上一位的绝对差 $\le k$（前导零则不受限）。
>
> 仓库中该题尚无实现代码，思考止于该数位 DP。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $l$ and $r$ reach $10^{15}$, so we cannot list integers. A good number has adjacent digits differing by at most $k$ — a digit-DP constraint.
>
> Count $[0,r]$ minus $[0,l-1]$. The state stores position, previous digit, tightness, and leading-zero. A new digit must differ from the previous by at most $k$ once leading zeros have ended.
>
> This directory has no implemented solution yet; the walkthrough stops at that digit DP.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入上下界 l, r 与相邻差限制 k"]) --> A["拆分为 count(r) 减去 count(l - 1)"]
    A --> B["将上界数字转数位数组并初始化记忆化数组"]
    B --> C["数位 DP 状态记位置、前一位、贴上界、前导零"]
    C --> D["枚举当前位数字 d 并检验非前导零时 |d - prev| ≤ k"]
    D --> E["递归累加各分支合法方案数并取模"]
    E --> Z(["返回区间内好整数个数"])
```

## 代码实现 / Implementation

> 源码：[3966 Count Good Integers in a Range.js](./3966%20Count%20Good%20Integers%20in%20a%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-good-integers-in-a-range/description/
 */

/**
 * @param {number} l
 * @param {number} r
 * @param {number} k
 * @return {number}
 */
var goodIntegers = function(l, r, k) {
  const count = (n) => {
    if (n < 0) return 0;
    const s = String(n);
    const len = s.length;
    const digits = new Int32Array(len);
    for (let i = 0; i < len; i++) digits[i] = s.charCodeAt(i) - 48;

    let result = 1;
    let bound = len;
    for (let i = 1; i < len; i++) {
      if (Math.abs(digits[i] - digits[i - 1]) > k) {
        bound = i;
        break;
      }
    }
    if (bound === len) result++;

    const dp = new Float64Array(10);
    const prefix = new Float64Array(11);
    for (let i = len - 1; i >= 0; i--) {
      if (i === len - 1) {
        dp.fill(1);
      } else {
        for (let d = 0; d < 10; d++) {
          const hi = d + k < 9 ? d + k : 9;
          const lo = d - k > 0 ? d - k : 0;
          dp[d] = prefix[hi + 1] - prefix[lo];
        }
      }
      prefix[0] = 0;
      for (let j = 0; j < 10; j++) prefix[j + 1] = prefix[j] + dp[j];

      const upper = i === 0 ? digits[0] - 1 : 9;
      result += prefix[upper + 1] - prefix[1];
      if (i >= 1 && i <= bound) {
        const hi = Math.min(digits[i - 1] + k, digits[i] - 1);
        const lo = Math.max(digits[i - 1] - k, 0);
        if (hi >= lo) result += prefix[hi + 1] - prefix[lo];
      }
    }
    return result;
  };

  return count(r) - count(l - 1);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3966](https://leetcode.cn/problems/count-good-integers-in-a-range/description/) · [LeetCode #3966](https://leetcode.com/problems/count-good-integers-in-a-range/description/)。
