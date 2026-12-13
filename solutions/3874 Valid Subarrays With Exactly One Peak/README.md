# [3874. 具有恰好一个峰值的有效子数组 (Valid Subarrays With Exactly One Peak) 🔒](https://leetcode.cn/problems/valid-subarrays-with-exactly-one-peak/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-subarrays-with-exactly-one-peak/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-subarrays-with-exactly-one-peak/description/) | 源码：[JavaScript](./3874%20Valid%20Subarrays%20With%20Exactly%20One%20Peak.js) · [Go](./3874%20Valid%20Subarrays%20With%20Exactly%20One%20Peak.go) · [Rust](./3874%20Valid%20Subarrays%20With%20Exactly%20One%20Peak.rs)

## 题目描述

<p>给定一个长度为&nbsp;<code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>。</p>

<p>下标&nbsp;<code>i</code> 是 <strong>峰值</strong> 的条件为：</p>

<ul>
	<li><code>0 &lt; i &lt; n - 1</code></li>
	<li><code>nums[i] &gt; nums[i - 1]</code> 且&nbsp;<code>nums[i] &gt; nums[i + 1]</code></li>
</ul>

<p>一个子数组&nbsp;<code>[l, r]</code>&nbsp;是 <strong>有效 </strong>的条件是：</p>

<ul>
	<li>它 <strong>恰好有一个</strong>&nbsp;<code>nums</code>&nbsp;中下标&nbsp;<code>i</code> 处的峰值</li>
	<li><code>i - l &lt;= k</code> 且&nbsp;<code>r - i &lt;= k</code></li>
</ul>

<p>返回一个整数，表示 <code>nums</code> 中 <strong>有效子数组</strong> 的数量。</p>
<strong>子数组</strong> 是数组中的连续 <strong>非空</strong> 元素序列。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,3,2], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 <code>i = 1</code>&nbsp;是一个峰值，因为 <code>nums[1] = 3</code> 大于 <code>nums[0] = 1</code> 和 <code>nums[2] = 2</code>。</li>
	<li>任何有效的子数组必须包含下标&nbsp;1，且子数组两端到峰值的距离不得超过 <code>k = 1</code>。</li>
	<li>有效的子数组是&nbsp;<code>[3]</code>，<code>[1, 3]</code>，<code>[3, 2]</code>&nbsp;和&nbsp;<code>[1, 3, 2]</code>，所以答案是 4。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [7,8,9], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>没有下标&nbsp;<code>i</code> 使得&nbsp;<code>nums[i]</code>&nbsp;同时比&nbsp;<code>nums[i - 1]</code> 和&nbsp;<code>nums[i + 1]</code>&nbsp;更大。</li>
	<li>因此，该数组中没有峰值。所以，有效子数组的数量为 0。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,3,5,1], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 <code>i = 2</code>&nbsp;是一个峰值，因为 <code>nums[2] = 5</code> 大于 <code>nums[1] = 3</code>&nbsp;和 <code>nums[3] = 1</code>。</li>
	<li>任何有效的子数组都必须包含这个峰值，并且峰值到子数组两端的距离不得超过 <code>k = 2</code>。</li>
	<li>合法子数组是&nbsp;<code>[5]</code>，<code>[3, 5]</code>，<code>[5, 1]</code>，<code>[3, 5, 1]</code>，<code>[4, 3, 5]</code>&nbsp;和&nbsp;<code>[4, 3, 5, 1]</code>，所以答案是 6。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 有效子数组恰好含一个峰值，且峰值距两端不超过 $k$。 $n \le 10^5$，枚举区间不可行。
>
> 峰值位置彼此分隔，以峰值 $p$ 为唯一峰的子数组，左端不能碰到前一峰、右端不能碰到后一峰，且落在 $[p-k,p+k]$。
>
> 先收集全部峰值，再对每个峰取合法左右边界的笛卡尔积计数。
>
> 相邻峰约束保证「恰好一个峰」。

我们首先遍历数组，找到所有的峰值位置，并将它们存储在一个列表 $\textit{peaks}$ 中。

对于每个峰值位置，我们计算以该峰值为中心，距离不超过 $k$ 的左右边界。需要注意的是，如果存在多个峰值，我们需要确保计算的子数组不包含其他峰值。然后根据左右边界计算以该峰值为中心的有效子数组数量，并将其累加到答案中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A valid subarray contains exactly one peak, and that peak lies within $k$ of both ends. $n \le 10^5$ forbids enumerating intervals.
>
> Peaks separate one another. For a unique peak $p$, the left end cannot reach the previous peak, the right end cannot reach the next, and both stay inside $[p-k,p+k]$.
>
> Collect all peaks, then for each peak multiply the number of legal left ends by the number of legal right ends.
>
> Neighboring-peak clamps enforce uniqueness.

