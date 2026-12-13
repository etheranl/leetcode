# [3835. 开销小于等于 K 的子数组数目 (Count Subarrays With Cost Less Than or Equal to K)](https://leetcode.cn/problems/count-subarrays-with-cost-less-than-or-equal-to-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`单调队列`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-with-cost-less-than-or-equal-to-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-with-cost-less-than-or-equal-to-k/description/) | 源码：[JavaScript](./3835%20Count%20Subarrays%20With%20Cost%20Less%20Than%20or%20Equal%20to%20K.js) · [Go](./3835%20Count%20Subarrays%20With%20Cost%20Less%20Than%20or%20Equal%20to%20K.go) · [Rust](./3835%20Count%20Subarrays%20With%20Cost%20Less%20Than%20or%20Equal%20to%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，和一个整数 <code>k</code>。</p>

<p>对于任意子数组 <code>nums[l..r]</code>，其 <strong>开销</strong>&nbsp;定义为：</p>

<p><code>cost = (max(nums[l..r]) - min(nums[l..r])) * (r - l + 1)</code>。</p>

<p>返回一个整数，表示 <code>nums</code> 中开销&nbsp;<strong>小于或等于</strong> <code>k</code> 的子数组数量。</p>

<p><strong>子数组</strong> 是数组中连续的 <strong>非空</strong> 元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,2], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>考虑 <code>nums</code> 的所有子数组：</p>

<ul>
	<li><code>nums[0..0]</code>: <code>cost = (1 - 1) * 1 = 0</code></li>
	<li><code>nums[0..1]</code>: <code>cost = (3 - 1) * 2 = 4</code></li>
	<li><code>nums[0..2]</code>: <code>cost = (3 - 1) * 3 = 6</code></li>
	<li><code>nums[1..1]</code>: <code>cost = (3 - 3) * 1 = 0</code></li>
	<li><code>nums[1..2]</code>: <code>cost = (3 - 2) * 2 = 2</code></li>
	<li><code>nums[2..2]</code>: <code>cost = (2 - 2) * 1 = 0</code></li>
</ul>

<p>共有 5 个子数组的开销小于或等于 4。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,5,5,5], k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<p>对于 <code>nums</code> 的任何子数组，最大值和最小值都相同，因此开销始终为 0。</p>

<p>因此，<code>nums</code> 的每个子数组的开销都小于或等于 0。</p>

<p>对于长度为 4 的数组，子数组的总数为 <code>(4 * 5) / 2 = 10</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3], k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中开销为 0 的子数组仅包含单元素子数组，共有 3 个。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双端队列 + 枚举 + 双指针

> **思考**
>
> 子数组代价为 $(\max-\min)\times$ 长度，计数代价 $\le k$ 的个数。 $n \le 10^5$，枚举左右端点并维护最值过慢。
>
> 窗口变长时 $\max-\min$ 与长度均不减，代价单调。固定右端后，合法左端是一段前缀。
>
> 用两个单调队列维护窗口最大、最小，左指针右移直到代价合法，则该右端贡献 $r-l+1$ 个子数组。
>
> 每个下标进出队列一次，总线性。

我们注意到，如果一个子数组 $\textit{nums}[l..r]$ 的开销小于或等于 $k$，则对于任意 $l' \geq l$ 和 $r' \leq r$，子数组 $\textit{nums}[l'..r']$ 的开销也小于或等于 $k$。因此，我们可以枚举右端点 $r$，使用双指针维护满足条件的最小左端点 $l$，那么以 $r$ 结尾的满足条件的子数组数量为 $r - l + 1$，我们将其累加到答案中即可。

我们可以使用两个双端队列分别维护当前窗口内的最大值和最小值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Deque + Enumeration + Two Pointers

> **Thinking**
>
> A subarray costs $(\max-\min)$ times its length; we count those with cost $\le k$. $n \le 10^5$ forbids enumerating ends.
>
> Lengthening a window never decreases $\max-\min$ or the length, so cost is monotone. For a fixed right end the legal left ends form a prefix.
>
> Two deques hold the window max and min. Advance $l$ until the cost is legal; that right end contributes $r-l+1$ subarrays.
>
> Each index enters and leaves a deque once.

We notice that if a subarray $\textit{nums}[l..r]$ has a cost less than or equal to $k$, then for any $l' \geq l$ and $r' \leq r$, the subarray $\textit{nums}[l'..r']$ also has a cost less than or equal to $k$. Therefore, we can enumerate the right endpoint $r$, use two pointers to maintain the minimum left endpoint $l$ that satisfies the condition, then the number of subarrays ending at $r$ that satisfy the condition is $r - l + 1$, which we accumulate to the answer.

