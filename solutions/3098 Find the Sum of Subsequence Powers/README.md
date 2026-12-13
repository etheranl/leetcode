# [3098. 求出所有子序列的能量和 (Find the Sum of Subsequence Powers)](https://leetcode.cn/problems/find-the-sum-of-subsequence-powers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-sum-of-subsequence-powers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-sum-of-subsequence-powers/description/) | 源码：[JavaScript](./3098%20Find%20the%20Sum%20of%20Subsequence%20Powers.js) · [Go](./3098%20Find%20the%20Sum%20of%20Subsequence%20Powers.go) · [Rust](./3098%20Find%20the%20Sum%20of%20Subsequence%20Powers.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个 <strong>正</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;。</p>

<p>一个 <span data-keyword="subsequence-array">子序列</span> 的 <strong>能量</strong>&nbsp;定义为子序列中&nbsp;<strong>任意</strong>&nbsp;两个元素的差值绝对值的 <strong>最小值</strong>&nbsp;。</p>

<p>请你返回 <code>nums</code>&nbsp;中长度 <strong>等于</strong>&nbsp;<code>k</code>&nbsp;的 <strong>所有</strong>&nbsp;子序列的 <strong>能量和</strong>&nbsp;。</p>

<p>由于答案可能会很大，将答案对&nbsp;<code>10<sup>9 </sup>+ 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4], k = 3</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code>&nbsp;中总共有 4 个长度为 3 的子序列：<code>[1,2,3]</code>&nbsp;，<code>[1,3,4]</code>&nbsp;，<code>[1,2,4]</code>&nbsp;和&nbsp;<code>[2,3,4]</code>&nbsp;。能量和为 <code>|2 - 3| + |3 - 4| + |2 - 1| + |3 - 4| = 4</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,2], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code>&nbsp;中唯一一个长度为 2 的子序列是&nbsp;<code>[2,2]</code>&nbsp;。能量和为&nbsp;<code>|2 - 2| = 0</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [4,3,-1], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>10</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code>&nbsp;总共有 3 个长度为 2 的子序列：<code>[4,3]</code>&nbsp;，<code>[4,-1]</code>&nbsp;和&nbsp;<code>[3,-1]</code>&nbsp;。能量和为&nbsp;<code>|4 - 3| + |4 - (-1)| + |3 - (-1)| = 10</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 50</code></li>
	<li><code>-10<sup>8</sup> &lt;= nums[i] &lt;= 10<sup>8</sup> </code></li>
	<li><code>2 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 子序列能量是其中任意两数差的最小值，求所有长为 $k$ 的子序列能量之和。 $n \le 50$。
>
> 排序后相邻被选元素的差才可能成为该子序列的最小差，状态可用「当前位置、上一个选中下标、剩余个数、当前最小差」描述。
>
> 记忆化 $\textit{dfs}(i,j,k,mi)$：不选 $i$ 则保持 $j$；选 $i$ 则用 $\textit{nums}[i]-\textit{nums}[j]$ 更新最小差。排序保证差为非负。

由于题目涉及子序列元素的最小差值，我们不妨对数组 $\textit{nums}$ 进行排序，这样可以方便我们计算子序列元素的最小差值。

接下来，我们设计一个函数 $\textit{dfs}(i, j, k, mi)$，表示当前处理到第 $i$ 个元素，上一个选取的是第 $j$ 个元素，还需要选取 $k$ 个元素，当前的最小差值为 $mi$ 时，能量和的值。那么答案就是 $\textit{dfs}(0, n, k, +\infty)$。（若上一个选取的是第 $n$ 个元素，表示之前没有选取过元素）

函数 $\textit{dfs}(i, j, k, mi)$ 的执行过程如下：

- 如果 $i \geq n$，表示已经处理完了所有的元素，如果 $k = 0$，返回 $mi$，否则返回 $0$；
- 如果剩余的元素个数 $n - i$ 不足 $k$ 个，返回 $0$；
- 否则，我们可以选择不选取第 $i$ 个元素，可以获得的能量和为 $\textit{dfs}(i + 1, j, k, mi)$；
- 也可以选择选取第 $i$ 个元素。如果 $j = n$，表示之前没有选取过元素，那么可以获得的能量和为 $\textit{dfs}(i + 1, i, k - 1, mi)$；否则，可以获得的能量和为 $\textit{dfs}(i + 1, i, k - 1, \min(mi, \textit{nums}[i] - \textit{nums}[j]))$。
- 我们累加上述结果，并对 $10^9 + 7$ 取模后返回。

为了避免重复计算，我们可以使用记忆化搜索的方法，将已经计算过的结果保存起来。

时间复杂度 $O(n^4k)$，空间复杂度 $O(n^4k)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> The power of a subsequence is the minimum pairwise difference; we sum that over subsequences of length $k$. $n \le 50$.
>
> After sorting, only differences of consecutively chosen values can be the minimum, so a state is the current index, the last chosen index, how many picks remain, and the current minimum.
>
> Memoized $\textit{dfs}(i,j,k,mi)$ skips $i$ or takes it and updates the minimum by $\textit{nums}[i]-\textit{nums}[j]$. Sorting keeps those differences non-negative.

Given the problem involves the minimum difference between elements of a subsequence, we might as well sort the array $\textit{nums}$, which facilitates the calculation of the minimum difference between subsequence elements.

Next, we design a function $\textit{dfs}(i, j, k, mi)$, representing the value of the energy sum when processing the $i$-th element, the last selected element is the $j$-th element, $k$ more elements need to be selected, and the current minimum difference is $mi$. Therefore, the answer is $\textit{dfs}(0, n, k, +\infty)$ (If the last selected element is the $n$-th element, it indicates that no element has been selected before).

