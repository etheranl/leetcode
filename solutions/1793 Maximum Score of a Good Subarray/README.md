# [1793. 好子数组的最大分数 (Maximum Score of a Good Subarray)](https://leetcode.cn/problems/maximum-score-of-a-good-subarray/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`双指针`、`二分查找`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-of-a-good-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-of-a-good-subarray/description/) | 源码：[JavaScript](./1793%20Maximum%20Score%20of%20a%20Good%20Subarray.js) · [Go](./1793%20Maximum%20Score%20of%20a%20Good%20Subarray.go) · [Rust](./1793%20Maximum%20Score%20of%20a%20Good%20Subarray.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> <strong>（下标从 0 开始）</strong>和一个整数 <code>k</code> 。</p>

<p>一个子数组 <code>(i, j)</code> 的 <strong>分数</strong> 定义为 <code>min(nums[i], nums[i+1], ..., nums[j]) * (j - i + 1)</code> 。一个 <strong>好</strong> 子数组的两个端点下标需要满足 <code>i &lt;= k &lt;= j</code> 。</p>

<p>请你返回 <strong>好</strong> 子数组的最大可能 <strong>分数</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,4,3,7,4,5], k = 3
<b>输出：</b>15
<b>解释：</b>最优子数组的左右端点下标是 (1, 5) ，分数为 min(4,3,7,4,5) * (5-1+1) = 3 * 5 = 15 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [5,5,4,5,4,1,1,1], k = 0
<b>输出：</b>20
<b>解释：</b>最优子数组的左右端点下标是 (0, 4) ，分数为 min(5,5,4,5,4) * (4-0+1) = 4 * 5 = 20 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= k &lt; nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 好子数组必须覆盖下标 $k$，分数为长度乘区间最小值。 $n\le 10^5$，不能枚举所有覆盖 $k$ 的区间。
>
> 改以每个位置作为最小值：单调栈求出左右第一个更小元，得到它能控制的最大区间；若该区间仍覆盖 $k$，则用 $v\times\textit{width}$ 更新答案。

我们可以枚举 $\textit{nums}$ 中的每个元素 $\textit{nums}[i]$ 作为子数组的最小值，利用单调栈找出其左边第一个小于 $\textit{nums}[i]$ 的位置 $\textit{left}[i]$ 和右边第一个小于等于 $\textit{nums}[i]$ 的位置 $\textit{right}[i]$，则以 $\textit{nums}[i]$ 为最小值的子数组的分数为 $\textit{nums}[i] \times (\textit{right}[i] - \textit{left}[i] - 1)$。

需要注意的是，只有当左右边界 $\textit{left}[i]$ 和 $\textit{right}[i]$ 满足 $\textit{left}[i]+1 \leq k \leq \textit{right}[i]-1$ 时，答案才有可能更新。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> A good subarray must cover index $k$; its score is length times the minimum. $n\le 10^5$ forbids trying every window that covers $k$.
>
> Treat each index as the minimum: a monotonic stack finds the first strictly smaller values on both sides. If that span still covers $k$, update with $v\times\textit{width}$.

We can enumerate each element $\textit{nums}[i]$ in $\textit{nums}$ as the minimum value of the subarray, and use a monotonic stack to find the first position $\textit{left}[i]$ on the left that is less than $\textit{nums}[i]$ and the first position $\textit{right}[i]$ on the right that is less than or equal to $\textit{nums}[i]$. Then, the score of the subarray with $\textit{nums}[i]$ as the minimum value is $\textit{nums}[i] \times (\textit{right}[i] - \textit{left}[i] - 1)$.

