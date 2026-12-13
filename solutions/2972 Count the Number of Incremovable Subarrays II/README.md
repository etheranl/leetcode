# [2972. 统计移除递增子数组的数目 II (Count the Number of Incremovable Subarrays II)](https://leetcode.cn/problems/count-the-number-of-incremovable-subarrays-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-incremovable-subarrays-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-ii/description/) | 源码：[JavaScript](./2972%20Count%20the%20Number%20of%20Incremovable%20Subarrays%20II.js) · [Go](./2972%20Count%20the%20Number%20of%20Incremovable%20Subarrays%20II.go) · [Rust](./2972%20Count%20the%20Number%20of%20Incremovable%20Subarrays%20II.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的 <b>正</b>&nbsp;整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>如果 <code>nums</code>&nbsp;的一个子数组满足：移除这个子数组后剩余元素 <strong>严格递增</strong>&nbsp;，那么我们称这个子数组为 <strong>移除递增</strong>&nbsp;子数组。比方说，<code>[5, 3, 4, 6, 7]</code>&nbsp;中的 <code>[3, 4]</code>&nbsp;是一个移除递增子数组，因为移除该子数组后，<code>[5, 3, 4, 6, 7]</code>&nbsp;变为&nbsp;<code>[5, 6, 7]</code>&nbsp;，是严格递增的。</p>

<p>请你返回 <code>nums</code>&nbsp;中 <b>移除递增</b>&nbsp;子数组的总数目。</p>

<p><b>注意</b>&nbsp;，剩余元素为空的数组也视为是递增的。</p>

<p><strong>子数组</strong> 指的是一个数组中一段非空且连续的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4]
<b>输出：</b>10
<b>解释：</b>10 个移除递增子数组分别为：[1], [2], [3], [4], [1,2], [2,3], [3,4], [1,2,3], [2,3,4] 和 [1,2,3,4]。移除任意一个子数组后，剩余元素都是递增的。注意，空数组不是移除递增子数组。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [6,5,7,8]
<b>输出：</b>7
<b>解释：</b>7<strong>&nbsp;</strong>个移除递增子数组分别为：[5], [6], [5,7], [6,5], [5,7,8], [6,5,7] 和 [6,5,7,8] 。
nums 中只有这 7 个移除递增子数组。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [8,7,6,6]
<b>输出：</b>3
<b>解释：</b>3 个移除递增子数组分别为：[8,7,6], [7,6,6] 和 [8,7,6,6] 。注意 [8,7] 不是移除递增子数组因为移除 [8,7] 后 nums 变为 [6,6] ，它不是严格递增的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 题意与 I 相同，但 $n \le 10^5$，三重枚举不可行。剩余部分仍只能是递增前缀、递增后缀或其衔接，双指针对前缀右端与后缀左端各移动至多一次。
>
> 算法与 I 一致：整段递增则返回三角形数，否则后缀指针左移、前缀指针回退并累加。总时间 $O(n)$。

根据题目描述，移除一个子数组后，剩余元素严格递增，那么存在以下几种情况：

1. 剩余元素仅包含数组 $\textit{nums}$ 的前缀（可以为空）；
1. 剩余元素仅包含数组 $\textit{nums}$ 的后缀；
1. 剩余元素包含数组 $\textit{nums}$ 的前缀和后缀。

其中第 $2$ 和第 $3$ 种情况可以合并为一种情况，即剩余元素包含数组 $\textit{nums}$ 的后缀。即一共有以下两种情况：

1. 剩余元素仅包含数组 $\textit{nums}$ 的前缀（可以为空）；
1. 剩余元素包含数组 $\textit{nums}$ 的后缀。