The execution process of the function $\textit{dfs}(i, j, k, mi)$ is as follows:

- If $i \geq n$, it means all elements have been processed. If $k = 0$, return $mi$; otherwise, return $0$.
- If the remaining number of elements $n - i$ is less than $k$, return $0$.
- Otherwise, we can choose not to select the $i$-th element, and the energy sum obtained is $\textit{dfs}(i + 1, j, k, mi)$.
- We can also choose to select the $i$-th element. If $j = n$, it means no element has been selected before, then the energy sum obtained is $\textit{dfs}(i + 1, i, k - 1, mi)$; otherwise, the energy sum obtained is $\textit{dfs}(i + 1, i, k - 1, \min(mi, \textit{nums}[i] - \textit{nums}[j]))$.
- We add up the above results and return the result modulo $10^9 + 7$.

To avoid repeated calculations, we can use memoization, saving the results that have already been calculated.

The time complexity is $O(n^4k)$, and the space complexity is $O(n^4k)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与长度 k"]) --> A["对 nums 升序排序"]
    A --> B["定义记忆化 dfs(i, j, rem, mi)"]
    B --> C{"剩余长度不足或 rem 等于 0?"}
    C -->|"rem 等于 0"| D(["返回当前最小差 mi"])
    C -->|"不选 nums[i]"| E["递归 dfs(i+1, j, rem, mi)"]
    C -->|"选入 nums[i]"| F["用 nums[i]-nums[j] 更新 mi 后递归"]
    E --> G["累加两分支结果并取模记忆化"]
    F --> G
    G --> Z(["返回所有选法能量和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3098 Find the Sum of Subsequence Powers.js](./3098%20Find%20the%20Sum%20of%20Subsequence%20Powers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-sum-of-subsequence-powers/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function sumOfPowers(nums, k) {
    const mod = BigInt(1e9 + 7);
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    const f = new Map();
    function dfs(i, j, k, mi) {
        if (i >= n) {
            if (k === 0) {
                return BigInt(mi);
            }
            return BigInt(0);
        }
        if (n - i < k) {
            return BigInt(0);
        }
        const key = BigInt(mi) << BigInt(18) | BigInt(i) << BigInt(12) | BigInt(j) << BigInt(6) | BigInt(k);
        if (f.has(key)) {
            return f.get(key);
        }
        let ans = dfs(i + 1, j, k, mi);
        if (j === n) {
            ans += dfs(i + 1, i, k - 1, mi);
        } else {
            ans += dfs(i + 1, i, k - 1, Math.min(mi, nums[i] - nums[j]));
        }
        ans %= mod;
        f.set(key, ans);
        return ans;
    }
    return Number(dfs(0, n, k, Number.MAX_SAFE_INTEGER));
}
```

### Go

> 源码：[3098 Find the Sum of Subsequence Powers.go](./3098%20Find%20the%20Sum%20of%20Subsequence%20Powers.go)

```go
// @desc see:https://leetcode.com/problems/find-the-sum-of-subsequence-powers/description/

func sumOfPowers(nums []int, k int) int {
	const mod int = 1e9 + 7
	sort.Ints(nums)
	n := len(nums)
	f := map[int]int{}
	var dfs func(i, j, k, mi int) int
	dfs = func(i, j, k, mi int) int {
		if i >= n {
			if k == 0 {
				return mi
			}
			return 0
		}
		if n-i < k {
			return 0
		}
		key := mi<<18 | (i << 12) | (j << 6) | k
		if v, ok := f[key]; ok {
			return v
		}
		ans := dfs(i+1, j, k, mi)
		if j == n {
			ans += dfs(i+1, i, k-1, mi)
		} else {
			ans += dfs(i+1, i, k-1, min(mi, nums[i]-nums[j]))
		}
		ans %= mod
		f[key] = ans
		return ans
	}
	return dfs(0, n, k, math.MaxInt)
}
```

### Rust

> 源码：[3098 Find the Sum of Subsequence Powers.rs](./3098%20Find%20the%20Sum%20of%20Subsequence%20Powers.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-sum-of-subsequence-powers/description/

use std::collections::HashMap;

impl Solution {
    pub fn sum_of_powers(mut nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        nums.sort_unstable();
        let n = nums.len();
        let mut memo: HashMap<(usize, usize, usize, i32), i64> = HashMap::new();

        fn dfs(
            i: usize,
            j: usize,
            k: usize,
            mi: i32,
            nums: &[i32],
            memo: &mut HashMap<(usize, usize, usize, i32), i64>,
        ) -> i64 {
            let n = nums.len();
            if i >= n {
                return if k == 0 { (mi as i64) % MOD } else { 0 };
            }
            if n - i < k {
                return 0;
            }
            let key = (i, j, k, mi);
            if let Some(&v) = memo.get(&key) {
                return v;
            }
            let mut ans = dfs(i + 1, j, k, mi, nums, memo);
            if k > 0 {
                let next_mi = if j == n { mi } else { mi.min(nums[i] - nums[j]) };
                ans = (ans + dfs(i + 1, i, k - 1, next_mi, nums, memo)) % MOD;
            }
            memo.insert(key, ans);
            ans
        }

        dfs(0, n, k as usize, i32::MAX, &nums, &mut memo) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3098](https://leetcode.cn/problems/find-the-sum-of-subsequence-powers/description/) · [LeetCode #3098](https://leetcode.com/problems/find-the-sum-of-subsequence-powers/description/)。
