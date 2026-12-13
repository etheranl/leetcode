# [3255. 长度为 K 的子数组的能量值 II (Find the Power of K-Size Subarrays II)](https://leetcode.cn/problems/find-the-power-of-k-size-subarrays-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-power-of-k-size-subarrays-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-power-of-k-size-subarrays-ii/description/) | 源码：[JavaScript](./3255%20Find%20the%20Power%20of%20K-Size%20Subarrays%20II.js) · [Go](./3255%20Find%20the%20Power%20of%20K-Size%20Subarrays%20II.go) · [Rust](./3255%20Find%20the%20Power%20of%20K-Size%20Subarrays%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个正整数&nbsp;<code>k</code>&nbsp;。</p>

<p>一个数组的 <strong>能量值</strong> 定义为：</p>

<ul>
	<li>如果 <strong>所有</strong>&nbsp;元素都是依次&nbsp;<strong>连续</strong>（即 <code>nums[i] + 1 = nums[i + 1]</code>，<code>i &lt; n</code>）且 <strong>上升</strong> 的，那么能量值为 <strong>最大</strong>&nbsp;的元素。</li>
	<li>否则为 -1 。</li>
</ul>

<p>你需要求出 <code>nums</code>&nbsp;中所有长度为 <code>k</code>&nbsp;的&nbsp;<span data-keyword="subarray-nonempty">子数组</span>&nbsp;的能量值。</p>

<p>请你返回一个长度为 <code>n - k + 1</code>&nbsp;的整数数组&nbsp;<code>results</code>&nbsp;，其中&nbsp;<code>results[i]</code>&nbsp;是子数组&nbsp;<code>nums[i..(i + k - 1)]</code>&nbsp;的能量值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4,3,2,5], k = 3</span></p>

<p><b>输出：</b>[3,4,-1,-1,-1]</p>

<p><strong>解释：</strong></p>

<p><code>nums</code>&nbsp;中总共有 5 个长度为 3 的子数组：</p>

<ul>
	<li><code>[1, 2, 3]</code>&nbsp;中最大元素为 3 。</li>
	<li><code>[2, 3, 4]</code>&nbsp;中最大元素为 4 。</li>
	<li><code>[3, 4, 3]</code>&nbsp;中元素 <strong>不是</strong>&nbsp;连续的。</li>
	<li><code>[4, 3, 2]</code>&nbsp;中元素 <b>不是</b>&nbsp;上升的。</li>
	<li><code>[3, 2, 5]</code>&nbsp;中元素 <strong>不是</strong>&nbsp;连续的。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,2,2,2,2], k = 4</span></p>

<p><span class="example-io"><b>输出：</b>[-1,-1]</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,2,3,2,3,2], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>[-1,3,-1,3,-1]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> 题意与 I 相同，但 $n\le 10^5$，每个窗口扫描 $k$ 格不可行。仍用「以 $i$ 结尾的连续递增长度」判定窗口 $[i-k+1,i]$。
>
> $f[i]$ 递推与 I 一致： $\textit{nums}[i]=\textit{nums}[i-1]+1$ 则加一，否则置 $1$。右端点处 $f[i]\ge k$ 则输出 $\textit{nums}[i]$。线性时间匹配本题规模。

我们定义一个数组 $f$，其中 $f[i]$ 表示以第 $i$ 个元素结尾的连续上升子序列的长度。初始时 $f[i] = 1$。

接下来，我们遍历数组 $\textit{nums}$，计算数组 $f$ 的值。如果 $\textit{nums}[i] = \textit{nums}[i - 1] + 1$，则 $f[i] = f[i - 1] + 1$；否则 $f[i] = 1$。

然后，我们在 $[k - 1, n)$ 的范围内遍历数组 $f$，如果 $f[i] \ge k$，那么答案数组添加 $\textit{nums}$，否则添加 $-1$。