我们先考虑第一种情况，即剩余元素仅包含数组 $\textit{nums}$ 的前缀。我们可以用一个指针 $i$ 指向数组 $\textit{nums}$ 的最长递增前缀的最后一个元素，即 $\textit{nums}[0] \lt \textit{nums}[1] \lt \cdots \lt \textit{nums}[i]$，那么剩余元素的个数为 $n - i - 1$，其中 $n$ 为数组 $\textit{nums}$ 的长度。因此，对于这种情况，要使得剩余元素严格递增，我们可以选择移除以下子数组：

1. $\textit{nums}[i+1,...,n-1]$；
1. $\textit{nums}[i,...,n-1]$；
1. $\textit{nums}[i-1,...,n-1]$；
1. $\textit{nums}[i-2,...,n-1]$；
1. $\cdots$；
1. $\textit{nums}[0,...,n-1]$。

这一共有 $i + 2$ 种情况，因此对于这种情况，移除递增子数组的数目为 $i + 2$。

再考虑第二种情况，即剩余元素包含数组 $\textit{nums}$ 的后缀。我们可以用一个指针 $j$ 指向数组 $\textit{nums}$ 的递增后缀的第一个元素，我们在 $[n - 1,...,1]$ 的范围内枚举 $j$ 作为递增后缀的第一个元素，每一次，我们需要移动指针 $i$ 使得 $\textit{nums}[i] \lt \textit{nums}[j]$，那么移除递增子数组的数组增加 $i + 2$。当 $\textit{nums}[j - 1] \ge \textit{nums}[j]$ 时，我们停止枚举，因为此时后缀不是严格递增。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> The statement matches part I, but $n \le 10^5$ forbids enumerating deletions. The remainder is still a rising prefix, a rising suffix, or both, and each pointer moves at most once per side.
>
> The algorithm is the same as part I: a fully increasing array returns the triangular number; otherwise the suffix pointer walks left, the prefix pointer rewinds, and we accumulate. Total time is $O(n)$.

According to the problem description, after removing a subarray, the remaining elements are strictly increasing. Therefore, there are several situations:

1. The remaining elements only include the prefix of the array $\textit{nums}$ (which can be empty);
2. The remaining elements only include the suffix of the array $\textit{nums}$;
3. The remaining elements include both the prefix and the suffix of the array $\textit{nums}$.

The second and third situations can be combined into one, that is, the remaining elements include the suffix of the array $\textit{nums}$. So there are two situations in total:

1. The remaining elements only include the prefix of the array $\textit{nums}$ (which can be empty);
2. The remaining elements include the suffix of the array $\textit{nums}$.

First, consider the first situation, that is, the remaining elements only include the prefix of the array $\textit{nums}$. We can use a pointer $i$ to point to the last element of the longest increasing prefix of the array $\textit{nums}$, that is, $\textit{nums}[0] \lt \textit{nums}[1] \lt \cdots \lt \textit{nums}[i]$, then the number of remaining elements is $n - i - 1$, where $n$ is the length of the array $\textit{nums}$. Therefore, for this situation, to make the remaining elements strictly increasing, we can choose to remove the following subarrays:

1. $\textit{nums}[i+1,...,n-1]$;
2. $\textit{nums}[i,...,n-1]$;
3. $\textit{nums}[i-1,...,n-1]$;
4. $\textit{nums}[i-2,...,n-1]$;
5. $\cdots$;
6. $\textit{nums}[0,...,n-1]$.

There are $i + 2$ situations in total, so for this situation, the number of removed increasing subarrays is $i + 2$.

