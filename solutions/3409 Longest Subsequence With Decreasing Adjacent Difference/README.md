# [3409. 最长相邻绝对差递减子序列 (Longest Subsequence With Decreasing Adjacent Difference)](https://leetcode.cn/problems/longest-subsequence-with-decreasing-adjacent-difference/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-subsequence-with-decreasing-adjacent-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-subsequence-with-decreasing-adjacent-difference/description/) | 源码：[JavaScript](./3409%20Longest%20Subsequence%20With%20Decreasing%20Adjacent%20Difference.js) · [Go](./3409%20Longest%20Subsequence%20With%20Decreasing%20Adjacent%20Difference.go) · [Rust](./3409%20Longest%20Subsequence%20With%20Decreasing%20Adjacent%20Difference.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>你的任务是找到 <code>nums</code>&nbsp;中的 <strong>最长 <span data-keyword="subsequence-array">子序列</span></strong>&nbsp;<code>seq</code>&nbsp;，这个子序列中相邻元素的 <strong>绝对差</strong>&nbsp;构成一个 <strong>非递增</strong>&nbsp;整数序列。换句话说，<code>nums</code>&nbsp;中的序列&nbsp;<code>seq<sub>0</sub></code>, <code>seq<sub>1</sub></code>, <code>seq<sub>2</sub></code>, ..., <code>seq<sub>m</sub></code>&nbsp;满足&nbsp;<code>|seq<sub>1</sub> - seq<sub>0</sub>| &gt;= |seq<sub>2</sub> - seq<sub>1</sub>| &gt;= ... &gt;= |seq<sub>m</sub> - seq<sub>m - 1</sub>|</code>&nbsp;。</p>

<p>请你返回这个子序列的长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [16,6,3]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><b>解释：</b></p>

<p>最长子序列是&nbsp;<code>[16, 6, 3]</code>&nbsp;，相邻绝对差值为&nbsp;<code>[10, 3]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [6,5,3,4,2,1]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>最长子序列是&nbsp;<code>[6, 4, 2, 1]</code>&nbsp;，相邻绝对差值为&nbsp;<code>[2, 2, 1]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [10,20,10,19,10,20]</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><b>解释：</b></p>

<p>最长子序列是&nbsp;<code>[10, 20, 10, 19, 10]</code>&nbsp;，相邻绝对差值为&nbsp;<code>[10, 10, 9, 9]</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 300</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子序列要求相邻差的绝对值严格递减。 $n\le 10^4$，若按子序列子集枚举不可行；值域却只有 $[1,300]$，相邻差至多 $299$。
>
> 决策只依赖于「当前结尾的值」与「上一段相邻差」，据此转移可以在值域上完成。
>
> 设 $f[v][d]$ 为以值 $v$ 结尾、最后一段差为 $d$ 的最长长度。加入 $x$ 时枚举上一个值 $y$ 与差 $d>|x-y|$，用 $f[y][d]$ 更新 $f[x][|x-y|]$。值域有限，总时间可接受。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Adjacent absolute differences in the subsequence must strictly decrease. $n\le 10^4$ rules out subset enumeration, but values lie in $[1,300]$, so differences are at most $299$.
>
> A state only needs the last value and the last difference; transitions can run over that small domain.
>
> Let $f[v][d]$ be the longest subsequence ending with value $v$ whose last difference is $d$. When inserting $x$, we enumerate a previous value $y$ and a larger difference $d>|x-y|$, and update $f[x][|x-y|]$ from $f[y][d]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["获取值域上限 mx，初始化二维 dp[v][d]"]
    A --> B["从左到右遍历元素 x"]
    B --> C["枚举上一个值 nx 计算绝对差 d = abs(x - nx)"]
    C --> D["用 dp[nx][d] + 1 更新 dp[x][d] 与最优结果"]
    D --> E["倒序对 dp[x] 求后缀最大值以便后续转移"]
    E --> Z(["返回全局最长子序列长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3409 Longest Subsequence With Decreasing Adjacent Difference.js](./3409%20Longest%20Subsequence%20With%20Decreasing%20Adjacent%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-subsequence-with-decreasing-adjacent-difference/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubsequence = function(nums) {
    let mx = 0;
    for (const x of nums) {
        if (x > mx) mx = x;
    }
    const dp = Array.from({ length: mx }, () => new Int32Array(mx));
    let result = 2;
    for (let x of nums) {
        x -= 1;
        const row = dp[x];
        for (let nx = 0; nx < mx; nx++) {
            const d = nx >= x ? nx - x : x - nx;
            const cand = dp[nx][d] + 1;
            if (cand > row[d]) row[d] = cand;
        }
        for (let d = mx - 2; d >= 0; d--) {
            if (row[d + 1] > row[d]) row[d] = row[d + 1];
        }
        if (row[0] > result) result = row[0];
    }
    return result;
};
```

### Go

> 源码：[3409 Longest Subsequence With Decreasing Adjacent Difference.go](./3409%20Longest%20Subsequence%20With%20Decreasing%20Adjacent%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/longest-subsequence-with-decreasing-adjacent-difference/description/

func longestSubsequence(nums []int) int {
	mx := 0
	for _, x := range nums {
		if x > mx {
			mx = x
		}
	}
	dp := make([][]int, mx)
	for i := range dp {
		dp[i] = make([]int, mx)
	}
	result := 2
	for _, x := range nums {
		x--
		row := dp[x]
		for nx := 0; nx < mx; nx++ {
			d := nx - x
			if d < 0 {
				d = -d
			}
			if cand := dp[nx][d] + 1; cand > row[d] {
				row[d] = cand
			}
		}
		for d := mx - 2; d >= 0; d-- {
			if row[d+1] > row[d] {
				row[d] = row[d+1]
			}
		}
		if row[0] > result {
			result = row[0]
		}
	}
	return result
}
```

### Rust

> 源码：[3409 Longest Subsequence With Decreasing Adjacent Difference.rs](./3409%20Longest%20Subsequence%20With%20Decreasing%20Adjacent%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-subsequence-with-decreasing-adjacent-difference/description/

impl Solution {
    pub fn longest_subsequence(nums: Vec<i32>) -> i32 {
        let mx = *nums.iter().max().unwrap() as usize;
        let mut dp = vec![vec![0i32; mx]; mx];
        let mut result = 2i32;

        for val in nums {
            let x = (val - 1) as usize;
            for nx in 0..mx {
                let d = x.abs_diff(nx);
                let cand = dp[nx][d] + 1;
                if cand > dp[x][d] {
                    dp[x][d] = cand;
                }
            }
            for d in (0..mx.saturating_sub(1)).rev() {
                if dp[x][d + 1] > dp[x][d] {
                    dp[x][d] = dp[x][d + 1];
                }
            }
            result = result.max(dp[x][0]);
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3409](https://leetcode.cn/problems/longest-subsequence-with-decreasing-adjacent-difference/description/) · [LeetCode #3409](https://leetcode.com/problems/longest-subsequence-with-decreasing-adjacent-difference/description/)。
