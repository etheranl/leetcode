# [689. 三个无重叠子数组的最大和 (Maximum Sum of 3 Non-Overlapping Subarrays)](https://leetcode.cn/problems/maximum-sum-of-3-non-overlapping-subarrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-of-3-non-overlapping-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/description/) | 源码：[JavaScript](./689%20Maximum%20Sum%20of%203%20Non-Overlapping%20Subarrays.js) · [Go](./689%20Maximum%20Sum%20of%203%20Non-Overlapping%20Subarrays.go) · [Rust](./689%20Maximum%20Sum%20of%203%20Non-Overlapping%20Subarrays.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> ，找出三个长度为 <code>k</code> 、互不重叠、且全部数字和最大的子数组，并返回这三个子数组。</p>

<p>以下标的数组形式返回结果，数组中的每一项分别指示每个子数组的起始位置（下标从 <strong>0</strong> 开始）。如果有多个结果，返回字典序最小的一个。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1,2,6,7,5,1], k = 2
<strong>输出：</strong>[0,3,5]
<strong>解释：</strong>子数组 [1, 2], [2, 6], [7, 5] 对应的起始下标为 [0, 3, 5]。
也可以取 [2, 1], 但是结果 [1, 3, 5] 在字典序上更大。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1,2,1,2,1,2,1], k = 2
<strong>输出：</strong>[0,2,4]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;&nbsp;2<sup>16</sup></code></li>
	<li><code>1 &lt;= k &lt;= floor(nums.length / 3)</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 三个长度为 $k$、互不重叠的子数组要总和最大，并返回字典序最小的起点。枚举三个起点是立方级。
>
> 三个定长窗口同步右移：维护「目前最好的第一段」以及「最好的前两段」，再与当前第三段相加。窗口顺序保证不重叠且起点偏左。

滑动窗口，枚举第三个子数组的位置，同时维护前两个无重叠子数组的最大和及其位置。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Three non-overlapping length-$k$ subarrays must maximize the sum and then the lexicographic starts. Triple enumeration is cubic.
>
> Slide three windows together: keep the best first segment and the best pair, then add the current third. The left-to-right order yields the lexicographically smallest starts.

We use a sliding window to enumerate the position of the third subarray, while maintaining the maximum sum and its position of the first two non-overlapping subarrays.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与子数组长度 k"]) --> A["初始化三个长度为 k 的相邻滑动窗口 w1, w2, w3"]
    A --> B["同步向右滑动三段窗口并实时维护各自窗口和"]
    B --> C["更新至今最优单段最大和 max1 及其起点 idx1"]
    C --> D["结合 w2 更新最优两段和 max12 及起点对 idx12"]
    D --> E["结合 w3 更新最优三段和 max123 及三元组下标"]
    E --> F{"窗口滑动至末尾?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回字典序最小的最大和三元组下标"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[689 Maximum Sum of 3 Non-Overlapping Subarrays.js](./689%20Maximum%20Sum%20of%203%20Non-Overlapping%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function maxSumOfThreeSubarrays(nums, k) {
    const n = nums.length;
    const s = Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + nums[i];
    }
    const pre = Array(n).fill([]).map(()=>new Array(2).fill(0));
    const suf = Array(n).fill([]).map(()=>new Array(2).fill(0));
    for(let i = 0, t = 0, idx = 0; i < n - k + 1; ++i){
        const cur = s[i + k] - s[i];
        if (cur > t) {
            pre[i + k - 1] = [
                cur,
                i
            ];
            t = cur;
            idx = i;
        } else {
            pre[i + k - 1] = [
                t,
                idx
            ];
        }
    }
    for(let i = n - k, t = 0, idx = 0; i >= 0; --i){
        const cur = s[i + k] - s[i];
        if (cur >= t) {
            suf[i] = [
                cur,
                i
            ];
            t = cur;
            idx = i;
        } else {
            suf[i] = [
                t,
                idx
            ];
        }
    }
    let ans = [];
    for(let i = k, t = 0; i < n - 2 * k + 1; ++i){
        const cur = s[i + k] - s[i] + pre[i - 1][0] + suf[i + k][0];
        if (cur > t) {
            ans = [
                pre[i - 1][1],
                i,
                suf[i + k][1]
            ];
            t = cur;
        }
    }
    return ans;
}
```

### Go

> 源码：[689 Maximum Sum of 3 Non-Overlapping Subarrays.go](./689%20Maximum%20Sum%20of%203%20Non-Overlapping%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/description/

func maxSumOfThreeSubarrays(nums []int, k int) []int {
	ans := make([]int, 3)
	s, s1, s2, s3 := 0, 0, 0, 0
	mx1, mx12 := 0, 0
	idx1, idx121, idx122 := 0, 0, 0
	for i := k * 2; i < len(nums); i++ {
		s1 += nums[i-k*2]
		s2 += nums[i-k]
		s3 += nums[i]
		if i >= k*3-1 {
			if s1 > mx1 {
				mx1 = s1
				idx1 = i - k*3 + 1
			}
			if mx1+s2 > mx12 {
				mx12 = mx1 + s2
				idx121 = idx1
				idx122 = i - k*2 + 1
			}
			if mx12+s3 > s {
				s = mx12 + s3
				ans = []int{idx121, idx122, i - k + 1}
			}
			s1 -= nums[i-k*3+1]
			s2 -= nums[i-k*2+1]
			s3 -= nums[i-k+1]
		}
	}
	return ans
}
```

### Rust

> 源码：[689 Maximum Sum of 3 Non-Overlapping Subarrays.rs](./689%20Maximum%20Sum%20of%203%20Non-Overlapping%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/description/

impl Solution {
    pub fn max_sum_of_three_subarrays(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let n = k as usize;
        let mut sum_1 = nums[..n].iter().sum::<i32>();
        let mut sum_2 = nums[n..n * 2].iter().sum::<i32>();
        let mut sum_3 = nums[n * 2..n * 3].iter().sum::<i32>();
        let mut max_sum_1 = sum_1;
        let mut max_sum_1_start = 0;
        let mut max_sum_2 = max_sum_1 + sum_2;
        let mut max_sum_2_start = (0, 0);
        let mut max_sum_3 = max_sum_2 + sum_3;
        let mut max_sum_3_start = (0, 0, 0);

        for (i, (((a, b), c), d)) in (1..).zip(nums.iter().zip(&nums[n..]).zip(&nums[n * 2..]).zip(&nums[n * 3..])) {
            sum_1 += b - a;

            let new_max_sum_1 = sum_1;

            if new_max_sum_1 > max_sum_1 {
                max_sum_1 = new_max_sum_1;
                max_sum_1_start = i;
            }

            sum_2 += c - b;

            let new_max_sum_2 = max_sum_1 + sum_2;

            if new_max_sum_2 > max_sum_2 {
                max_sum_2 = new_max_sum_2;
                max_sum_2_start = (max_sum_1_start, i);
            }

            sum_3 += d - c;

            let new_max_sum_3 = max_sum_2 + sum_3;

            if new_max_sum_3 > max_sum_3 {
                max_sum_3 = new_max_sum_3;
                max_sum_3_start = (max_sum_2_start.0, max_sum_2_start.1, i);
            }
        }

        vec![max_sum_3_start.0, k + max_sum_3_start.1, k * 2 + max_sum_3_start.2]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #689](https://leetcode.cn/problems/maximum-sum-of-3-non-overlapping-subarrays/description/) · [LeetCode #689](https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/description/)。
