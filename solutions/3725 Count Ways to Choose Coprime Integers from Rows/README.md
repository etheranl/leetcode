# [3725. 统计每一行选择互质整数的方案数 (Count Ways to Choose Coprime Integers from Rows)](https://leetcode.cn/problems/count-ways-to-choose-coprime-integers-from-rows/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`组合数学`、`矩阵`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/count-ways-to-choose-coprime-integers-from-rows/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/description/) · [源码文件](./3725%20Count%20Ways%20to%20Choose%20Coprime%20Integers%20from%20Rows.js)

## 题目描述

<p>给你一个由正整数组成的 <code>m x n</code> 矩阵 <code>mat</code>。</p>

<p>返回一个整数，表示从 <code>mat</code> 的每一行中 <strong>恰好</strong>&nbsp;选择一个整数，使得所有被选整数的 <strong>最大公约数</strong>&nbsp;为 1 的选择方案数量。</p>

<p>由于答案可能非常大，请将其 <strong>模</strong>&nbsp;<code>10<sup>9</sup> + 7</code> 后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">mat = [[1,2],[3,4]]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th align="center" style="border: 1px solid black;">第一行中选择的整数</th>
			<th align="center" style="border: 1px solid black;">第二行中选择的整数</th>
			<th align="center" style="border: 1px solid black;">被选整数的最大公约数</th>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="center" style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">4</td>
			<td align="center" style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="center" style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">4</td>
			<td align="center" style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>其中 3 种组合的最大公约数为 1。因此，答案是 3。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">mat = [[2,2],[2,2]]</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p>所有组合的最大公约数都是 2。因此，答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= m == mat.length &lt;= 150</code></li>
	<li><code>1 &lt;= n == mat[i].length &lt;= 150</code></li>
	<li><code>1 &lt;= mat[i][j] &lt;= 150</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每行恰选一个数，方案数要对 $10^9+7$ 取模；直接枚举组合会随行数指数增长。选完后只关心全体 $\gcd$ 是否为 $1$，因此按行做 DP，状态为「已选数字的当前 $\gcd$」。最后把 $\gcd=1$ 的方案相加。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We pick exactly one integer from each row and must count ways modulo $10^9+7$; enumerating tuples grows exponentially with the number of rows. Only the overall $\gcd$ matters, so we DP row by row with state equal to the $\gcd$ so far, and sum the ways whose final $\gcd$ is $1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 mat"]) --> A["求矩阵最大值 mx，初始化 dp[gcd] 记录方案数"]
    A --> B{"逐行遍历 mat[i]?"}
    B -->|"是"| C["新建 nextDp，枚举上一行状态 g 与当前行元素 x"]
    C --> D["算新公因数 ng = gcd(g, x) 并累加方案数取模"]
    D --> E["更新状态 dp = nextDp"]
    E --> B
    B -->|"否"| Z(["返回 dp[1] 即互质方案数"])
```

## 代码实现 / Implementation

> 源码：[3725 Count Ways to Choose Coprime Integers from Rows.js](./3725%20Count%20Ways%20to%20Choose%20Coprime%20Integers%20from%20Rows.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/description/
 */

/**
 * @param {number[][]} mat
 * @return {number}
 */
var countCoprime = function(mat) {
    const MOD = 1000000007;
    let mx = 0;
    for (let i = 0; i < mat.length; i++) {
        const row = mat[i];
        for (let j = 0; j < row.length; j++) {
            if (row[j] > mx) mx = row[j];
        }
    }

    const spf = new Int32Array(mx + 1);
    const primes = [];
    for (let i = 2; i <= mx; i++) {
        if (spf[i] === 0) {
            spf[i] = i;
            primes.push(i);
        }
        for (let j = 0; j < primes.length; j++) {
            const p = primes[j];
            if (i * p > mx || p > spf[i]) break;
            spf[i * p] = p;
        }
    }

    const mu = new Int8Array(mx + 1);
    mu[1] = 1;
    for (let i = 2; i <= mx; i++) {
        const p = spf[i];
        const prev = i / p;
        mu[i] = spf[prev] === p ? 0 : -mu[prev];
    }

    const dp = new Float64Array(mx + 1).fill(1);
    const cnt = new Int32Array(mx + 1);
    for (let r = 0; r < mat.length; r++) {
        const row = mat[r];
        cnt.fill(0);
        for (let c = 0; c < row.length; c++) cnt[row[c]]++;
        for (let i = 1; i <= mx; i++) {
            if (dp[i] === 0) continue;
            let total = 0;
            for (let j = i; j <= mx; j += i) total += cnt[j];
            dp[i] = (dp[i] * total) % MOD;
        }
    }

    let ans = 0;
    for (let i = 1; i <= mx; i++) {
        if (mu[i] !== 0) {
            ans = (ans + mu[i] * dp[i] + MOD) % MOD;
        }
    }
    return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3725](https://leetcode.cn/problems/count-ways-to-choose-coprime-integers-from-rows/description/) · [LeetCode #3725](https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/description/)。
