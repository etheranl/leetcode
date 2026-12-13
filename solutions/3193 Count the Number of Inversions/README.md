# [3193. 统计逆序对的数目 (Count the Number of Inversions)](https://leetcode.cn/problems/count-the-number-of-inversions/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-inversions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-inversions/description/) | 源码：[JavaScript](./3193%20Count%20the%20Number%20of%20Inversions.js) · [Go](./3193%20Count%20the%20Number%20of%20Inversions.go) · [Rust](./3193%20Count%20the%20Number%20of%20Inversions.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;和一个二维数组&nbsp;<code>requirements</code>&nbsp;，其中&nbsp;<code>requirements[i] = [end<sub>i</sub>, cnt<sub>i</sub>]</code> <span class="text-only" data-eleid="10" style="white-space: pre;">表示这个要求中的末尾下标和 <strong>逆序对</strong> 的数目。</span></p>

<p>整数数组 <code>nums</code>&nbsp;中一个下标对&nbsp;<code>(i, j)</code>&nbsp;如果满足以下条件，那么它们被称为一个 <strong>逆序对</strong>&nbsp;：</p>

<ul>
	<li><code>i &lt; j</code>&nbsp;且&nbsp;<code>nums[i] &gt; nums[j]</code></li>
</ul>

<p>请你返回&nbsp;<code>[0, 1, 2, ..., n - 1]</code>&nbsp;的&nbsp;<span data-keyword="permutation">排列</span> <code>perm</code>&nbsp;的数目，满足对 <strong>所有</strong>&nbsp;的&nbsp;<code>requirements[i]</code>&nbsp;都满足&nbsp;<code>perm[0..end<sub>i</sub>]</code>&nbsp;中恰好有&nbsp;<code>cnt<sub>i</sub></code>&nbsp;个逆序对。</p>

<p>由于答案可能会很大，将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, requirements = [[2,2],[0,0]]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>两个排列为：</p>

<ul>
	<li><code>[2, 0, 1]</code>
    <ul>
    	<li>前缀&nbsp;<code>[2, 0, 1]</code>&nbsp;的逆序对为&nbsp;<code>(0, 1)</code> 和&nbsp;<code>(0, 2)</code>&nbsp;。</li>
    	<li>前缀&nbsp;<code>[2]</code>&nbsp;的逆序对数目为 0 个。</li>
    </ul>
    </li>
    <li><code>[1, 2, 0]</code>
    <ul>
    	<li>前缀&nbsp;<code>[1, 2, 0]</code>&nbsp;的逆序对为&nbsp;<code>(0, 2)</code> 和&nbsp;<code>(1, 2)</code>&nbsp;。</li>
    	<li>前缀&nbsp;<code>[1]</code>&nbsp;的逆序对数目为 0 个。</li>
    </ul>
    </li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, requirements = [[2,2],[1,1],[0,0]]</span></p>

<p><b>输出：</b>1</p>

<p><strong>解释：</strong></p>

<p>唯一满足要求的排列是&nbsp;<code>[2, 0, 1]</code>&nbsp;：</p>

<ul>
	<li>前缀&nbsp;<code>[2, 0, 1]</code>&nbsp;的逆序对为&nbsp;<code>(0, 1)</code> 和&nbsp;<code>(0, 2)</code>&nbsp;。</li>
	<li>前缀&nbsp;<code>[2, 0]</code>&nbsp;的逆序对为&nbsp;<code>(0, 1)</code>&nbsp;。</li>
	<li>前缀&nbsp;<code>[2]</code>&nbsp;的逆序对数目为 0 。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 2, requirements = [[0,0],[1,0]]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p>唯一满足要求的排列为&nbsp;<code>[0, 1]</code>&nbsp;：</p>

<ul>
	<li>前缀&nbsp;<code>[0]</code>&nbsp;的逆序对数目为 0 。</li>
	<li>前缀&nbsp;<code>[0, 1]</code>&nbsp;没有逆序对。</li>
</ul>
</div>

<div id="gtx-trans" style="position: absolute; left: 198px; top: 756px;">
<div class="gtx-trans-icon">&nbsp;</div>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 300</code></li>
	<li><code>1 &lt;= requirements.length &lt;= n</code></li>
	<li><code>requirements[i] = [end<sub>i</sub>, cnt<sub>i</sub>]</code></li>
	<li><code>0 &lt;= end<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>0 &lt;= cnt<sub>i</sub> &lt;= 400</code></li>
	<li>输入保证至少有一个&nbsp;<code>i</code>&nbsp;满足&nbsp;<code>end<sub>i</sub> == n - 1</code>&nbsp;。</li>
	<li>输入保证所有的&nbsp;<code>end<sub>i</sub></code>&nbsp;互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 统计满足若干前缀逆序对个数约束的排列数。插入第 $i$ 个数可与前面 $0..i$ 个数构成逆序，全排列 DP 的状态是「已放个数、已有逆序数」。
>
> 约束把某些 $i$ 的逆序数钉死，其余层仍需枚举可能的 $j$。 $m\le 400$，三维枚举可过。
>
> 令 $f[i][j]$ 为 $[0..i]$ 上逆序数为 $j$ 的方案。若该层有要求则只填那一列，否则对 $k\le\min(i,j)$ 累加 $f[i-1][j-k]$。首项逆序必须为 $0$。

我们定义 $f[i][j]$ 表示 $[0..i]$ 的排列中，逆序对数量为 $j$ 的排列数。考虑下标为 $i$ 的数 $a_i$ 与前面 $i$ 个数的大小关系。如果 $a_i$ 比前面 $k$ 个数小，那么前面的 $k$ 个数与 $a_i$ 都构成了逆序对，逆序对数量为 $k$。因此，我们可以得到状态转移方程：

