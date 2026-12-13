# [4088. 峰值与谷值的差 (Difference Between Peaks and Valleys)](https://leetcode.cn/problems/difference-between-peaks-and-valleys/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/difference-between-peaks-and-valleys/description/) · [LeetCode 英文题面](https://leetcode.com/problems/difference-between-peaks-and-valleys/description/) | 源码：[JavaScript](./4088%20Difference%20Between%20Peaks%20and%20Valleys.js) · [Go](./4088%20Difference%20Between%20Peaks%20and%20Valleys.go) · [Rust](./4088%20Difference%20Between%20Peaks%20and%20Valleys.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>如果满足以下&nbsp;<strong>所有&nbsp;</strong>条件，则下标&nbsp;<code>i</code> 被称为&nbsp;<strong>峰值&nbsp;</strong>：</p>

<ul>
	<li><code>0 &lt; i &lt; n - 1</code></li>
	<li><code>nums[i] &gt; nums[i - 1]</code></li>
	<li><code>nums[i] &gt; nums[i + 1]</code></li>
</ul>

<p>如果满足以下&nbsp;<strong>所有&nbsp;</strong>条件，则下标&nbsp;<code>i</code> 被称为&nbsp;<strong>谷值&nbsp;</strong>：</p>

<ul>
	<li><code>0 &lt; i &lt; n - 1</code></li>
	<li><code>nums[i] &lt; nums[i - 1]</code></li>
	<li><code>nums[i] &lt; nums[i + 1]</code></li>
</ul>

<p>返回一个整数，表示所有峰值之和与所有谷值之和的&nbsp;<strong>差值&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,5,2,4,1,3,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>峰值分别是 <code>nums[1] = 5</code>、<code>nums[3] = 4</code> 和 <code>nums[5] = 3</code>。</li>
	<li>谷值分别是 <code>nums[2] = 2</code> 和 <code>nums[4] = 1</code>。</li>
	<li>峰值之和与谷值之和的差值为 <code>(5 + 4 + 3) - (2 + 1) = 9</code>。因此，答案是 9。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-5,-6,-1,-2,5,3,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>峰值分别是 <code>nums[2] = -1</code> 和 <code>nums[4] = 5</code>。</li>
	<li>谷值分别是 <code>nums[1] = -6</code> 和 <code>nums[3] = -2</code>。</li>
	<li>峰值之和与谷值之和的差值为 <code>(-1 + 5) - (-6 + (-2)) = 12</code>。因此，答案是 12。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,5,2,5,5,3,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">-5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数组中没有峰值。</li>
	<li>谷值分别是 <code>nums[2] = 2</code> 和 <code>nums[5] = 3</code>。</li>
	<li>峰值之和与谷值之和的差值为 <code>(0) - (2 + 3) = -5</code>。因此，答案是 -5。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> $n$ 不超过 $100$，把每个内部下标和左右邻居比一次就够了。峰值和谷值都只由相邻三个位置决定，扫描时就可以把差值累加出来。
>
> 相邻元素相等时，两种定义都不成立。只有严格大于两侧的位置贡献正值，严格小于两侧的位置贡献负值。
>
> 所求差值就是这些贡献之和。从左到右扫一遍，峰值加上 $\textit{nums}[i]$，谷值减去 $\textit{nums}[i]$。

下标 $i$ 是峰值，当且仅当 $0<i<n-1$ 且 $\textit{nums}[i]$ 严格大于 $\textit{nums}[i-1]$ 与 $\textit{nums}[i+1]$。谷值把这两个不等号同时换成小于。端点不参与判断。

从 $i=1$ 扫到 $i=n-2$。当前元素同时大于左右邻居时，把它加进答案；同时小于左右邻居时，从答案里减去它。其余位置答案不变。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> $n$ is at most $100$, so comparing each interior index with its two neighbors is enough. A peak or a valley depends only on three adjacent positions, so the difference can be accumulated during the scan.
>
> Equal neighbors satisfy neither definition. A position contributes a positive value only when it is strictly greater than both sides, and a negative value only when it is strictly smaller than both sides.
>
> The required difference is the sum of these contributions. One left-to-right scan adds $\textit{nums}[i]$ at a peak and subtracts $\textit{nums}[i]$ at a valley.

Index $i$ is a peak exactly when $0<i<n-1$ and $\textit{nums}[i]$ is strictly greater than both $\textit{nums}[i-1]$ and $\textit{nums}[i+1]$. A valley uses the same bounds with both comparisons reversed. Endpoints are never included.

Scan $i$ from $1$ to $n-2$. Add the current value when it is greater than both neighbors, and subtract it when it is smaller than both neighbors. Every other position leaves the answer unchanged.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化差值累加器 ans = 0"]
    A --> B["遍历内部下标 i 从 1 到 n - 2"]
    B --> C{"严格大于两侧或严格小于两侧?"}
    C -->|"峰值"| D["ans += nums[i]"]
    C -->|"谷值"| E["ans -= nums[i]"]
    C -->|"平缓"| B
    D --> B
    E --> B
    B -->|"扫描完毕"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4088 Difference Between Peaks and Valleys.js](./4088%20Difference%20Between%20Peaks%20and%20Valleys.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/difference-between-peaks-and-valleys/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function peakValleyDifference(nums) {
    let ans = 0;
    for(let i = 1; i < nums.length - 1; i++){
        if (nums[i - 1] < nums[i] && nums[i] > nums[i + 1]) {
            ans += nums[i];
        } else if (nums[i - 1] > nums[i] && nums[i] < nums[i + 1]) {
            ans -= nums[i];
        }
    }
    return ans;
}
```

### Go

> 源码：[4088 Difference Between Peaks and Valleys.go](./4088%20Difference%20Between%20Peaks%20and%20Valleys.go)

```go
// @desc see:https://leetcode.com/problems/difference-between-peaks-and-valleys/description/

func peakValleyDifference(nums []int) int {
	ans := 0
	for i := 1; i < len(nums)-1; i++ {
		if nums[i-1] < nums[i] && nums[i] > nums[i+1] {
			ans += nums[i]
		} else if nums[i-1] > nums[i] && nums[i] < nums[i+1] {
			ans -= nums[i]
		}
	}
	return ans
}
```

### Rust

> 源码：[4088 Difference Between Peaks and Valleys.rs](./4088%20Difference%20Between%20Peaks%20and%20Valleys.rs)

```rust
// @desc see:https://leetcode.com/problems/difference-between-peaks-and-valleys/description/

use std::cmp::Ordering;

impl Solution {
    pub fn peak_valley_difference(nums: Vec<i32>) -> i32 {
        let mut diff = 0;

        nums.windows(3).for_each(|window| {
            let [left, middle, right] = window.try_into().unwrap();

            match left.cmp(&middle) {
                Ordering::Less => {
                    if right < middle {
                        diff += middle;
                    }
                }
                Ordering::Equal => {}
                Ordering::Greater => {
                    if middle < right {
                        diff -= middle;
                    }
                }
            }
        });

        diff
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4088](https://leetcode.cn/problems/difference-between-peaks-and-valleys/description/) · [LeetCode #4088](https://leetcode.com/problems/difference-between-peaks-and-valleys/description/)。