It should be noted that the answer can only be updated when the left and right boundaries $\textit{left}[i]$ and $\textit{right}[i]$ satisfy $\textit{left}[i]+1 \leq k \leq \textit{right}[i]-1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与下标 k"]) --> A["单调递增栈求每个位置左右首个更小元 left, right"]
    A --> B["枚举下标 i，以 nums[i] 作为子数组最小值"]
    B --> C["确定极长区间 (left[i], right[i])"]
    C --> D{"left[i] 小于 k 且 k 小于 right[i]?"}
    D -->|"是"| E["用 nums[i] * (right[i] - left[i] - 1) 更新最大值"]
    D -->|"否"| F["未覆盖 k，跳过当前元素"]
    E --> Z(["遍历结束返回最大分数"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1793 Maximum Score of a Good Subarray.js](./1793%20Maximum%20Score%20of%20a%20Good%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-of-a-good-subarray/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximumScore(nums, k) {
    const n = nums.length;
    const left = Array(n).fill(-1);
    const right = Array(n).fill(n);
    const stk = [];
    for(let i = 0; i < n; ++i){
        while(stk.length && nums[stk.at(-1)] >= nums[i]){
            stk.pop();
        }
        if (stk.length) {
            left[i] = stk.at(-1);
        }
        stk.push(i);
    }
    stk.length = 0;
    for(let i = n - 1; ~i; --i){
        while(stk.length && nums[stk.at(-1)] > nums[i]){
            stk.pop();
        }
        if (stk.length) {
            right[i] = stk.at(-1);
        }
        stk.push(i);
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        if (left[i] + 1 <= k && k <= right[i] - 1) {
            ans = Math.max(ans, nums[i] * (right[i] - left[i] - 1));
        }
    }
    return ans;
}
```

### Go

> 源码：[1793 Maximum Score of a Good Subarray.go](./1793%20Maximum%20Score%20of%20a%20Good%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-of-a-good-subarray/description/

func maximumScore(nums []int, k int) (ans int) {
	n := len(nums)
	left := make([]int, n)
	right := make([]int, n)
	for i := range left {
		left[i] = -1
		right[i] = n
	}
	stk := []int{}
	for i, v := range nums {
		for len(stk) > 0 && nums[stk[len(stk)-1]] >= v {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			left[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	stk = []int{}
	for i := n - 1; i >= 0; i-- {
		v := nums[i]
		for len(stk) > 0 && nums[stk[len(stk)-1]] > v {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			right[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	for i, v := range nums {
		if left[i]+1 <= k && k <= right[i]-1 {
			ans = max(ans, v*(right[i]-left[i]-1))
		}
	}
	return
}
```

### Rust

> 源码：[1793 Maximum Score of a Good Subarray.rs](./1793%20Maximum%20Score%20of%20a%20Good%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-of-a-good-subarray/description/

impl Solution {
    pub fn maximum_score(nums: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;
        let mut result = nums[k].cast_unsigned();
        let mut left = k;
        let mut left_height = result;
        let mut right = k;
        let mut right_height = result;

        loop {
            let width = (right - left) as u32;

            if left_height < right_height {
                result = result.max(right_height * width);
                right += 1;

                if let Some(&next_right_height) = nums.get(right) {
                    let next_right_height = next_right_height.cast_unsigned();

                    right_height = right_height.min(next_right_height);
                } else {
                    loop {
                        result = result.max(left_height * (right as u32 - left as u32));
                        left = left.wrapping_sub(1);

                        if let Some(&next_left_height) = nums.get(left) {
                            left_height = left_height.min(next_left_height.cast_unsigned());
                        } else {
                            break;
                        }
                    }

                    break;
                }
            } else {
                result = result.max(left_height * width);
                left = left.wrapping_sub(1);

                if let Some(&next_left_height) = nums.get(left) {
                    let next_left_height = next_left_height.cast_unsigned();

                    left_height = left_height.min(next_left_height);
                } else {
                    loop {
                        result = result.max(right_height * (right as u32).wrapping_sub(left as _));
                        right += 1;

                        if let Some(&next_right_height) = nums.get(right) {
                            right_height = right_height.min(next_right_height.cast_unsigned());
                        } else {
                            break;
                        }
                    }

                    break;
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1793](https://leetcode.cn/problems/maximum-score-of-a-good-subarray/description/) · [LeetCode #1793](https://leetcode.com/problems/maximum-score-of-a-good-subarray/description/)。