We can use two deques to maintain the maximum and minimum values in the current window respectively.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与上限 k"]) --> A["用单调递减队列 q1 维护最大值、递增队列 q2 维护最小值"]
    A --> B["右指针 r 推进，维护两队列并入队"]
    B --> C{"(窗口最大值 - 最小值) * (r - l + 1) 大于 k?"}
    C -->|"是"| D["左指针 l 右移并弹出过期队头"]
    D --> C
    C -->|"否"| E["累加合法左端数 r - l + 1 到答案"]
    E --> B
    B -->|"右端遍历完成"| Z(["返回合法子数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3835 Count Subarrays With Cost Less Than or Equal to K.js](./3835%20Count%20Subarrays%20With%20Cost%20Less%20Than%20or%20Equal%20to%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-cost-less-than-or-equal-to-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countSubarrays(nums, k) {
    let ans = 0;
    const q1 = [];
    const q2 = [];
    let h1 = 0, t1 = 0;
    let h2 = 0, t2 = 0;
    let l = 0;
    for(let r = 0; r < nums.length; r++){
        const x = nums[r];
        while(h1 < t1 && nums[q1[t1 - 1]] <= x){
            t1--;
        }
        while(h2 < t2 && nums[q2[t2 - 1]] >= x){
            t2--;
        }
        q1[t1++] = r;
        q2[t2++] = r;
        while(l < r && (nums[q1[h1]] - nums[q2[h2]]) * (r - l + 1) > k){
            l++;
            if (q1[h1] < l) {
                h1++;
            }
            if (q2[h2] < l) {
                h2++;
            }
        }
        ans += r - l + 1;
    }
    return ans;
}
```

### Go

> 源码：[3835 Count Subarrays With Cost Less Than or Equal to K.go](./3835%20Count%20Subarrays%20With%20Cost%20Less%20Than%20or%20Equal%20to%20K.go)

```go
// @desc see:https://leetcode.com/problems/count-subarrays-with-cost-less-than-or-equal-to-k/description/

func countSubarrays(nums []int, k int64) int64 {
	var ans int64 = 0
	q1 := make([]int, 0)
	q2 := make([]int, 0)
	l := 0

	for r, x := range nums {
		for len(q1) > 0 && nums[q1[len(q1)-1]] <= x {
			q1 = q1[:len(q1)-1]
		}
		for len(q2) > 0 && nums[q2[len(q2)-1]] >= x {
			q2 = q2[:len(q2)-1]
		}
		q1 = append(q1, r)
		q2 = append(q2, r)

		for l < r &&
			int64(nums[q1[0]]-nums[q2[0]])*int64(r-l+1) > k {
			l++
			if q1[0] < l {
				q1 = q1[1:]
			}
			if q2[0] < l {
				q2 = q2[1:]
			}
		}
		ans += int64(r - l + 1)
	}
	return ans
}
```

### Rust

> 源码：[3835 Count Subarrays With Cost Less Than or Equal to K.rs](./3835%20Count%20Subarrays%20With%20Cost%20Less%20Than%20or%20Equal%20to%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subarrays-with-cost-less-than-or-equal-to-k/description/

use std::collections::VecDeque;

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>, k: i64) -> i64 {
        let mut ans = 0i64;
        let mut q1: VecDeque<usize> = VecDeque::new();
        let mut q2: VecDeque<usize> = VecDeque::new();
        let mut l = 0usize;

        for (r, &x) in nums.iter().enumerate() {
            while let Some(&back) = q1.back() {
                if nums[back] <= x {
                    q1.pop_back();
                } else {
                    break;
                }
            }
            while let Some(&back) = q2.back() {
                if nums[back] >= x {
                    q2.pop_back();
                } else {
                    break;
                }
            }
            q1.push_back(r);
            q2.push_back(r);

            while l < r {
                let mx = nums[*q1.front().unwrap()] as i64;
                let mn = nums[*q2.front().unwrap()] as i64;
                if (mx - mn) * (r - l + 1) as i64 <= k {
                    break;
                }
                l += 1;
                if *q1.front().unwrap() < l {
                    q1.pop_front();
                }
                if *q2.front().unwrap() < l {
                    q2.pop_front();
                }
            }
            ans += (r - l + 1) as i64;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3835](https://leetcode.cn/problems/count-subarrays-with-cost-less-than-or-equal-to-k/description/) · [LeetCode #3835](https://leetcode.com/problems/count-subarrays-with-cost-less-than-or-equal-to-k/description/)。
