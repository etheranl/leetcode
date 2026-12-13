# [3336. 最大公约数相等的子序列数量 (Find the Number of Subsequences With Equal GCD)](https://leetcode.cn/problems/find-the-number-of-subsequences-with-equal-gcd/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`最大公约数`、`数论`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-number-of-subsequences-with-equal-gcd/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-number-of-subsequences-with-equal-gcd/description/) | 源码：[JavaScript](./3336%20Find%20the%20Number%20of%20Subsequences%20With%20Equal%20GCD.js) · [Go](./3336%20Find%20the%20Number%20of%20Subsequences%20With%20Equal%20GCD.go) · [Rust](./3336%20Find%20the%20Number%20of%20Subsequences%20With%20Equal%20GCD.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>请你统计所有满足以下条件的 <strong>非空</strong> <span data-keyword="subsequence-array">子序列</span> 对 <code>(seq1, seq2)</code> 的数量：</p>

<ul>
	<li>子序列 <code>seq1</code> 和 <code>seq2</code> <strong>不相交</strong>，意味着 <code>nums</code> 中 <strong>不存在 </strong>同时出现在两个序列中的下标。</li>
	<li><code>seq1</code> 元素的 <span data-keyword="gcd-function">GCD</span> 等于 <code>seq2</code> 元素的 GCD。</li>
</ul>

<p>返回满足条件的子序列对的总数。</p>

<p>由于答案可能非常大，请返回其对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<p>元素 GCD 等于 1 的子序列对有：</p>

<ul>
	<li><code>([<strong><u>1</u></strong>, 2, 3, 4], [1, <strong><u>2</u></strong>, <strong><u>3</u></strong>, 4])</code></li>
	<li><code>([<strong><u>1</u></strong>, 2, 3, 4], [1, <strong><u>2</u></strong>, <strong><u>3</u></strong>, <strong><u>4</u></strong>])</code></li>
	<li><code>([<strong><u>1</u></strong>, 2, 3, 4], [1, 2, <strong><u>3</u></strong>, <strong><u>4</u></strong>])</code></li>
	<li><code>([<strong><u>1</u></strong>, <strong><u>2</u></strong>, 3, 4], [1, 2, <strong><u>3</u></strong>, <strong><u>4</u></strong>])</code></li>
	<li><code>([<strong><u>1</u></strong>, 2, 3, <strong><u>4</u></strong>], [1, <strong><u>2</u></strong>, <strong><u>3</u></strong>, 4])</code></li>
	<li><code>([1, <strong><u>2</u></strong>, <strong><u>3</u></strong>, 4], [<strong><u>1</u></strong>, 2, 3, 4])</code></li>
	<li><code>([1, <strong><u>2</u></strong>, <strong><u>3</u></strong>, 4], [<strong><u>1</u></strong>, 2, 3, <strong><u>4</u></strong>])</code></li>
	<li><code>([1, <strong><u>2</u></strong>, <strong><u>3</u></strong>, <strong><u>4</u></strong>], [<strong><u>1</u></strong>, 2, 3, 4])</code></li>
	<li><code>([1, 2, <strong><u>3</u></strong>, <strong><u>4</u></strong>], [<strong><u>1</u></strong>, 2, 3, 4])</code></li>
	<li><code>([1, 2, <strong><u>3</u></strong>, <strong><u>4</u></strong>], [<strong><u>1</u></strong>, <strong><u>2</u></strong>, 3, 4])</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [10,20,30]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>元素 GCD 等于 10 的子序列对有：</p>

<ul>
	<li><code>([<strong><u>10</u></strong>, 20, 30], [10, <strong><u>20</u></strong>, <strong><u>30</u></strong>])</code></li>
	<li><code>([10, <strong><u>20</u></strong>, <strong><u>30</u></strong>], [<strong><u>10</u></strong>, 20, 30])</code></li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">50</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 200</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 200</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 要统计两段不相交子序列 GCD 相等的方案。 $n,M \le 200$，按「下标、第一段 GCD、第二段 GCD」记忆化，状态约为 $n M^2$。