遍历结束后，返回答案数组。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 表示数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> Same statement as I, but $n\le 10^5$ forbids scanning $k$ cells per window. The consecutive-increasing length ending at $i$ still decides $[i-k+1,i]$.
>
> $f[i]$ follows I: increment when $\textit{nums}[i]=\textit{nums}[i-1]+1$, else reset to $1$. If $f[i]\ge k$ at a right end, emit $\textit{nums}[i]$. Linear time matches the limit.

We define an array $f$, where $f[i]$ represents the length of the continuous increasing subsequence ending at the $i$-th element. Initially, $f[i] = 1$.

Next, we traverse the array $\textit{nums}$ to calculate the values of the array $f$. If $\textit{nums}[i] = \textit{nums}[i - 1] + 1$, then $f[i] = f[i - 1] + 1$; otherwise, $f[i] = 1$.

Then, we traverse the array $f$ in the range $[k - 1, n)$. If $f[i] \ge k$, we add $\textit{nums}[i]$ to the answer array; otherwise, we add $-1$.

After the traversal, we return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ represents the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大规模 nums 与 k"]) --> A["初始化长度数组 f 全为 1"]
    A --> B["遍历 i = 1 到 n - 1"]
    B --> C{"nums[i] == nums[i-1] + 1?"}
    C -->|"是"| D["递推连续长度 f[i] = f[i-1] + 1"]
    C -->|"否"| B
    D --> B
    B -->|"预处理完成"| E["遍历右端点 i ∈ [k-1, n-1]"]
    E --> F["f[i] ≥ k 输出 nums[i]，否则输出 -1"]
    F --> Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3255 Find the Power of K-Size Subarrays II.js](./3255%20Find%20the%20Power%20of%20K-Size%20Subarrays%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-power-of-k-size-subarrays-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function resultsArray(nums, k) {
    const n = nums.length;
    const f = Array(n).fill(1);
    for(let i = 1; i < n; ++i){
        if (nums[i] === nums[i - 1] + 1) {
            f[i] = f[i - 1] + 1;
        }
    }
    const ans = [];
    for(let i = k - 1; i < n; ++i){
        ans.push(f[i] >= k ? nums[i] : -1);
    }
    return ans;
}
```

### Go

> 源码：[3255 Find the Power of K-Size Subarrays II.go](./3255%20Find%20the%20Power%20of%20K-Size%20Subarrays%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-the-power-of-k-size-subarrays-ii/description/

func resultsArray(nums []int, k int) (ans []int) {
	n := len(nums)
	f := make([]int, n)
	f[0] = 1
	for i := 1; i < n; i++ {
		if nums[i] == nums[i-1]+1 {
			f[i] = f[i-1] + 1
		} else {
			f[i] = 1
		}
	}
	for i := k - 1; i < n; i++ {
		if f[i] >= k {
			ans = append(ans, nums[i])
		} else {
			ans = append(ans, -1)
		}
	}
	return
}
```

### Rust

> 源码：[3255 Find the Power of K-Size Subarrays II.rs](./3255%20Find%20the%20Power%20of%20K-Size%20Subarrays%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-power-of-k-size-subarrays-ii/description/

impl Solution {
    pub fn results_array(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let k = k.cast_unsigned() as usize;
        let (left, right) = nums.split_at(k - 1);
        let mut length = 0;
        let mut expected = 0;

        for &num in left {
            if num == expected {
                length += 1;
                expected += 1;
            } else {
                length = 1;
                expected = num + 1;
            }
        }

        right
            .iter()
            .map(|&num| {
                if num == expected {
                    length += 1;
                    expected += 1;
                } else {
                    length = 1;
                    expected = num + 1;
                }

                if length >= k { num } else { -1 }
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3255](https://leetcode.cn/problems/find-the-power-of-k-size-subarrays-ii/description/) · [LeetCode #3255](https://leetcode.com/problems/find-the-power-of-k-size-subarrays-ii/description/)。