$$
f[i][j] = \sum_{k=0}^{\min(i, j)} f[i-1][j-k]
$$

由于题目要求 $[0..\textit{end}_i]$ 的逆序对数量为 $\textit{cnt}_i$，因此，当我们计算 $i = \textit{end}_i$ 时，我们只需要计算 $f[i][\textit{cnt}_i]$ 即可。其余的 $f[i][..]$ 都为 $0$。

时间复杂度 $O(nm \min(n, m))$，空间复杂度 $O(nm)$。其中 $m$ 是逆序对数量的最大值。本题中 $m \le 400$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Count permutations whose prefix inversion counts match given constraints. Placing value $i$ may add $0..i$ inversions, so DP tracks how many numbers are placed and how many inversions they hold.
>
> A constraint pins one prefix; other layers still enumerate $j$. With $m\le 400$ the triple loop passes.
>
> Let $f[i][j]$ be the ways to fill $[0..i]$ with $j$ inversions. A required prefix fills only that column; otherwise add $f[i-1][j-k]$ for $k\le\min(i,j)$. The first prefix must have zero inversions.

We define $f[i][j]$ as the number of permutations of $[0..i]$ with $j$ inversions. Consider the relationship between the number $a_i$ at index $i$ and the previous $i$ numbers. If $a_i$ is smaller than $k$ of the previous numbers, then each of these $k$ numbers forms an inversion pair with $a_i$, contributing to $k$ inversions. Therefore, we can derive the state transition equation:

$$
f[i][j] = \sum_{k=0}^{\min(i, j)} f[i-1][j-k]
$$

Since the problem requires the number of inversions in $[0..\textit{end}_i]$ to be $\textit{cnt}_i$, when we calculate for $i = \textit{end}_i$, we only need to compute $f[i][\textit{cnt}_i]$. The rest of $f[i][..]$ will be $0$.

The time complexity is $O(nm \min(n, m))$, and the space complexity is $O(nm)$, where $m$ is the maximum number of inversions, and in this problem, $m \le 400$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与逆序约束 requirements"]) --> A["记录各前缀限制 req[end] 并校验 req[0] = 0"]
    A --> B["定义 DP f[i][j] 为前 i+1 个数逆序数为 j 的方案"]
    B --> C{"当前层 i 是否有固定限制 req[i]?"}
    C -->|"是"| D["仅转移 j = req[i] 这一列"]
    C -->|"否"| E["对各 j 累加 k ≤ min(i,j) 的 f[i-1][j-k]"]
    D --> B
    E --> B
    B --> Z(["返回 f[n-1][req[n-1]]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3193 Count the Number of Inversions.js](./3193%20Count%20the%20Number%20of%20Inversions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-inversions/description/
 */

/**
 * @param {number} n
 * @param {number[][]} requirements
 * @return {number}
 */
function numberOfPermutations(n, requirements) {
    const req = Array(n).fill(-1);
    for (const [end, cnt] of requirements){
        req[end] = cnt;
    }
    if (req[0] > 0) {
        return 0;
    }
    req[0] = 0;
    const m = Math.max(...req);
    const mod = 1e9 + 7;
    const f = Array.from({
        length: n
    }, ()=>Array(m + 1).fill(0));
    f[0][0] = 1;
    for(let i = 1; i < n; ++i){
        let [l, r] = [
            0,
            m
        ];
        if (req[i] >= 0) {
            l = r = req[i];
        }
        for(let j = l; j <= r; ++j){
            for(let k = 0; k <= Math.min(i, j); ++k){
                f[i][j] = (f[i][j] + f[i - 1][j - k]) % mod;
            }
        }
    }
    return f[n - 1][req[n - 1]];
}
```

### Go

> 源码：[3193 Count the Number of Inversions.go](./3193%20Count%20the%20Number%20of%20Inversions.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-inversions/description/

func numberOfPermutations(n int, requirements [][]int) int {
	req := make([]int, n)
	for i := range req {
		req[i] = -1
	}
	for _, r := range requirements {
		req[r[0]] = r[1]
	}
	if req[0] > 0 {
		return 0
	}
	req[0] = 0
	m := slices.Max(req)
	const mod = int(1e9 + 7)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, m+1)
	}
	f[0][0] = 1
	for i := 1; i < n; i++ {
		l, r := 0, m
		if req[i] >= 0 {
			l, r = req[i], req[i]
		}
		for j := l; j <= r; j++ {
			for k := 0; k <= min(i, j); k++ {
				f[i][j] = (f[i][j] + f[i-1][j-k]) % mod
			}
		}
	}
	return f[n-1][req[n-1]]
}
```

### Rust

> 源码：[3193 Count the Number of Inversions.rs](./3193%20Count%20the%20Number%20of%20Inversions.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-inversions/description/

impl Solution {
    pub fn number_of_permutations(n: i32, requirements: Vec<Vec<i32>>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as usize;
        let mut req = vec![-1i32; n];
        for r in requirements {
            req[r[0] as usize] = r[1];
        }
        if req[0] > 0 {
            return 0;
        }
        req[0] = 0;
        let m = *req.iter().max().unwrap() as usize;
        let mut f = vec![vec![0i64; m + 1]; n];
        f[0][0] = 1;
        for i in 1..n {
            let (l, r) = if req[i] >= 0 {
                let v = req[i] as usize;
                (v, v)
            } else {
                (0, m)
            };
            for j in l..=r {
                for k in 0..=i.min(j) {
                    f[i][j] = (f[i][j] + f[i - 1][j - k]) % MOD;
                }
            }
        }
        f[n - 1][req[n - 1] as usize] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3193](https://leetcode.cn/problems/count-the-number-of-inversions/description/) · [LeetCode #3193](https://leetcode.com/problems/count-the-number-of-inversions/description/)。