>
> 每个元素有三种去向：不选、进入第一段、进入第二段，GCD 用 $\gcd(\textit{nums}[i], \cdot)$ 更新；空段的 GCD 约定为 $0$。
>
> 终点要求两段 GCD 相等。初始调用含两个空段，答案需减 $1$ 后再取模。

我们设计一个函数 $\textit{dfs}(i, j, k)$，表示考虑数组下标 $0 \sim i$ 的元素，当前第一个子序列的 GCD 为 $j$、第二个子序列的 GCD 为 $k$ 时的方案数。约定空子序列的 GCD 为 $0$，且 $\gcd(x, 0) = x$。

对于当前位置 $i$ 的元素，有三种选择：

1. 不放入任一子序列，转移到 $\textit{dfs}(i - 1, j, k)$；
2. 放入第一个子序列，转移到 $\textit{dfs}(i - 1, \gcd(\textit{nums}[i], j), k)$；
3. 放入第二个子序列，转移到 $\textit{dfs}(i - 1, j, \gcd(\textit{nums}[i], k))$。

边界条件：当 $i \lt 0$ 时，若 $j = k$ 则返回 $1$，否则返回 $0$。

初始调用 $\textit{dfs}(n - 1, 0, 0)$ 会统计所有 GCD 相等的方案（含两个子序列均为空的情况），因此答案需减 $1$，再对 $10^9 + 7$ 取模。

时间复杂度 $O(nm^2 \log m)$，空间复杂度 $O(nm^2)$。其中 $n$ 是数组长度， $m$ 是数组中的最大值。

## Solution Explanation (English)

### Solution 1: Memoization

> **Thinking**
>
> We count pairs of disjoint subsequences with equal GCD. With $n,M \le 200$, memoizing on index and the two running GCDs has about $n M^2$ states.
>
> Each value is skipped, folded into the first GCD, or folded into the second; an empty subsequence has GCD $0$.
>
> A finished state is valid when the two GCDs are equal. The initial call includes two empty subsequences, so we subtract $1$ before reducing modulo $10^9+7$.

We define a function $\textit{dfs}(i, j, k)$ as the number of ways when considering elements with indices $0 \sim i$, where the current GCD of the first subsequence is $j$ and that of the second subsequence is $k$. By convention, the GCD of an empty subsequence is $0$, and $\gcd(x, 0) = x$.

For the element at index $i$, there are three choices:

1. Skip it: transition to $\textit{dfs}(i - 1, j, k)$;
2. Put it into the first subsequence: transition to $\textit{dfs}(i - 1, \gcd(\textit{nums}[i], j), k)$;
3. Put it into the second subsequence: transition to $\textit{dfs}(i - 1, j, \gcd(\textit{nums}[i], k))$.

Base case: when $i \lt 0$, return $1$ if $j = k$, otherwise return $0$.

The initial call $\textit{dfs}(n - 1, 0, 0)$ counts all pairs with equal GCDs, including the case where both subsequences are empty. Therefore, we subtract $1$ and take the result modulo $10^9 + 7$.

The time complexity is $O(nm^2 \log m)$, and the space complexity is $O(nm^2)$, where $n$ is the length of the array and $m$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["定义记忆化搜索 dfs(i, g1, g2) 记两段当前 GCD"]
    A --> B{"i 到达数组末尾 n?"}
    B -->|"是"| C["若 g1 = g2 返回 1，否则返回 0"]
    B -->|"否"| D["分三支转移：跳过、并入第一段、并入第二段并更新 gcd"]
    D --> E["三支结果相加取模并缓存到 f[i][g1][g2]"]
    E --> Z(["计算 dfs(0, 0, 0) - 1 剔除全空方案并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3336 Find the Number of Subsequences With Equal GCD.js](./3336%20Find%20the%20Number%20of%20Subsequences%20With%20Equal%20GCD.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-subsequences-with-equal-gcd/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function subsequencePairCount(nums) {
    const mod = 1_000_000_007;
    const n = nums.length;
    const m = Math.max(...nums);
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: m + 1
        }, ()=>new Array(m + 1).fill(-1)));
    const gcd = (a, b)=>{
        a = Math.abs(a);
        b = Math.abs(b);
        while(b !== 0){
            [a, b] = [
                b,
                a % b
            ];
        }
        return a;
    };
    const dfs = (i, j, k)=>{
        if (i < 0) {
            return j === k ? 1 : 0;
        }
        let res = f[i][j][k];
        if (res < 0) {
            const x = nums[i];
            res = ((dfs(i - 1, j, k) + dfs(i - 1, gcd(x, j), k)) % mod + dfs(i - 1, j, gcd(x, k))) % mod;
            f[i][j][k] = res;
        }
        return res;
    };
    return ((dfs(n - 1, 0, 0) - 1) % mod + mod) % mod;
}
```

### Go

> 源码：[3336 Find the Number of Subsequences With Equal GCD.go](./3336%20Find%20the%20Number%20of%20Subsequences%20With%20Equal%20GCD.go)

```go
// @desc see:https://leetcode.com/problems/find-the-number-of-subsequences-with-equal-gcd/description/

