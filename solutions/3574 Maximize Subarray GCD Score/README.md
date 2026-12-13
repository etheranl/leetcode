# [3574. 最大子数组 GCD 分数 (Maximize Subarray GCD Score)](https://leetcode.cn/problems/maximize-subarray-gcd-score/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`枚举`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-subarray-gcd-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-subarray-gcd-score/description/) | 源码：[JavaScript](./3574%20Maximize%20Subarray%20GCD%20Score.js) · [Go](./3574%20Maximize%20Subarray%20GCD%20Score.go) · [Rust](./3574%20Maximize%20Subarray%20GCD%20Score.rs)

## 题目描述

<p>给你一个正整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>你最多可以执行 <code>k</code> 次操作。在每次操作中，你可以选择数组中的一个元素并将其值&nbsp;<strong>翻倍&nbsp;</strong>。每个元素&nbsp;<strong>最多&nbsp;</strong>只能翻倍一次。</p>

<p>连续&nbsp;<strong>子数组&nbsp;</strong>的&nbsp;<strong>分数&nbsp;</strong>定义为其所有元素的最大公约数 (GCD) 与子数组长度的&nbsp;<strong>乘积&nbsp;</strong>。</p>

<p>你的任务是返回修改后数组中选择一个连续子数组可以获得的最大&nbsp;<strong>分数&nbsp;</strong>。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>子数组&nbsp;</strong>是数组中连续的元素序列。</li>
	<li>数组的&nbsp;<strong>最大公约数 (GCD)</strong> 是能整除数组所有元素的最大整数。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,4], k = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">8</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>使用一次操作将 <code>nums[0]</code> 翻倍到 4。修改后的数组变为 <code>[4, 4]</code>。</li>
	<li>子数组 <code>[4, 4]</code> 的 GCD 是 4，长度是 2。</li>
	<li>因此，最大可能分数是 <code>2 × 4 = 8</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [3,5,7], k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">14</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>使用一次操作将 <code>nums[2]</code> 翻倍到 14。修改后的数组变为 <code>[3, 5, 14]</code>。</li>
	<li>子数组 <code>[14]</code> 的 GCD 是 14，长度是 1。</li>
	<li>因此，最大可能分数是 <code>1 × 14 = 14</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [5,5,5], k = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">15</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>子数组 <code>[5, 5, 5]</code> 的 GCD 是 5，长度是 3。</li>
	<li>因为翻倍任何元素都不能提高分数，所以最大分数是 <code>3 × 5 = 15</code>。</li>
</ul>

<p>&nbsp;</p>
</div>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 1500</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 数学

> **思考**
>
> $n \le 1500$，可枚举全部子数组。每个数至多乘一次 $2$，子数组 GCD 至多再乘 $2$，是否乘得上取决于因子 $2$ 最少的那些位置个数是否 $\le k$。
>
> 预处理每个数的 $2$ 的幂次。枚举左端并扩展右端，维护区间 GCD、最小幂次及其出现次数，按 $t \le k$ 决定分数为 $g$ 还是 $2g$，再乘长度。

我们注意到，题目中数组的长度 $n \leq 1500$，因此，我们可以枚举所有的子数组。对于每个子数组，计算其 GCD 分数，找出最大值即为答案。

由于每个数最多只能翻倍一次，那么子数组的 GCD 最多也只能乘以 $2$，因此，我们需要统计子数组中每个数的因子 $2$ 的个数的最小值，以及这个最小值的出现次数。如果次数大于 $k$，则 GCD 分数为 GCD，否则 GCD 分数为 GCD 乘以 $2$。

因此，我们可以预处理每个数的因子 $2$ 的个数，然后在枚举子数组时，维护当前子数组的 GCD、最小因子 $2$ 的个数以及其出现次数即可。

