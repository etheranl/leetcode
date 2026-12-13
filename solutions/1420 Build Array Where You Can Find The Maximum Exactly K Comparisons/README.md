# [1420. 生成数组 (Build Array Where You Can Find The Maximum Exactly K Comparisons)](https://leetcode.cn/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/description/) · [LeetCode 英文题面](https://leetcode.com/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/description/) · [源码文件](./1420%20Build%20Array%20Where%20You%20Can%20Find%20The%20Maximum%20Exactly%20K%20Comparisons.js)

## 题目描述

<p>给定三个整数 <code>n</code>、<code>m</code> 和 <code>k</code> 。考虑使用下图描述的算法找出正整数数组中最大的元素。</p>

<p><img alt="" src="./images/e.png" style="height: 372px; width: 424px;" /></p>

<p>请你构建一个具有以下属性的数组 <code>arr</code> ：</p>

<ul>
	<li><code>arr</code> 中包含确切的&nbsp;<code>n</code> 个整数。</li>
	<li><code>1 &lt;= arr[i] &lt;= m</code> 其中 <code>(0 &lt;= i &lt; n)</code> 。</li>
	<li>将上面提到的算法应用于 <code>arr</code>&nbsp;之后，<code>search_cost</code> 的值等于 <code>k</code> 。</li>
</ul>

<p>返回在满足上述条件的情况下构建数组 <code>arr</code> 的 <em>方法数量</em>&nbsp;，由于答案可能会很大，所以 <strong>必须</strong> 对 <code>10^9 + 7</code> 取余。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2, m = 3, k = 1
<strong>输出：</strong>6
<strong>解释：</strong>可能的数组分别为 [1, 1], [2, 1], [2, 2], [3, 1], [3, 2] [3, 3]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 5, m = 2, k = 3
<strong>输出：</strong>0
<strong>解释：</strong>没有数组可以满足上述条件
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 9, m = 1, k = 1
<strong>输出：</strong>1
<strong>解释：</strong>唯一可能的数组是 [1, 1, 1, 1, 1, 1, 1, 1, 1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 50</code></li>
	<li><code>1 &lt;= m &lt;= 100</code></li>
	<li><code>0 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 搜索代价等于从左到右刷新最大值的次数。 $n\le 50$、 $m\le 100$，枚举全部数组不可行，需按「长度、代价、当前最大值」递推。
>
> 第 $i$ 位若不刷新最大值，可在 $[1,j]$ 中任取，方案数为上一层同代价、同最大值乘 $j$；若恰好写入新最大值 $j$，则由更小最大值、代价减一的状态累加。
>
> $k=0$ 不可能。对 $dp[n][k][\cdot]$ 求和即答案。

假设 $dp[i][c][j]$ 表示长度为 $i$，搜索代价为 $c$，且最大值为 $j$ 的方案数。考虑第 $i$ 个数：

若第 $i$ 个数没有改变搜索代价，说明它不严格大于前 $i-1$ 个数，也就是说， $dp[i][c][j]$ 是从 $dp[i-1][c][j]$ 转移而来，即数组的前 $i-1$ 个数的最大值已经是 $j$，并且第 $i$ 个数没有改变最大值，因此第 $i$ 个数的可选范围是 $[1,..j]$，共有 $j$ 种可选方案。即

$$
dp[i][c][j]=dp[i-1][c][j] \times j
$$

若第 $i$ 个数改变了搜索代价，说明数组前 $i-1$ 个数的最大值小于 $j$，并且第 $i$ 个数恰好为 $j$。此时 $dp[i][c][j]$ 是从所有 $dp[i-1][c-1][j']$ 转移而来，其中 $j'<j$。即

$$
dp[i][c][j] = \sum_{j'=1}^{j-1} dp[i-1][c-1][j']
$$

综上，可得

$$
dp[i][c][j] = dp[i-1][c][j] \times j + \sum_{j'=1}^{j-1} dp[i-1][c-1][j']
$$

答案为

$$
\sum_{j=1}^{m}dp[n][k][j]
$$

时间复杂度 $O(nkm^2)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The search cost is how many times the prefix maximum is updated. $n\le 50$, $m\le 100$, so we DP on length, cost, and current maximum.
>
> If position $i$ does not raise the maximum, it has $j$ choices and stays at the same cost. If it writes a new maximum $j$, we sum states whose previous maximum is smaller and whose cost is one less.
>
> $k=0$ is impossible. Sum $dp[n][k][\cdot]$ for the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组长度 n、值域 m、代价 k"]) --> A{"k 等于 0?"}
    A -->|"是"| B(["不可能达成，返回 0"])
    A -->|"否"| C["初始化 dp[1][1..m] = 1（长度为 1、代价为 1）"]
    C --> D["逐层递推长度 i = 2..n、代价 c = 1..k、最大值 j = 1..m"]
    D --> E["不刷新最大值：累加 j × dp[c][j]"]
    E --> F["刷新最大值：累加前一层 c-1 且最大值小于 j 之和"]
    F --> G{"是否递推完所有 n 层?"}
    G -->|"否"| D
    G -->|"是"| Z(["对 dp[k][1..m] 求和并取模返回"])
```

## 代码实现 / Implementation

> 源码：[1420 Build Array Where You Can Find The Maximum Exactly K Comparisons.js](./1420%20Build%20Array%20Where%20You%20Can%20Find%20The%20Maximum%20Exactly%20K%20Comparisons.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
function numOfArrays(n, m, k) {
    if (k === 0) {
        return 0;
    }
    const mod = 1e9 + 7;
    let dp = Array.from({
        length: k + 1
    }, ()=>Array(m + 1).fill(0));
    for(let j = 1; j <= m; ++j){
        dp[1][j] = 1;
    }
    for(let i = 2; i <= n; ++i){
        const next = Array.from({
            length: k + 1
        }, ()=>Array(m + 1).fill(0));
        for(let c = 1; c <= Math.min(i, k); ++c){
            let prefix = 0;
            for(let j = 1; j <= m; ++j){
                prefix = (prefix + dp[c - 1][j - 1]) % mod;
                next[c][j] = (dp[c][j] * j + prefix) % mod;
            }
        }
        dp = next;
    }
    return dp[k].reduce((sum, count)=>(sum + count) % mod, 0);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1420](https://leetcode.cn/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/description/) · [LeetCode #1420](https://leetcode.com/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/description/)。