Next, consider the second situation, that is, the remaining elements include the suffix of the array $\textit{nums}$. We can use a pointer $j$ to point to the first element of the increasing suffix of the array $\textit{nums}$. We enumerate $j$ as the first element of the increasing suffix in the range $[n - 1,...,1]$. Each time, we need to move the pointer $i$ to make $\textit{nums}[i] \lt \textit{nums}[j]$, then the number of removed increasing subarrays increases by $i + 2$. When $\textit{nums}[j - 1] \ge \textit{nums}[j]$, we stop enumerating because the suffix is not strictly increasing at this time.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums (n ≤ 10^5)"]) --> A["找最长严格递增前缀右端 i"]
    A --> B{"i = n-1?"}
    B -->|"是"| C(["返回 n×(n+1)/2"])
    B -->|"否"| D["双指针：初始化 ans=i+2，后缀指针 j=n-1 左移"]
    D --> E["令 i 左退直至 nums[i] 小于 nums[j]，累加 i+2"]
    E --> F{"j 大于 0 且 nums[j-1] 小于 nums[j]?"}
    F -->|"是"| D
    F -->|"否"| Z(["返回 O(n) 统计结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2972 Count the Number of Incremovable Subarrays II.js](./2972%20Count%20the%20Number%20of%20Incremovable%20Subarrays%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function incremovableSubarrayCount(nums) {
    const n = nums.length;
    let i = 0;
    while(i + 1 < n && nums[i] < nums[i + 1]){
        i++;
    }
    if (i === n - 1) {
        return n * (n + 1) / 2;
    }
    let ans = i + 2;
    for(let j = n - 1; j; --j){
        while(i >= 0 && nums[i] >= nums[j]){
            --i;
        }
        ans += i + 2;
        if (nums[j - 1] >= nums[j]) {
            break;
        }
    }
    return ans;
}
```

### Go

> 源码：[2972 Count the Number of Incremovable Subarrays II.go](./2972%20Count%20the%20Number%20of%20Incremovable%20Subarrays%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-ii/description/

func incremovableSubarrayCount(nums []int) int64 {
	i, n := 0, len(nums)
	for i+1 < n && nums[i] < nums[i+1] {
		i++
	}
	if i == n-1 {
		return int64(n * (n + 1) / 2)
	}
	ans := int64(i + 2)
	for j := n - 1; j > 0; j-- {
		for i >= 0 && nums[i] >= nums[j] {
			i--
		}
		ans += int64(i + 2)
		if nums[j-1] >= nums[j] {
			break
		}
	}
	return ans
}
```

### Rust

> 源码：[2972 Count the Number of Incremovable Subarrays II.rs](./2972%20Count%20the%20Number%20of%20Incremovable%20Subarrays%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-ii/description/

impl Solution {
    fn sum(min: usize, max: usize) -> u64 {
        let min = min as u64;
        let max = max as u64;

        (min + max) * (max - min + 1) / 2
    }

    pub fn incremovable_subarray_count(nums: Vec<i32>) -> i64 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        // Find the longest increasing prefix.

        let mut increasing_prefix_length = 0;
        let mut left = 0;
        let mut iter = nums.iter().copied();

        loop {
            if let Some(num) = iter.next() {
                if left < num {
                    increasing_prefix_length += 1;
                    left = num;
                } else {
                    left = num;
                    break;
                }
            } else {
                return Self::sum(1, nums.len()) as _;
            }
        }

        // Find the longest increasing suffix.

        let mut right = u32::MAX;
        let mut increasing_suffix_length = 0;

        loop {
            if let Some(num) = iter.next_back() {
                if num < right {
                    increasing_suffix_length += 1;
                    right = num;
                } else {
                    break;
                }
            } else {
                increasing_suffix_length += usize::from(left < right);

                break;
            }
        }

        // Count results only contain elements from the prefix or suffix, also empty array.

        let mut result = (1 + increasing_prefix_length + increasing_suffix_length) as u64;

        // Count results contain elements from both the prefix and suffix.

        let prefix = &nums[..increasing_prefix_length];
        let mut start = 0;

        for &num in &nums[nums.len() - increasing_suffix_length..] {
            while prefix.get(start).is_some_and(|&x| x < num) {
                start += 1;
            }

            result += start as u64;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2972](https://leetcode.cn/problems/count-the-number-of-incremovable-subarrays-ii/description/) · [LeetCode #2972](https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-ii/description/)。