时间复杂度 $O(n^2 \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Mathematics

> **Thinking**
>
> $n \le 1500$, so every subarray can be enumerated. Each value may be doubled once, so the GCD at most doubles, and it does so only when the positions with the fewest factors of $2$ number at most $k$.
>
> Precompute the $2$-adic valuation of each entry. Expand $r$ from each $l$, keep the running GCD, the minimum valuation and its multiplicity, and score $g$ or $2g$ times the length.

We notice that the length of the array in this problem is $n \leq 1500$, so we can enumerate all subarrays. For each subarray, calculate its GCD score and find the maximum value as the answer.

Since each number can be doubled at most once, the GCD of a subarray can be multiplied by at most $2$. Therefore, we need to count the minimum number of factors of $2$ among all numbers in the subarray, as well as the number of times this minimum occurs. If the count is greater than $k$, the GCD score is the GCD itself; otherwise, the GCD score is the GCD multiplied by $2$.

Thus, we can preprocess the number of factors of $2$ for each number, and when enumerating subarrays, maintain the current subarray's GCD, the minimum number of factors of $2$, and the number of times this minimum occurs.

The time complexity is $O(n^2 \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与操作上限 k"]) --> A["预处理每个数的因子 2 幂次 cnt[i]"]
    A --> B["枚举左端点 l 并向右扩展右端点 r"]
    B --> C["维护区间 GCD g、最小幂次 mi 及个数 t"]
    C --> D{"t ≤ k 且可全部乘 2?"}
    D -->|"是"| E["候选分数为 2 * g * (r - l + 1)"]
    D -->|"否"| F["候选分数为 g * (r - l + 1)"]
    E --> G["更新最大分数 ans"]
    F --> G
    G --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3574 Maximize Subarray GCD Score.js](./3574%20Maximize%20Subarray%20GCD%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-subarray-gcd-score/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxGCDScore(nums, k) {
    const n = nums.length;
    const cnt = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        let x = nums[i];
        while(x % 2 === 0){
            cnt[i]++;
            x /= 2;
        }
    }
    let ans = 0;
    for(let l = 0; l < n; ++l){
        let g = 0;
        let mi = Number.MAX_SAFE_INTEGER;
        let t = 0;
        for(let r = l; r < n; ++r){
            g = gcd(g, nums[r]);
            if (cnt[r] < mi) {
                mi = cnt[r];
                t = 1;
            } else if (cnt[r] === mi) {
                t++;
            }
            const len = r - l + 1;
            const score = (t > k ? g : g * 2) * len;
            ans = Math.max(ans, score);
        }
    }
    return ans;
}
function gcd(a, b) {
    while(b !== 0){
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}
```

### Go

> 源码：[3574 Maximize Subarray GCD Score.go](./3574%20Maximize%20Subarray%20GCD%20Score.go)

```go
// @desc see:https://leetcode.com/problems/maximize-subarray-gcd-score/description/

func maxGCDScore(nums []int, k int) int64 {
	n := len(nums)
	cnt := make([]int, n)
	for i, x := range nums {
		for x%2 == 0 {
			cnt[i]++
			x /= 2
		}
	}

	ans := 0
	for l := 0; l < n; l++ {
		g := 0
		mi := math.MaxInt32
		t := 0
		for r := l; r < n; r++ {
			g = gcd(g, nums[r])
			if cnt[r] < mi {
				mi = cnt[r]
				t = 1
			} else if cnt[r] == mi {
				t++
			}
			length := r - l + 1
			score := g * length
			if t <= k {
				score *= 2
			}
			ans = max(ans, score)
		}
	}

	return int64(ans)
}

func gcd(a, b int) int {
	for b != 0 {
		a, b = b, a%b
	}
	return a
}
```

### Rust

> 源码：[3574 Maximize Subarray GCD Score.rs](./3574%20Maximize%20Subarray%20GCD%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-subarray-gcd-score/description/

impl Solution {
    pub fn max_gcd_score(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let mut cnt = vec![0i32; n];
        for i in 0..n {
            let mut x = nums[i];
            while x % 2 == 0 {
                cnt[i] += 1;
                x /= 2;
            }
        }

        let mut ans: i64 = 0;
        for l in 0..n {
            let mut g: i32 = 0;
            let mut mi: i32 = 1 << 30;
            let mut t: i32 = 0;
            for r in l..n {
                g = Self::gcd(g, nums[r]);
                if cnt[r] < mi {
                    mi = cnt[r];
                    t = 1;
                } else if cnt[r] == mi {
                    t += 1;
                }
                let val = if t > k { g as i64 } else { (g * 2) as i64 };
                ans = ans.max((r as i64 - l as i64 + 1) * val);
            }
        }
        ans
    }

    fn gcd(a: i32, b: i32) -> i32 {
        if b == 0 {
            a
        } else {
            Self::gcd(b, a % b)
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3574](https://leetcode.cn/problems/maximize-subarray-gcd-score/description/) · [LeetCode #3574](https://leetcode.com/problems/maximize-subarray-gcd-score/description/)。
