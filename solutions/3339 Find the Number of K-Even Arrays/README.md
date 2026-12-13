# [3339. 查找 K 偶数数组的数量 (Find the Number of K-Even Arrays) 🔒](https://leetcode.cn/problems/find-the-number-of-k-even-arrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-number-of-k-even-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-number-of-k-even-arrays/description/) | 源码：[JavaScript](./3339%20Find%20the%20Number%20of%20K-Even%20Arrays.js) · [Go](./3339%20Find%20the%20Number%20of%20K-Even%20Arrays.go) · [Rust](./3339%20Find%20the%20Number%20of%20K-Even%20Arrays.rs)

## 题目描述

<p>给定三个整数&nbsp;<code>n</code>，<code>m</code>&nbsp;和&nbsp;<code>k</code>。</p>

<p>一个数组&nbsp;<code>arr</code>&nbsp;如果 <strong>恰好</strong>&nbsp;有&nbsp;<code>k</code>&nbsp;个下标，其中的每个下标&nbsp;<code>i</code> (<code>0 &lt;= i &lt; n - 1</code>) 满足下述条件，则被称为是 <strong>K 偶数</strong>的：</p>

<ul>
	<li><code>(arr[i] * arr[i + 1]) - arr[i] - arr[i + 1]</code>&nbsp;是偶数。</li>
</ul>

<p>返回长度为 <code>n</code>&nbsp;的满足&nbsp;<strong>K 偶数</strong> 的数组的数量，其中所有元素的范围在&nbsp;<code>[1, m]</code>。</p>

<p>因为答案可能很大，返回答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;取模。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 3, m = 4, k = 2</span></p>

<p><span class="example-io"><b>输出：</b>8</span></p>

<p><strong>解释：</strong></p>

<p>8 个满足的 2 偶数的数组是：</p>

<ul>
	<li><code>[2, 2, 2]</code></li>
	<li><code>[2, 2, 4]</code></li>
	<li><code>[2, 4, 2]</code></li>
	<li><code>[2, 4, 4]</code></li>
	<li><code>[4, 2, 2]</code></li>
	<li><code>[4, 2, 4]</code></li>
	<li><code>[4, 4, 2]</code></li>
	<li><code>[4, 4, 4]</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 5, m = 1, k = 0</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>仅有的 0 偶数的数组是&nbsp;<code>[1, 1, 1, 1, 1]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 7, m = 7, k = 5</span></p>

<p><span class="example-io"><b>输出：</b>5832</span></p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= n &lt;= 750</code></li>
	<li><code>0 &lt;= k &lt;= n - 1</code></li>
	<li><code>1 &lt;= m &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 长度为 $n$、值在 $[1,m]$ 的数组中，相邻偶数对恰好 $k$ 个。奇偶比具体数值更重要：偶数 $\lfloor m/2 \rfloor$ 个，奇数 $m-\lfloor m/2 \rfloor$ 个。
>
> 状态 $(i,j,\textit{last})$ 表示已填 $i$ 位、还剩 $j$ 个偶数对、上一位奇偶。填偶数时仅当上一位也是偶数才消耗一次。
>
> 边界： $j<0$ 为 $0$；填满时 $j=0$ 计 $1$。初始上一位视为奇数，以免凭空计对。

由于有 $[1, m]$ 个数，那么偶数有 $\textit{cnt0} = \lfloor \frac{m}{2} \rfloor$ 个，奇数有 $\textit{cnt1} = m - \textit{cnt0}$ 个。

我们设计一个函数 $\textit{dfs}(i, j, k)$，表示当前已经填到第 $i$ 个位置，剩余 $j$ 个位置需要满足条件，且上一个位置的奇偶性为 $k$ 的方案数，其中 $k = 0$ 表示上一个位置为偶数，而 $k = 1$ 表示上一个位置为奇数。那么答案就是 $\textit{dfs}(0, k, 1)$。

函数 $\textit{dfs}(i, j, k)$ 的执行逻辑如下：

- 如果 $j < 0$，表示剩余位置数小于 $0$，直接返回 $0$；
- 如果 $i \ge n$，表示已经填完了，如果此时 $j = 0$，表示满足条件，返回 $1$，否则返回 $0$；
- 否则，我们可以选择填奇数或者偶数，分别计算填奇数和填偶数的方案数，最后返回两者之和。

时间复杂度 $O(nk)$，空间复杂度 $O(nk)$。其中 $n$ 和 $k$ 为题目给定的参数。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> We count length-$n$ arrays over $[1,m]$ with exactly $k$ adjacent even pairs. Only parity matters: there are $\lfloor m/2 \rfloor$ evens and $m-\lfloor m/2 \rfloor$ odds.
>
> State $(i,j,\textit{last})$ is the number of ways after $i$ positions, with $j$ even-pairs left and a given previous parity. An even costs one pair only when the previous value was even.
>
> Negative $j$ is zero; a finished array scores one iff $j=0$. The dummy previous parity is odd so the first cell cannot form a pair.

Given the numbers $[1, m]$, there are $\textit{cnt0} = \lfloor \frac{m}{2} \rfloor$ even numbers and $\textit{cnt1} = m - \textit{cnt0}$ odd numbers.

