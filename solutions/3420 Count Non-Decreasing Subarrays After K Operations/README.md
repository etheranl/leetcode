# [3420. 统计 K 次操作以内得到非递减子数组的数目 (Count Non-Decreasing Subarrays After K Operations)](https://leetcode.cn/problems/count-non-decreasing-subarrays-after-k-operations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`线段树`、`队列`、`数组`、`滑动窗口`、`单调队列`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/count-non-decreasing-subarrays-after-k-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-non-decreasing-subarrays-after-k-operations/description/) | 源码：[JavaScript](./3420%20Count%20Non-Decreasing%20Subarrays%20After%20K%20Operations.js) · [Go](./3420%20Count%20Non-Decreasing%20Subarrays%20After%20K%20Operations.go) · [Rust](./3420%20Count%20Non-Decreasing%20Subarrays%20After%20K%20Operations.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>对于&nbsp;<code>nums</code>&nbsp;中的每一个子数组，你可以对它进行 <strong>至多</strong>&nbsp;<code>k</code>&nbsp;次操作。每次操作中，你可以将子数组中的任意一个元素增加 1 。</p>

<p><b>注意</b>&nbsp;，每个子数组都是独立的，也就是说你对一个子数组的修改不会保留到另一个子数组中。</p>

<p>请你返回最多 <code>k</code>&nbsp;次操作以内，有多少个子数组可以变成 <strong>非递减</strong>&nbsp;的。</p>

<p>如果一个数组中的每一个元素都大于等于前一个元素（如果前一个元素存在），那么我们称这个数组是 <strong>非递减</strong>&nbsp;的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [6,3,1,2,4,4], k = 7</span></p>

<p><span class="example-io"><b>输出：</b>17</span></p>

<p><b>解释：</b></p>

<p><code>nums</code>&nbsp;的所有&nbsp;21 个子数组中，只有子数组&nbsp;<code>[6, 3, 1]</code>&nbsp;，<code>[6, 3, 1, 2]</code>&nbsp;，<code>[6, 3, 1, 2, 4]</code>&nbsp;和&nbsp;<code>[6, 3, 1, 2, 4, 4]</code>&nbsp;无法在 k = 7 次操作以内变为非递减的。所以非递减子数组的数目为&nbsp;<code>21 - 4 = 17</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [6,3,1,3,6], k = 4</span></p>

<p><strong>输出：</strong><span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<p>子数组&nbsp;<code>[3, 1, 3, 6]</code>&nbsp;和&nbsp;<code>nums</code>&nbsp;中所有小于等于三个元素的子数组中，除了&nbsp;<code>[6, 3, 1]</code>&nbsp;以外，都可以在&nbsp;<code>k</code>&nbsp;次操作以内变为非递减子数组。总共有 5 个包含单个元素的子数组，4 个包含两个元素的子数组，除 <code>[6, 3, 1]</code>&nbsp;以外有 2 个包含三个元素的子数组，所以总共有&nbsp;<code>1 + 5 + 4 + 2 = 12</code>&nbsp;个子数组可以变为非递减的。</p>

