# [3444. 使数组包含目标值倍数的最少增量 (Minimum Increments for Target Multiples in an Array)](https://leetcode.cn/problems/minimum-increments-for-target-multiples-in-an-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`动态规划`、`位掩码`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-increments-for-target-multiples-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/description/) · [源码文件](./3444%20Minimum%20Increments%20for%20Target%20Multiples%20in%20an%20Array.js)

## 题目描述

<p>给你两个数组&nbsp;<code>nums</code>&nbsp;和&nbsp;<code>target</code>&nbsp;。</p>

<p>在一次操作中，你可以将 <code>nums</code>&nbsp;中的任意一个元素递增 1 。</p>

<p>返回要使 <code>target</code> 中的每个元素在 <code>nums</code> 中 <strong>至少</strong> 存在一个倍数所需的 <strong>最少操作次数</strong> 。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3], target = [4]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p>满足题目条件的最少操作次数是&nbsp;1 。</p>

<ul>
	<li>将 3 增加到&nbsp;4 ，需要&nbsp;1 次操作，4 是目标值&nbsp;4 的倍数。</li>
</ul>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [8,4], target = [10,5]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p>满足题目条件的最少操作次数是 2&nbsp;。</p>

<ul>
	<li>将 8 增加到&nbsp;10 ，需要 2 次操作，10 是目标值 5 和 10 的倍数。</li>
</ul>
</div>

<p><b>示例 3：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [7,9,10], target = [7]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><b>解释：</b></p>

<p>数组中已经包含目标值 7 的一个倍数，不需要执行任何额外操作。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= target.length &lt;= 4</code></li>
	<li><code>target.length &lt;= nums.length</code></li>
	<li><code>1 &lt;= nums[i], target[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个目标值都要在数组中存在某个元素成为其倍数，操作是把元素加一。目标个数很少，元素可达 $10^5$。
>
> 一个元素可以同时覆盖若干目标，其最优是增加到这些目标 LCM 的某个倍数。对单个元素枚举子集的增量，再在元素间做最小费用覆盖。
>
> 状压 DP： $f[s]$ 表示已覆盖目标集合 $s$ 的最小增量。每个元素产生 $2^{|\textit{target}|}$ 种「单独覆盖子集 $t$」的费用，用来更新 $f$。 $|\textit{target}|\le 4$ 时可行。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every target must divide at least one array element; we may only increment. There are few targets and up to $10^5$ elements.
>
> One element may cover several targets by rising to a multiple of their LCM. We compute that increment per subset, then cover the targets across elements.
>
> Bitmask DP: $f[s]$ is the minimum increment to cover set $s$. Each element offers a cost for every subset $t$ and relaxes $f$. This is practical for $|\textit{target}|\le 4$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 target"]) --> A["预处理 target 每个子集 mask 的 LCM"]
    A --> B["初始化状压数组 f[0]=0，其余为 ∞"]
    B --> C{"遍历元素 x = nums[i]?"}
    C -->|"是"| D["计算 x 增至各子集 LCM 倍数的最小增量 cost"]
    D --> E["倒序枚举已覆盖状态 s，转移更新 f[s ∪ sub]"]
    E --> C
    C -->|"否"| Z(["返回全覆盖状态 f[(1≪m)-1]"])
```

## 代码实现 / Implementation

> 源码：[3444 Minimum Increments for Target Multiples in an Array.js](./3444%20Minimum%20Increments%20for%20Target%20Multiples%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
var minimumIncrements = function(nums, target) {
    const gcd = (a, b) => {
        while (b !== 0n) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };

    const m = target.length;
    const total = 1 << m;
    const LIMIT = 1000000000n;
    const lcms = new Int32Array(total);
    for (let mask = 1; mask < total; mask++) {
        let l = 1n;
        for (let i = 0; i < m; i++) {
            if (mask & (1 << i)) {
                const ti = BigInt(target[i]);
                l = (l / gcd(l, ti)) * ti;
                if (l > LIMIT) {
                    l = 0n;
                    break;
                }
            }
        }
        lcms[mask] = Number(l);
    }

    const INF = 1e15;
    const dp = new Array(total).fill(INF);
    dp[0] = 0;
    const full = total - 1;
    for (const x of nums) {
        for (let mask = full; mask >= 0; mask--) {
            const base = dp[mask];
            if (base === INF) continue;
            const rem = full ^ mask;
            for (let sub = rem; sub > 0; sub = (sub - 1) & rem) {
                const l = lcms[sub];
                if (l === 0) continue;
                const r = x % l;
                const cand = base + (r === 0 ? 0 : l - r);
                if (cand < dp[mask | sub]) {
                    dp[mask | sub] = cand;
                }
            }
        }
    }
    return dp[full];
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3444](https://leetcode.cn/problems/minimum-increments-for-target-multiples-in-an-array/description/) · [LeetCode #3444](https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/description/)。
