# [2760. 最长奇偶子数组 (Longest Even Odd Subarray With Threshold)](https://leetcode.cn/problems/longest-even-odd-subarray-with-threshold/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-even-odd-subarray-with-threshold/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-even-odd-subarray-with-threshold/description/) | 源码：[JavaScript](./2760%20Longest%20Even%20Odd%20Subarray%20With%20Threshold.js) · [Go](./2760%20Longest%20Even%20Odd%20Subarray%20With%20Threshold.go) · [Rust](./2760%20Longest%20Even%20Odd%20Subarray%20With%20Threshold.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 和一个整数 <code>threshold</code> 。</p>

<p>请你从 <code>nums</code> 的子数组中找出以下标 <code>l</code> 开头、下标 <code>r</code> 结尾 <code>(0 &lt;= l &lt;= r &lt; nums.length)</code> 且满足以下条件的 <strong>最长子数组</strong> ：</p>

<ul>
	<li><code>nums[l] % 2 == 0</code></li>
	<li>对于范围&nbsp;<code>[l, r - 1]</code> 内的所有下标 <code>i</code> ，<code>nums[i] % 2 != nums[i + 1] % 2</code></li>
	<li>对于范围&nbsp;<code>[l, r]</code> 内的所有下标 <code>i</code> ，<code>nums[i] &lt;= threshold</code></li>
</ul>

<p>以整数形式返回满足题目要求的最长子数组的长度。</p>

<p><strong>注意：子数组</strong> 是数组中的一个连续非空元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [3,2,5,4], threshold = 5
<strong>输出：</strong>3
<strong>解释：</strong>在这个示例中，我们选择从 l = 1 开始、到 r = 3 结束的子数组 =&gt; [2,5,4] ，满足上述条件。
因此，答案就是这个子数组的长度 3 。可以证明 3 是满足题目要求的最大长度。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,2], threshold = 2
<strong>输出：</strong>1
<strong>解释：</strong>
在这个示例中，我们选择从 l = 1 开始、到 r = 1 结束的子数组 =&gt; [2] 。
该子数组满足上述全部条件。可以证明 1 是满足题目要求的最大长度。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [2,3,4,5], threshold = 4
<strong>输出：</strong>3
<strong>解释：</strong>
在这个示例中，我们选择从 l = 0 开始、到 r = 2 结束的子数组 =&gt; [2,3,4] 。 
该子数组满足上述全部条件。
因此，答案就是这个子数组的长度 3 。可以证明 3 是满足题目要求的最大长度。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100 </code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100 </code></li>
	<li><code>1 &lt;= threshold &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 最长子数组须从偶数起手、相邻奇偶交替，且每个元素不超过 $\textit{threshold}$。枚举左端再向右延伸，在 $n\le 100$ 下可以接受。
>
> 对每个满足条件的左端 $l$，向右走到第一处奇偶相同或越阈值的位置，用 $r-l$ 更新答案。

我们在 $[0,..n-1]$ 范围内枚举所有 $l$，如果 $\textit{nums}[l]$ 满足 $\textit{nums}[l] \bmod 2 = 0$ 并且 $\textit{nums}[l] \leq \textit{threshold}$，那么我们就从 $l+1$ 开始，查找第一个不满足条件的 $r$，那么此时以 $\textit{nums}[l]$ 作为左端点的最长奇偶子数组的长度为 $r - l$，取所有 $r - l$ 的最大值作为答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> The longest subarray must start on an even value, alternate parity, and stay at most $\textit{threshold}$. Extending from every left end is acceptable for $n\le 100$.
>
> For each valid left index $l$, walk right until parity repeats or a value exceeds the threshold, and update the answer with $r-l$.

We enumerate all $l$ in the range $[0,..n-1]$. If $\textit{nums}[l]$ satisfies $\textit{nums}[l] \bmod 2 = 0$ and $\textit{nums}[l] \leq \textit{threshold}$, then we start from $l+1$ to find the largest $r$ that meets the condition. At this time, the length of the longest odd-even subarray with $\textit{nums}[l]$ as the left endpoint is $r - l$. We take the maximum of all $r - l$ as the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与阈值 threshold"]) --> A["外层枚举左端点 l = 0..n-1"]
    A --> B{"nums[l] 为偶数且 ≤ threshold?"}
    B -->|"否"| E{"l 是否枚举完?"}
    B -->|"是"| C["右指针 r = l + 1 尽量延伸：奇偶交替且 ≤ threshold"]
    C --> D["用窗口长度 r - l 更新最大值 ans"]
    D --> E
    E -->|"否"| A
    E -->|"是"| Z(["返回最长奇偶子数组长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2760 Longest Even Odd Subarray With Threshold.js](./2760%20Longest%20Even%20Odd%20Subarray%20With%20Threshold.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-even-odd-subarray-with-threshold/description/
 */

/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
function longestAlternatingSubarray(nums, threshold) {
    const n = nums.length;
    let ans = 0;
    for(let l = 0; l < n; ++l){
        if (nums[l] % 2 === 0 && nums[l] <= threshold) {
            let r = l + 1;
            while(r < n && nums[r] % 2 !== nums[r - 1] % 2 && nums[r] <= threshold){
                ++r;
            }
            ans = Math.max(ans, r - l);
        }
    }
    return ans;
}
```

### Go

> 源码：[2760 Longest Even Odd Subarray With Threshold.go](./2760%20Longest%20Even%20Odd%20Subarray%20With%20Threshold.go)

```go
// @desc see:https://leetcode.com/problems/longest-even-odd-subarray-with-threshold/description/

func longestAlternatingSubarray(nums []int, threshold int) (ans int) {
	n := len(nums)
	for l := range nums {
		if nums[l]%2 == 0 && nums[l] <= threshold {
			r := l + 1
			for r < n && nums[r]%2 != nums[r-1]%2 && nums[r] <= threshold {
				r++
			}
			ans = max(ans, r-l)
		}
	}
	return
}
```

### Rust

> 源码：[2760 Longest Even Odd Subarray With Threshold.rs](./2760%20Longest%20Even%20Odd%20Subarray%20With%20Threshold.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-even-odd-subarray-with-threshold/description/

impl Solution {
    pub fn longest_alternating_subarray(nums: Vec<i32>, threshold: i32) -> i32 {
        let mut result = 0;
        let mut length = 0;
        let mut prev_is_even = false;

        for num in nums {
            if num <= threshold {
                let is_even = num % 2 == 0;

                if is_even == prev_is_even {
                    result = result.max(length);
                    length = i32::from(is_even);
                } else {
                    length += 1;
                }

                prev_is_even = is_even;
            } else {
                result = result.max(length);
                length = 0;
                prev_is_even = false;
            }
        }

        result.max(length)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2760](https://leetcode.cn/problems/longest-even-odd-subarray-with-threshold/description/) · [LeetCode #2760](https://leetcode.com/problems/longest-even-odd-subarray-with-threshold/description/)。
