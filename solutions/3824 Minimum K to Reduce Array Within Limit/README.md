# [3824. 减小数组使其满足条件的最小 K 值 (Minimum K to Reduce Array Within Limit)](https://leetcode.cn/problems/minimum-k-to-reduce-array-within-limit/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-k-to-reduce-array-within-limit/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-k-to-reduce-array-within-limit/description/) | 源码：[JavaScript](./3824%20Minimum%20K%20to%20Reduce%20Array%20Within%20Limit.js) · [Go](./3824%20Minimum%20K%20to%20Reduce%20Array%20Within%20Limit.go) · [Rust](./3824%20Minimum%20K%20to%20Reduce%20Array%20Within%20Limit.rs)

## 题目描述

<p>给你一个 <strong>正</strong> 整数数组 <code>nums</code>。</p>

<p>对于一个正整数 <code>k</code>，定义 <code>nonPositive(nums, k)</code> 为使 <code>nums</code> 的每个元素都变为 <strong>非正数</strong> 所需的 <strong>最小</strong> <strong>操作</strong> 次数。在一次操作中，你可以选择一个下标 <code>i</code> 并将 <code>nums[i]</code> 减少 <code>k</code>。</p>

<p>返回一个整数，表示满足 <code>nonPositive(nums, k) &lt;= k<sup>2</sup></code> 的 <code>k</code> 的 <strong>最小</strong> 值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,7,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>当 <code>k = 3</code> 时，<code>nonPositive(nums, k) = 6 &lt;= k<sup>2</sup></code>。</p>

<ul>
	<li>减少 <code>nums[0] = 3</code> 一次。<code>nums[0]</code> 变为 <code>3 - 3 = 0</code>。</li>
	<li>减少 <code>nums[1] = 7</code> 三次。<code>nums[1]</code> 变为 <code>7 - 3 - 3 - 3 = -2</code>。</li>
	<li>减少 <code>nums[2] = 5</code> 两次。<code>nums[2]</code> 变为 <code>5 - 3 - 3 = -1</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>当 <code>k = 1</code> 时，<code>nonPositive(nums, k) = 1 &lt;= k<sup>2</sup></code>。</p>

<ul>
	<li>减少 <code>nums[0] = 1</code> 一次。<code>nums[0]</code> 变为 <code>1 - 1 = 0</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> $\textit{nonPositive}(\textit{nums},k)$ 为把每个元素降到非正所需的最少减 $k$ 次数，求满足该值 $\le k^2$ 的最小 $k$。 $n \le 10^5$。
>
> $k$ 增大时每次减得更多，所需次数不增，而 $k^2$ 递增，可行性单调。
>
> 对固定 $k$，次数为 $\sum \lceil \textit{nums}[i]/k \rceil$。在 $[1,10^5]$ 上二分最小可行 $k$。
>
> 检查函数线性扫描数组，总复杂度 $O(n \log M)$。

我们注意到，当 $k$ 增大时，越容易满足条件，这存在着单调性，因此我们可以使用二分查找来寻找最小的 $k$。

我们定义二分查找的左边界 $l = 1$，右边界 $r = 10^5$。在每次二分查找中，我们计算中间值 $\textit{mid} = \lfloor (l + r) / 2 \rfloor$，并判断当 $k = \textit{mid}$ 时，是否满足条件 $\textit{nonPositive}(\textit{nums}, k) \leq k^2$。如果满足条件，我们将右边界更新为 $r = \textit{mid}$，否则将左边界更新为 $l = \textit{mid} + 1$。当二分查找结束时，左边界 $l$ 即为所求的最小 $k$。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和最大范围。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> $\textit{nonPositive}(\textit{nums},k)$ is the number of subtract-$k$ steps to make every entry non-positive. We want the smallest $k$ with that count $\le k^2$, and $n \le 10^5$.
>
> Larger $k$ only decreases the step count while $k^2$ grows, so feasibility is monotone.
>
> For a fixed $k$ the count is $\sum \lceil \textit{nums}[i]/k \rceil$. Binary search the smallest feasible $k$ in $[1,10^5]$.
>
> Each check scans the array once, for $O(n \log M)$ overall.

We notice that as $k$ increases, it becomes easier to satisfy the condition. This exhibits monotonicity, so we can use binary search to find the minimum $k$.

We define the left boundary of the binary search as $l = 1$ and the right boundary as $r = 10^5$. In each binary search iteration, we calculate the middle value $\textit{mid} = \lfloor (l + r) / 2 \rfloor$ and determine whether the condition $\textit{nonPositive}(\textit{nums}, k) \leq k^2$ is satisfied when $k = \textit{mid}$. If the condition is satisfied, we update the right boundary to $r = \textit{mid}$; otherwise, we update the left boundary to $l = \textit{mid} + 1$. When the binary search ends, the left boundary $l$ is the minimum $k$ we are looking for.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the maximum range respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["设定二分查找区间 [1, 100000]"]
    A --> B["取中点 mid 计算减为非正总次数 t = 求和 ceil(x/mid)"]
    B --> C{"总次数 t ≤ mid * mid?"}
    C -->|"是"| D["收缩右边界 r = mid"]
    C -->|"否"| E["收缩左边界 l = mid + 1"]
    D --> B
    E --> B
    B -->|"l == r 收敛"| Z(["返回最小可行 K 值 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3824 Minimum K to Reduce Array Within Limit.js](./3824%20Minimum%20K%20to%20Reduce%20Array%20Within%20Limit.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-k-to-reduce-array-within-limit/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumK(nums) {
    const check = (k)=>{
        let t = 0;
        for (const x of nums){
            t += Math.floor((x + k - 1) / k);
        }
        return t <= k * k;
    };
    let l = 1, r = 100000;
    while(l < r){
        const mid = l + r >> 1;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
}
```

### Go

> 源码：[3824 Minimum K to Reduce Array Within Limit.go](./3824%20Minimum%20K%20to%20Reduce%20Array%20Within%20Limit.go)

```go
// @desc see:https://leetcode.com/problems/minimum-k-to-reduce-array-within-limit/description/

func minimumK(nums []int) int {
	check := func(k int) bool {
		t := 0
		for _, x := range nums {
			t += (x + k - 1) / k
		}
		return t <= k*k
	}

	return sort.Search(100000, func(k int) bool {
		if k == 0 {
			return false
		}
		return check(k)
	})
}
```

### Rust

> 源码：[3824 Minimum K to Reduce Array Within Limit.rs](./3824%20Minimum%20K%20to%20Reduce%20Array%20Within%20Limit.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-k-to-reduce-array-within-limit/description/

impl Solution {
    pub fn minimum_k(nums: Vec<i32>) -> i32 {
        let check = |k: i64| -> bool {
            let mut t = 0i64;
            for &x in &nums {
                t += (x as i64 + k - 1) / k;
            }
            t <= k * k
        };

        let (mut l, mut r) = (1i64, 100_000i64);
        while l < r {
            let mid = (l + r) >> 1;
            if check(mid) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3824](https://leetcode.cn/problems/minimum-k-to-reduce-array-within-limit/description/) · [LeetCode #3824](https://leetcode.com/problems/minimum-k-to-reduce-array-within-limit/description/)。