We design a function $\textit{dfs}(i, j, k)$, which represents the number of ways to fill up to the $i$-th position, with $j$ remaining positions needing to satisfy the condition, and the parity of the last position being $k$, where $k = 0$ indicates the last position is even, and $k = 1$ indicates the last position is odd. The answer is $\textit{dfs}(0, k, 1)$.

The execution logic of the function $\textit{dfs}(i, j, k)$ is as follows:

- If $j < 0$, it means the remaining positions are less than $0$, so return $0$;
- If $i \ge n$, it means all positions are filled. If $j = 0$, it means the condition is satisfied, so return $1$, otherwise return $0$;
- Otherwise, we can choose to fill with an odd or even number, calculate the number of ways for both, and return their sum.

The time complexity is $O(nk)$, and the space complexity is $O(nk)$, where $n$ and $k$ are the parameters given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n、值域 m、对数 k"]) --> A["计算 [1, m] 内偶数个数 cnt0 与奇数个数 cnt1"]
    A --> B["定义 dfs(i, j, last) 记当前位、剩余偶数对、上轮奇偶"]
    B --> C{"j 小于 0 或 i ≥ n?"}
    C -->|"是"| D["j 小于 0 返回 0；到末尾返回 j = 0 ? 1 : 0"]
    C -->|"否"| E["选偶数：若 last=0 则 j-1 乘 cnt0；选奇数：j 不变乘 cnt1"]
    E --> F["两支求和取模并记忆化缓存"]
    F --> Z(["从 dfs(0, k, 1) 启动返回结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3339 Find the Number of K-Even Arrays.js](./3339%20Find%20the%20Number%20of%20K-Even%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-k-even-arrays/description/
 */

function countOfArrays(n, m, k) {
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: k + 1
        }, ()=>Array(2).fill(-1)));
    const mod = 1e9 + 7;
    const cnt0 = Math.floor(m / 2);
    const cnt1 = m - cnt0;
    const dfs = (i, j, k)=>{
        if (j < 0) {
            return 0;
        }
        if (i >= n) {
            return j === 0 ? 1 : 0;
        }
        if (f[i][j][k] !== -1) {
            return f[i][j][k];
        }
        const a = cnt1 * dfs(i + 1, j, 1) % mod;
        const b = cnt0 * dfs(i + 1, j - (k & 1 ^ 1), 0) % mod;
        return f[i][j][k] = (a + b) % mod;
    };
    return dfs(0, k, 1);
}
```

### Go

> 源码：[3339 Find the Number of K-Even Arrays.go](./3339%20Find%20the%20Number%20of%20K-Even%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/find-the-number-of-k-even-arrays/description/

func countOfArrays(n int, m int, k int) int {
	f := make([][][2]int, n)
	for i := range f {
		f[i] = make([][2]int, k+1)
		for j := range f[i] {
			f[i][j] = [2]int{-1, -1}
		}
	}
	const mod int = 1e9 + 7
	cnt0 := m / 2
	cnt1 := m - cnt0
	var dfs func(int, int, int) int
	dfs = func(i, j, k int) int {
		if j < 0 {
			return 0
		}
		if i >= n {
			if j == 0 {
				return 1
			}
			return 0
		}
		if f[i][j][k] != -1 {
			return f[i][j][k]
		}
		a := cnt1 * dfs(i+1, j, 1) % mod
		b := cnt0 * dfs(i+1, j-(k&1^1), 0) % mod
		f[i][j][k] = (a + b) % mod
		return f[i][j][k]
	}
	return dfs(0, k, 1)
}
```

### Rust

> 源码：[3339 Find the Number of K-Even Arrays.rs](./3339%20Find%20the%20Number%20of%20K-Even%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-number-of-k-even-arrays/description/

impl Solution {
    pub fn count_of_arrays(n: i32, m: i32, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as usize;
        let k = k as usize;
        let cnt0 = (m / 2) as i64;
        let cnt1 = (m - m / 2) as i64;

        fn dfs(
            i: usize,
            j: isize,
            prev_parity: usize,
            n: usize,
            cnt0: i64,
            cnt1: i64,
            memo: &mut [Vec<[i64; 2]>],
        ) -> i64 {
            if j < 0 {
                return 0;
            }
            if i >= n {
                return if j == 0 { 1 } else { 0 };
            }
            let ju = j as usize;
            if memo[i][ju][prev_parity] != -1 {
                return memo[i][ju][prev_parity];
            }
            let a = cnt1 * dfs(i + 1, j, 1, n, cnt0, cnt1, memo) % MOD;
            let dec = ((prev_parity & 1) ^ 1) as isize;
            let b = cnt0 * dfs(i + 1, j - dec, 0, n, cnt0, cnt1, memo) % MOD;
            let res = (a + b) % MOD;
            memo[i][ju][prev_parity] = res;
            res
        }

        let mut memo = vec![vec![[-1i64; 2]; k + 1]; n];
        dfs(0, k as isize, 1, n, cnt0, cnt1, &mut memo) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3339](https://leetcode.cn/problems/find-the-number-of-k-even-arrays/description/) · [LeetCode #3339](https://leetcode.com/problems/find-the-number-of-k-even-arrays/description/)。
