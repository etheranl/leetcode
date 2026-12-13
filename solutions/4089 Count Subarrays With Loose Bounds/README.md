# [4089. 统计宽界子数组的数目 (Count Subarrays With Loose Bounds)](https://leetcode.cn/problems/count-subarrays-with-loose-bounds/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-with-loose-bounds/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-with-loose-bounds/description/) | 源码：[JavaScript](./4089%20Count%20Subarrays%20With%20Loose%20Bounds.js) · [Go](./4089%20Count%20Subarrays%20With%20Loose%20Bounds.go) · [Rust](./4089%20Count%20Subarrays%20With%20Loose%20Bounds.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数 <code>minK</code> 与 <code>maxK</code>。</p>

<p>一个<strong>宽界子数组&nbsp;</strong>是指满足以下条件的&nbsp;<strong>子数组&nbsp;</strong>：子数组中的每个元素都&nbsp;<strong>大于或等于</strong> <code>minK</code> 且&nbsp;<strong>小于或等于</strong> <code>maxK</code>。</p>

<p>返回 <code>nums</code> 中宽界子数组的&nbsp;<strong>数量&nbsp;</strong>。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续的&nbsp;<strong>非空&nbsp;</strong>元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,7,3], minK = 1, maxK = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>宽界子数组为 <code>[1]</code>、<code>[4]</code>、<code>[3]</code> 和 <code>[1, 4]</code>。这些子数组中的最小值至少为 <code>minK = 1</code>，最大值至多为 <code>maxK = 5</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1], minK = 1, maxK = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>宽界子数组为 <code>[1]</code>、<code>[1]</code> 和 <code>[1, 1]</code>。这些子数组中的最小值至少为 <code>minK = 1</code>，最大值至多为 <code>maxK = 1</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], minK, maxK &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> $n$ 达到 $10^5$，枚举全部子数组是平方级的。一个元素落在 $[\textit{minK},\textit{maxK}]$ 之外，所有包含它的子数组都不合法，数组被切成互不影响的若干段。
>
> 一段内部每个元素都在界内时，这段的任意子数组都合法。右端点向右扩展时，新增的合法子数组都是以这个右端点结尾的。
>
> 用左端点 $l$ 记住当前合法段的起点即可。右端点 $r$ 每前进一位，新出现的合法子数组就是以 $r$ 结尾、起点落在 $[l,r]$ 的那些，共 $r-l+1$ 个。遇到越界元素，把 $l$ 移到它的右侧。

宽界子数组要求每个元素都属于 $[\textit{minK},\textit{maxK}]$。越界位置把数组切开，跨过它的子数组一律不合法。

令 $l$ 为当前合法段的左端点，初始为 $0$。从左到右枚举右端点 $r$。若 $\textit{nums}[r]<\textit{minK}$ 或 $\textit{nums}[r]>\textit{maxK}$，则令 $l=r+1$。否则 $\textit{nums}[l..r]$ 全部落在界内，以 $r$ 结尾且起点不早于 $l$ 的子数组都合法，个数为 $r-l+1$，把这个数量加入答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> $n$ can reach $10^5$, so enumerating every subarray is quadratic. An element outside $[\textit{minK},\textit{maxK}]$ makes every subarray that contains it invalid and splits the array into independent pieces.
>
> Inside a piece whose elements all lie in range, every subarray is valid. When the right endpoint advances, every newly valid subarray ends at that endpoint.
>
> It is enough to keep the left endpoint $l$ of the current valid piece. Each time the right endpoint $r$ advances, the new valid subarrays are those that end at $r$ and start in $[l,r]$, and there are $r-l+1$ of them. An out-of-range element moves $l$ to the position just after it.

A loose-bound subarray is one in which every element belongs to $[\textit{minK},\textit{maxK}]$. An out-of-range position splits the array, and no valid subarray crosses it.

Let $l$ be the left endpoint of the current valid segment, initially $0$. Scan the right endpoint $r$ from left to right. If $\textit{nums}[r]<\textit{minK}$ or $\textit{nums}[r]>\textit{maxK}$, set $l=r+1$. Otherwise every element of $\textit{nums}[l..r]$ lies inside the bounds, so every subarray that ends at $r$ and starts at or after $l$ is valid. There are $r-l+1$ of them, and that count is added to the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、minK 与 maxK"]) --> A["初始化合法段左边界 l = 0 与总数 ans = 0"]
    A --> B["右指针 r 从 0 扫描至 n - 1"]
    B --> C{"nums[r] 落在 [minK, maxK] 之外?"}
    C -->|"是"| D["重置左边界 l = r + 1"]
    C -->|"否"| E["累加新子数组数 ans += r - l + 1"]
    D --> B
    E --> B
    B -->|"扫描完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4089 Count Subarrays With Loose Bounds.js](./4089%20Count%20Subarrays%20With%20Loose%20Bounds.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-loose-bounds/description/
 */

/**
 * @param {number[]} nums
 * @param {number} minK
 * @param {number} maxK
 * @return {number}
 */
function countSubarrays(nums, minK, maxK) {
    let ans = 0;
    let l = 0;
    for(let r = 0; r < nums.length; r++){
        const x = nums[r];
        if (x < minK || x > maxK) {
            l = r + 1;
        } else {
            ans += r - l + 1;
        }
    }
    return ans;
}
```

### Go

> 源码：[4089 Count Subarrays With Loose Bounds.go](./4089%20Count%20Subarrays%20With%20Loose%20Bounds.go)

```go
// @desc see:https://leetcode.com/problems/count-subarrays-with-loose-bounds/description/

func countSubarrays(nums []int, minK int, maxK int) (ans int64) {
	l := 0
	for r, x := range nums {
		if x < minK || x > maxK {
			l = r + 1
		} else {
			ans += int64(r - l + 1)
		}
	}
	return
}
```

### Rust

> 源码：[4089 Count Subarrays With Loose Bounds.rs](./4089%20Count%20Subarrays%20With%20Loose%20Bounds.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subarrays-with-loose-bounds/description/

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>, min_k: i32, max_k: i32) -> i64 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let min_k = min_k.cast_unsigned();
        let max_k = max_k.cast_unsigned();
        let mut result = 0;
        let mut length = 0;

        for num in nums {
            if num >= min_k && num <= max_k {
                length += 1;
                result += length;
            } else {
                length = 0;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4089](https://leetcode.cn/problems/count-subarrays-with-loose-bounds/description/) · [LeetCode #4089](https://leetcode.com/problems/count-subarrays-with-loose-bounds/description/)。
