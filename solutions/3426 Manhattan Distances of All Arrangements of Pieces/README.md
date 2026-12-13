# [3426. 所有安放棋子方案的曼哈顿距离 (Manhattan Distances of All Arrangements of Pieces)](https://leetcode.cn/problems/manhattan-distances-of-all-arrangements-of-pieces/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/manhattan-distances-of-all-arrangements-of-pieces/description/) · [LeetCode 英文题面](https://leetcode.com/problems/manhattan-distances-of-all-arrangements-of-pieces/description/) · [源码文件](./3426%20Manhattan%20Distances%20of%20All%20Arrangements%20of%20Pieces.js)

## 题目描述

<p>给你三个整数&nbsp;<code><font face="monospace">m</font></code><font face="monospace">&nbsp;，</font><code><font face="monospace">n</font></code>&nbsp;和&nbsp;<code>k</code>&nbsp;。</p>

<p>给你一个大小为 <code>m x n</code>&nbsp;的矩形格子，它包含 <code>k</code>&nbsp;个没有差别的棋子。请你返回所有放置棋子的 <strong>合法方案</strong> 中，每对棋子之间的曼哈顿距离之和。</p>

<p>一个 <strong>合法方案</strong>&nbsp;指的是将所有 <code>k</code>&nbsp;个棋子都放在格子中且一个格子里 <strong>至多</strong>&nbsp;只有一个棋子。</p>

<p>由于答案可能很大， 请你将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>两个格子&nbsp;<code>(x<sub>i</sub>, y<sub>i</sub>)</code> 和&nbsp;<code>(x<sub>j</sub>, y<sub>j</sub>)</code>&nbsp;的曼哈顿距离定义为&nbsp;<code>|x<sub>i</sub> - x<sub>j</sub>| + |y<sub>i</sub> - y<sub>j</sub>|</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>m = 2, n = 2, k = 2</span></p>

<p><span class="example-io"><b>输出：</b>8</span></p>

<p><b>解释：</b></p>

<p>放置棋子的合法方案包括：</p>

<p><img alt="" src="./images/untitled-diagramdrawio.png" /><img alt="" src="./images/untitled-diagramdrawio.png" style="width: 441px; height: 204px;" /></p>

<ul>
	<li>前&nbsp;4 个方案中，两个棋子的曼哈顿距离都为 1 。</li>
	<li>后 2 个方案中，两个棋子的曼哈顿距离都为 2 。</li>
</ul>

<p>所以所有方案的总曼哈顿距离之和为&nbsp;<code>1 + 1 + 1 + 1 + 2 + 2 = 8</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>m = 1, n = 4, k = 3</span></p>

<p><span class="example-io"><b>输出：</b>20</span></p>

<p><b>解释：</b></p>

<p>放置棋子的合法方案包括：</p>

<p><img alt="" src="./images/4040example2drawio.png" style="width: 762px; height: 41px;" /></p>

<ul>
	<li>第一个和最后一个方案的曼哈顿距离分别为&nbsp;<code>1 + 1 + 2 = 4</code>&nbsp;。</li>
	<li>中间两种方案的曼哈顿距离分别为&nbsp;<code>1 + 2 + 3 = 6</code>&nbsp;。</li>
</ul>

<p>所以所有方案的总曼哈顿距离之和为 <code>4 + 6 + 6 + 4 = 20</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code><font face="monospace">2 &lt;= k &lt;= m * n</font></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 在 $m\times n$ 棋盘上放 $k$ 个棋子，求所有放置方案的曼哈顿距离之和。格子数与 $k$ 都可达 $10^5$ 量级，不能枚举组合。
>
> 曼哈顿距离拆成横坐标差与纵坐标差。同一行（列）内的贡献只依赖该行（列）被选中的格子数，而跨行只依赖行号差与两端的选法数。
>
> 对每一对行 $i<j$，贡献为 $(j-i)\cdot n\cdot n\cdot C_{mn-2}^{k-2}$ 再乘行对个数的组合因子；列同理。预处理组合数后 $O(m+n)$ 求和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We place $k$ pieces on an $m\times n$ board and sum Manhattan distances over all placements. Both the number of cells and $k$ can reach $10^5$, so combinations cannot be listed.
>
> Manhattan distance splits into row and column parts. Contribution inside a row (column) depends only on how many cells of that line are chosen; contribution between lines depends on the index gap and the ways to finish the remaining pieces.
>
> For rows $i<j$ the term is $(j-i)$ times $n^2\,C_{mn-2}^{k-2}$ with the usual pair multiplicity; columns are symmetric. After combination tables the sum is $O(m+n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入棋盘尺寸 m, n 与棋子数 k"]) --> A["预处理阶乘逆元算同选两格方案数 C(mn-2, k-2)"]
    A --> B["按行差对称公式累加全部行对距离总和"]
    B --> C["按列差对称公式累加全部列对距离总和"]
    C --> D["将行列距离之和乘以组合数方案数"]
    D --> E["对 1000000007 取模"]
    E --> Z(["返回所有安放方案曼哈顿距离总和"])
```

## 代码实现 / Implementation

> 源码：[3426 Manhattan Distances of All Arrangements of Pieces.js](./3426%20Manhattan%20Distances%20of%20All%20Arrangements%20of%20Pieces.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/manhattan-distances-of-all-arrangements-of-pieces/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var distanceSum = function(m, n, k) {
    const MOD = 1000000007n;

    const modPow = (base, exp) => {
        let res = 1n;
        base %= MOD;
        while (exp > 0n) {
            if (exp & 1n) res = (res * base) % MOD;
            base = (base * base) % MOD;
            exp >>= 1n;
        }
        return res;
    };

    const nCr = (N, R) => {
        if (R > N - R) R = N - R;
        let num = 1n;
        let den = 1n;
        for (let i = 1; i <= R; i++) {
            num = (num * BigInt(N - R + i)) % MOD;
            den = (den * BigInt(i)) % MOD;
        }
        return (num * modPow(den, MOD - 2n)) % MOD;
    };

    const pairDist = (x) => (x * (x - 1n) * (x + 1n)) / 6n;

    const bm = BigInt(m);
    const bn = BigInt(n);
    const sumDist = (pairDist(bn) * bm * bm + pairDist(bm) * bn * bn) % MOD;
    return Number((sumDist * nCr(m * n - 2, k - 2)) % MOD);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3426](https://leetcode.cn/problems/manhattan-distances-of-all-arrangements-of-pieces/description/) · [LeetCode #3426](https://leetcode.com/problems/manhattan-distances-of-all-arrangements-of-pieces/description/)。
