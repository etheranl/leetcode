# [1099. 小于 K 的两数之和 (Two Sum Less Than K) 🔒](https://leetcode.cn/problems/two-sum-less-than-k/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/two-sum-less-than-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/two-sum-less-than-k/description/) | 源码：[JavaScript](./1099%20Two%20Sum%20Less%20Than%20K.js) · [Go](./1099%20Two%20Sum%20Less%20Than%20K.go) · [Rust](./1099%20Two%20Sum%20Less%20Than%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和整数 <code>k</code> ，返回最大和 <code>sum</code> ，满足存在 <code>i < j</code> 使得 <code>nums[i] + nums[j] = sum</code> 且 <code>sum < k</code> 。如果没有满足此等式的 <code>i,j</code> 存在，则返回 <code>-1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [34,23,1,24,75,33,54,8], k = 60
<strong>输出：</strong>58
<strong>解释：</strong>
34 和 24 相加得到 58，58 小于 60，满足题意。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,20,30], k = 15
<strong>输出：</strong>-1
<strong>解释：</strong>
我们无法找到和小于 15 的两个元素。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 100</code></li>
	<li><code>1 <= nums[i] <= 1000</code></li>
	<li><code>1 <= k <= 2000</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 小于 $k$ 的最大两数之和，枚举一对是平方级。排序后对每个 $x$ 找小于 $k-x$ 的最大右端，可用二分。
>
> 对下标 $i$，在 $(i,n)$ 上 `bisect_left` 定位 $k-x$，前一个位置若仍大于 $i$ 则更新答案。
>
> 无合法对时保持 $-1$。

我们可以先对数组 $\textit{nums}$ 进行排序，初始化答案为 $-1$。

接下来，我们枚举数组中的每个元素 $\textit{nums}[i]$，并在数组中寻找满足 $\textit{nums}[j] + \textit{nums}[i] \lt k$ 的最大的 $\textit{nums}[j]$。这里我们可以使用二分查找来加速寻找过程。如果找到了这样的 $\textit{nums}[j]$，那么我们就可以更新答案，即 $\textit{ans} = \max(\textit{ans}, \textit{nums}[i] + \textit{nums}[j])$。

枚举结束后，返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> The largest pair sum strictly below $k$ is quadratic if every pair is tested. After sorting, each $x$ needs the largest right value below $k-x$, which is a binary search.
>
> For index $i$, `bisect_left` on $(i,n)$ finds $k-x$; the previous index, if still greater than $i$, updates the answer.
>
> The answer stays $-1$ when no pair qualifies.

We can first sort the array $\textit{nums}$, and initialize the answer as $-1$.

Next, we enumerate each element $\textit{nums}[i]$ in the array, and find the maximum $\textit{nums}[j]$ in the array that satisfies $\textit{nums}[j] + \textit{nums}[i] < k$. Here, we can use binary search to speed up the search process. If we find such a $\textit{nums}[j]$, then we can update the answer, i.e., $\textit{ans} = \max(\textit{ans}, \textit{nums}[i] + \textit{nums}[j])$.

After the enumeration ends, return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["对 nums 升序排序，设 ans = -1"]
    A --> B["初始化双指针 i = 0, j = n - 1"]
    B --> C{"i 小于 j?"}
    C -->|"否"| Z(["返回 ans"])
    C -->|"是"| D{"nums[i] + nums[j] 小于 k?"}
    D -->|"是"| E["更新 ans = max(ans, s) 并右移 i"]
    D -->|"否"| F["左移 j 减小两数之和"]
    E --> C
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1099 Two Sum Less Than K.js](./1099%20Two%20Sum%20Less%20Than%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/two-sum-less-than-k/description/
 */

function twoSumLessThanK(nums, k) {
    nums.sort((a, b)=>a - b);
    let ans = -1;
    for(let i = 0, j = nums.length - 1; i < j;){
        const s = nums[i] + nums[j];
        if (s < k) {
            ans = Math.max(ans, s);
            ++i;
        } else {
            --j;
        }
    }
    return ans;
}
```

### Go

> 源码：[1099 Two Sum Less Than K.go](./1099%20Two%20Sum%20Less%20Than%20K.go)

```go
// @desc see:https://leetcode.com/problems/two-sum-less-than-k/description/

func twoSumLessThanK(nums []int, k int) int {
	sort.Ints(nums)
	ans := -1
	for i, x := range nums {
		j := sort.SearchInts(nums[i+1:], k-x) + i
		if v := nums[i] + nums[j]; i < j && ans < v {
			ans = v
		}
	}
	return ans
}
```

### Rust

> 源码：[1099 Two Sum Less Than K.rs](./1099%20Two%20Sum%20Less%20Than%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/two-sum-less-than-k/description/

impl Solution {
    pub fn two_sum_less_than_k(mut a: Vec<i32>, k: i32) -> i32 {
        a.sort_unstable();
        let n = a.len();
        let mut l = 0;
        let mut r = n - 1;
        let mut res = -1;
        while l < r {
            let sum = a[l] + a[r];
            if sum < k {
                res = res.max(sum);
                l += 1;
            } else {
                r -= 1;
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1099](https://leetcode.cn/problems/two-sum-less-than-k/description/) · [LeetCode #1099](https://leetcode.com/problems/two-sum-less-than-k/description/)。