func subsequencePairCount(nums []int) int {
	const mod = 1_000_000_007
	n := len(nums)
	m := slices.Max(nums)
	f := make([][][]int, n)
	for i := range f {
		f[i] = make([][]int, m+1)
		for j := range f[i] {
			f[i][j] = make([]int, m+1)
			for k := range f[i][j] {
				f[i][j][k] = -1
			}
		}
	}
	var gcd func(int, int) int
	gcd = func(a, b int) int {
		if b == 0 {
			return a
		}
		return gcd(b, a%b)
	}
	var dfs func(i, j, k int) int
	dfs = func(i, j, k int) int {
		if i < 0 {
			if j == k {
				return 1
			}
			return 0
		}
		res := &f[i][j][k]
		if *res < 0 {
			x := nums[i]
			*res = ((dfs(i-1, j, k)+
				dfs(i-1, gcd(x, j), k))%mod +
				dfs(i-1, j, gcd(x, k))) % mod
		}
		return *res
	}
	return (dfs(n-1, 0, 0) - 1 + mod) % mod
}
```

### Rust

> 源码：[3336 Find the Number of Subsequences With Equal GCD.rs](./3336%20Find%20the%20Number%20of%20Subsequences%20With%20Equal%20GCD.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-number-of-subsequences-with-equal-gcd/description/

impl Solution {
    pub fn subsequence_pair_count(nums: Vec<i32>) -> i32 {
        fn gcd(mut first: usize, mut second: usize) -> usize {
            while second != 0 {
                let remainder = first % second;
                first = second;
                second = remainder;
            }
            first
        }
        const MOD: i32 = 1_000_000_007;
        const GCD_STATE_COUNT: usize = 201;
        let mut dp = [[0i32; GCD_STATE_COUNT]; GCD_STATE_COUNT];
        dp[0][0] = 1;
        for &num in nums.iter() {
            let value = num as usize;
            let mut gcd_with_value = [0usize; GCD_STATE_COUNT];
            for gcd_value in 0..GCD_STATE_COUNT {
                gcd_with_value[gcd_value] = gcd(gcd_value, value);
            }
            let mut next_dp = dp;
            for first_gcd in 0..GCD_STATE_COUNT {
                for second_gcd in 0..GCD_STATE_COUNT {
                    let count = dp[first_gcd][second_gcd];
                    if count == 0 {
                        continue;
                    }
                    let next_first_gcd = gcd_with_value[first_gcd];
                    let next_second_gcd = gcd_with_value[second_gcd];
                    next_dp[next_first_gcd][second_gcd] += count;
                    if next_dp[next_first_gcd][second_gcd] >= MOD {
                        next_dp[next_first_gcd][second_gcd] -= MOD;
                    }
                    next_dp[first_gcd][next_second_gcd] += count;
                    if next_dp[first_gcd][next_second_gcd] >= MOD {
                        next_dp[first_gcd][next_second_gcd] -= MOD;
                    }
                }
            }
            dp = next_dp;
        }
        let mut answer = 0;
        for gcd_value in 1..GCD_STATE_COUNT {
            answer += dp[gcd_value][gcd_value];
            if answer >= MOD {
                answer -= MOD;
            }
        }
        answer
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3336](https://leetcode.cn/problems/find-the-number-of-subsequences-with-equal-gcd/description/) · [LeetCode #3336](https://leetcode.com/problems/find-the-number-of-subsequences-with-equal-gcd/description/)。
