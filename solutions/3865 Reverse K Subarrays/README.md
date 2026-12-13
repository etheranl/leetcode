# [3865. 反转 K 个子数组 (Reverse K Subarrays) 🔒](https://leetcode.cn/problems/reverse-k-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-k-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-k-subarrays/description/) | 源码：[JavaScript](./3865%20Reverse%20K%20Subarrays.js) · [Go](./3865%20Reverse%20K%20Subarrays.go) · [Rust](./3865%20Reverse%20K%20Subarrays.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>。</p>

<p>你必须将数组 <strong>划分</strong> 为 <code>k</code> 个长度 <strong>相等</strong> 的连续子数组，并 <strong>反转</strong> 每个子数组。</p>

<p>保证&nbsp;<code>n</code>&nbsp;能被&nbsp;<code>k</code>&nbsp;整除。</p>

<p>返回上述操作后的结果数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,4,3,5,6], k = 3</span></p>

<p><span class="example-io"><b>输出：</b>[2,1,3,4,6,5]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数组被划分为&nbsp;<code>k = 3</code>&nbsp;个子数组：<code>[1, 2]</code>，<code>[4, 3]</code>，和&nbsp;<code>[5, 6]</code>。</li>
	<li>反转每个子数组后：<code>[2, 1]</code>，<code>[3, 4]</code>，和&nbsp;<code>[6, 5]</code>。</li>
	<li>组合它们得到最终数组&nbsp;<code>[2, 1, 3, 4, 6, 5]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [5,4,4,2], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>[2,4,4,5]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数组被划分为&nbsp;<code>k = 1</code>&nbsp;个子数组：<code>[5, 4, 4, 2]</code>。</li>
	<li>反转它得到&nbsp;<code>[2, 4, 4, 5]</code>，即最终数组。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
	<li><code>n</code>&nbsp;能被&nbsp;<code>k</code>&nbsp;整除。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 把数组均分成 $k$ 段并各自反转。 $n$ 能被 $k$ 整除，按段模拟即可。
>
> 每段长度 $m=n/k$，下标以 $m$ 为步长切片反转。
>
> 就地改写，无需额外结构。
>
> 总移动 $O(n)$。

由于需要将数组分成 $k$ 个长度相等的子数组，因此每个子数组的长度为 $m = \frac{n}{k}$。我们可以使用一个循环，按照步长 $m$ 遍历数组，并在每次迭代中将当前子数组进行反转。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Split the array into $k$ equal pieces and reverse each. $n$ is divisible by $k$, so we simulate by segments.
>
> Each piece has length $m=n/k$; reverse slices stepping by $m$.
>
> In-place writes need no extra structure.
>
> Total movement is $O(n)$.

Since we need to partition the array into $k$ subarrays of equal length, the length of each subarray is $m = \frac{n}{k}$. We can use a loop to traverse the array with a step size of $m$, and in each iteration, reverse the current subarray.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与段数 k"]) --> A["计算每段长度 m = n / k"]
    A --> B["以步长 m 遍历每段起点 i"]
    B --> C["设置双指针 l = i, r = i + m - 1"]
    C --> D{"l 小于 r?"}
    D -->|"是"| E["原地交换 nums[l] 与 nums[r] 并收缩指针"]
    E --> D
    D -->|"否"| B
    B -->|"所有段处理完毕"| Z(["返回原地反转后的 nums"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3865 Reverse K Subarrays.js](./3865%20Reverse%20K%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-k-subarrays/description/
 */

function reverseSubarrays(nums, k) {
    const n = nums.length;
    const m = Math.floor(n / k);
    for(let i = 0; i < n; i += m){
        let l = i, r = i + m - 1;
        while(l < r){
            const t = nums[l];
            nums[l++] = nums[r];
            nums[r--] = t;
        }
    }
    return nums;
}
```

### Go

> 源码：[3865 Reverse K Subarrays.go](./3865%20Reverse%20K%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/reverse-k-subarrays/description/

func reverseSubarrays(nums []int, k int) []int {
	n := len(nums)
	m := n / k
	for i := 0; i < n; i += m {
		l, r := i, i+m-1
		for l < r {
			nums[l], nums[r] = nums[r], nums[l]
			l++
			r--
		}
	}
	return nums
}
```

### Rust

> 源码：[3865 Reverse K Subarrays.rs](./3865%20Reverse%20K%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-k-subarrays/description/

impl Solution {
    pub fn reverse_subarrays(mut nums: Vec<i32>, k: i32) -> Vec<i32> {
        let n = nums.len();
        let m = n / k as usize;

        for i in (0..n).step_by(m) {
            let mut l = i;
            let mut r = i + m - 1;
            while l < r {
                nums.swap(l, r);
                l += 1;
                r -= 1;
            }
        }

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3865](https://leetcode.cn/problems/reverse-k-subarrays/description/) · [LeetCode #3865](https://leetcode.com/problems/reverse-k-subarrays/description/)。