We first traverse the array to find all peak positions and store them in a list $\textit{peaks}$.

For each peak position, we calculate the left and right boundaries centered at the peak with a distance not exceeding $k$. Note that if there are multiple peaks, we need to ensure the calculated subarray does not contain other peaks. Then, based on the left and right boundaries, we calculate the number of valid subarrays centered at each peak and accumulate it into the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与距离限制 k"]) --> A["扫描找出全部峰值下标存入列表 peaks"]
    A --> B["枚举第 j 个峰值 p，受前后峰值与距离 k 限制"]
    B --> C["计算合法左边界 leftMin = max(0, p - k, prevP + 1)"]
    C --> D["计算合法右边界 rightMax = min(n - 1, p + k, nextP - 1)"]
    D --> E["累加左右选择乘积 (p - leftMin + 1) × (rightMax - p + 1)"]
    E --> B
    B -->|"枚举完所有峰值"| Z(["返回有效子数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3874 Valid Subarrays With Exactly One Peak.js](./3874%20Valid%20Subarrays%20With%20Exactly%20One%20Peak.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-subarrays-with-exactly-one-peak/description/
 */

function validSubarrays(nums, k) {
    const n = nums.length;
    const peaks = [];
    for(let i = 1; i < n - 1; i++){
        if (nums[i] > nums[i - 1] && nums[i] > nums[i + 1]) {
            peaks.push(i);
        }
    }
    let ans = 0;
    for(let j = 0; j < peaks.length; j++){
        const p = peaks[j];
        let leftMin = Math.max(p - k, 0);
        if (j > 0) {
            leftMin = Math.max(leftMin, peaks[j - 1] + 1);
        }
        let rightMax = Math.min(p + k, n - 1);
        if (j < peaks.length - 1) {
            rightMax = Math.min(rightMax, peaks[j + 1] - 1);
        }
        ans += (p - leftMin + 1) * (rightMax - p + 1);
    }
    return ans;
}
```

### Go

> 源码：[3874 Valid Subarrays With Exactly One Peak.go](./3874%20Valid%20Subarrays%20With%20Exactly%20One%20Peak.go)

```go
// @desc see:https://leetcode.com/problems/valid-subarrays-with-exactly-one-peak/description/

func validSubarrays(nums []int, k int) int64 {
	n := len(nums)
	peaks := []int{}

	for i := 1; i < n-1; i++ {
		if nums[i] > nums[i-1] && nums[i] > nums[i+1] {
			peaks = append(peaks, i)
		}
	}

	var ans int64
	for j, p := range peaks {
		leftMin := max(p-k, 0)
		if j > 0 {
			leftMin = max(leftMin, peaks[j-1]+1)
		}

		rightMax := min(p+k, n-1)
		if j < len(peaks)-1 {
			rightMax = min(rightMax, peaks[j+1]-1)
		}

		ans += int64(p-leftMin+1) * int64(rightMax-p+1)
	}

	return ans
}
```

### Rust

> 源码：[3874 Valid Subarrays With Exactly One Peak.rs](./3874%20Valid%20Subarrays%20With%20Exactly%20One%20Peak.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-subarrays-with-exactly-one-peak/description/

impl Solution {
    pub fn valid_subarrays(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        if n < 3 {
            return 0;
        }
        let k = k as usize;
        let mut peaks = Vec::new();
        for i in 1..n - 1 {
            if nums[i] > nums[i - 1] && nums[i] > nums[i + 1] {
                peaks.push(i);
            }
        }

        let mut ans = 0i64;
        for (j, &p) in peaks.iter().enumerate() {
            let mut left_min = p.saturating_sub(k);
            if j > 0 {
                left_min = left_min.max(peaks[j - 1] + 1);
            }
            let mut right_max = (p + k).min(n - 1);
            if j + 1 < peaks.len() {
                right_max = right_max.min(peaks[j + 1] - 1);
            }
            ans += (p - left_min + 1) as i64 * (right_max - p + 1) as i64;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3874](https://leetcode.cn/problems/valid-subarrays-with-exactly-one-peak/description/) · [LeetCode #3874](https://leetcode.com/problems/valid-subarrays-with-exactly-one-peak/description/)。