<p>&nbsp;</p>
</div>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 一次操作把某个元素加一。要把子数组变成非递减，等价于把每个位置抬到它左侧的前缀最大值，代价为各处抬升量之和。 $n\le 10^5$，不能对每个子数组重算。
>
> 子数组越长，所需代价单调不减。因此对每个右端，存在最远的左端使得代价 $\le k$。
>
> 用单调栈维护「作为前缀最大」的一段段贡献，滑动左端弹出过期段并退回代价。对每个右端累加合法左端个数，即答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An operation increments one element. Making a subarray non-decreasing means raising every position to the prefix maximum on its left; the cost is the total raise. $n\le 10^5$ forbids recomputing every subarray.
>
> Longer subarrays never cost less, so each right end has a farthest left end whose cost is still $\le k$.
>
> A monotonic stack stores segments that act as prefix maxima. The left pointer evicts expired segments and refunds their cost. Summing the number of valid left ends for every right end is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与操作上限 k"]) --> A["从右向左移动左指针 l，维护单调队列与代价 cost"]
    A --> B["压入 nums[l] 时合并覆盖队尾较小块并累加差价"]
    B --> C{"累计抬升代价 cost 大于 k?"}
    C -->|"是"| D["左移右指针 r 并扣减队头元素对应的代价贡献"]
    D --> C
    C -->|"否"| E["将当前合法窗口长度 r - l + 1 计入答案"]
    E --> Z(["返回非递减子数组总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3420 Count Non-Decreasing Subarrays After K Operations.js](./3420%20Count%20Non-Decreasing%20Subarrays%20After%20K%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-non-decreasing-subarrays-after-k-operations/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countNonDecreasingSubarrays(nums, k) {
    const n = nums.length;
    const q = [];
    let head = 0;
    let ans = 0;
    let cost = 0;
    let r = n - 1;
    for(let l = n - 1; l >= 0; l--){
        const x = nums[l];
        while(head < q.length && nums[q[q.length - 1]] <= x){
            const s = q.pop();
            const end = head < q.length ? q[q.length - 1] : r + 1;
            cost += (x - nums[s]) * (end - s);
        }
        q.push(l);
        while(cost > k){
            cost -= nums[q[head]] - nums[r];
            if (q[head] === r) {
                head++;
            }
            r--;
        }
        ans += r - l + 1;
    }
    return ans;
}
```

### Go

> 源码：[3420 Count Non-Decreasing Subarrays After K Operations.go](./3420%20Count%20Non-Decreasing%20Subarrays%20After%20K%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/count-non-decreasing-subarrays-after-k-operations/description/

func countNonDecreasingSubarrays(nums []int, k int) int64 {
	n := len(nums)
	q := []int{}
	var ans, cost int64
	r := n - 1
	for l := n - 1; l >= 0; l-- {
		x := nums[l]
		for len(q) > 0 && nums[q[len(q)-1]] <= x {
			s := q[len(q)-1]
			q = q[:len(q)-1]
			end := r + 1
			if len(q) > 0 {
				end = q[len(q)-1]
			}
			cost += int64(end-s) * int64(x-nums[s])
		}
		q = append(q, l)
		for cost > int64(k) {
			cost -= int64(nums[q[0]] - nums[r])
			if q[0] == r {
				q = q[1:]
			}
			r--
		}
		ans += int64(r - l + 1)
	}
	return ans
}
```

### Rust

> 源码：[3420 Count Non-Decreasing Subarrays After K Operations.rs](./3420%20Count%20Non-Decreasing%20Subarrays%20After%20K%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/count-non-decreasing-subarrays-after-k-operations/description/

use std::collections::VecDeque;

impl Solution {
    pub fn count_non_decreasing_subarrays(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let mut q: VecDeque<usize> = VecDeque::new();
        let mut ans: i64 = 0;
        let mut cost: i64 = 0;
        let mut r = n as i64 - 1;
        let k = k as i64;
        for l in (0..n).rev() {
            let x = nums[l] as i64;
            while let Some(&s) = q.back() {
                if nums[s] as i64 > x {
                    break;
                }
                q.pop_back();
                let end = q.back().copied().map(|idx| idx as i64).unwrap_or(r + 1);
                cost += (x - nums[s] as i64) * (end - s as i64);
            }
            q.push_back(l);
            while cost > k {
                let s = *q.front().unwrap();
                cost -= nums[s] as i64 - nums[r as usize] as i64;
                if s as i64 == r {
                    q.pop_front();
                }
                r -= 1;
            }
            ans += r - l as i64 + 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3420](https://leetcode.cn/problems/count-non-decreasing-subarrays-after-k-operations/description/) · [LeetCode #3420](https://leetcode.com/problems/count-non-decreasing-subarrays-after-k-operations/description/)。
