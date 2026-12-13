# [3026. 最大好子数组和 (Maximum Good Subarray Sum)](https://leetcode.cn/problems/maximum-good-subarray-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-good-subarray-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-good-subarray-sum/description/) | 源码：[JavaScript](./3026%20Maximum%20Good%20Subarray%20Sum.js) · [Go](./3026%20Maximum%20Good%20Subarray%20Sum.go) · [Rust](./3026%20Maximum%20Good%20Subarray%20Sum.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的数组&nbsp;<code>nums</code>&nbsp;和一个 <strong>正</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;。</p>

<p>如果&nbsp;<code>nums</code>&nbsp;的一个<span data-keyword="subarray">子数组</span>中，第一个元素和最后一个元素 <strong>差的绝对值恰好</strong>&nbsp;为&nbsp;<code>k</code>&nbsp;，我们称这个子数组为&nbsp;<strong>好</strong>&nbsp;的。换句话说，如果子数组&nbsp;<code>nums[i..j]</code>&nbsp;满足&nbsp;<code>|nums[i] - nums[j]| == k</code>&nbsp;，那么它是一个好子数组。</p>

<p>请你返回&nbsp;<code>nums</code>&nbsp;中&nbsp;<strong>好</strong>&nbsp;子数组的&nbsp;<strong>最大</strong>&nbsp;和，如果没有好子数组，返回<em>&nbsp;</em><code>0</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4,5,6], k = 1
<b>输出：</b>11
<b>解释：</b>好子数组中第一个元素和最后一个元素的差的绝对值必须为 1 。好子数组有 [1,2] ，[2,3] ，[3,4] ，[4,5] 和 [5,6] 。最大子数组和为 11 ，对应的子数组为 [5,6] 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [-1,3,2,4,5], k = 3
<b>输出：</b>11
<b>解释：</b>好子数组中第一个元素和最后一个元素的差的绝对值必须为 3 。好子数组有 [-1,3,2] 和 [2,4,5] 。最大子数组和为 11 ，对应的子数组为 [2,4,5] 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [-1,-2,-3,-4], k = 2
<b>输出：</b>-6
<b>解释：</b>好子数组中第一个元素和最后一个元素的差的绝对值必须为 2 。好子数组有 [-1,-2,-3] 和 [-2,-3,-4] 。最大子数组和为 -6 ，对应的子数组为 [-1,-2,-3] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 好子数组要求两端之差的绝对值为 $k$，并求最大和。 $n \le 10^5$，枚举两端不可行。
>
> 子数组和等于两端前缀和之差。对固定右端 $x$，左端只需是 $x-k$ 或 $x+k$，且应取使前缀和最小的那次出现。
>
> 哈希表记录每个值对应的最小前缀和（不含自身），扫描时先用当前前缀更新答案，再把当前位置的前缀提供给下一个元素。

我们用一个哈希表 $p$ 记录 $\textit{nums}[i]$ 的前缀数组 $\textit{nums}[0..i-1]$ 的和 $s$，如果有多个相同的 $\textit{nums}[i]$，我们只保留最小的 $s$。初始时，我们将 $p[\textit{nums}[0]]$ 设为 $0$。另外，我们用一个变量 $s$ 记录当前的前缀和，初始时 $s = 0$。初始化答案 $\textit{ans}$ 为 $-\infty$。

接下来，我们枚举 $\textit{nums}[i]$，并且维护一个变量 $s$ 表示 $\textit{nums}[0..i]$ 的和。如果 $\textit{nums}[i] - k$ 在 $p$ 中，那么我们就找到了一个好子数组，将答案更新为 $\textit{ans} = \max(\textit{ans}, s - p[\textit{nums}[i] - k])$。同理，如果 $\textit{nums}[i] + k$ 在 $p$ 中，那么我们也找到了一个好子数组，将答案更新为 $\textit{ans} = \max(\textit{ans}, s - p[\textit{nums}[i] + k])$。然后，如果 $i + 1 \lt n$ 并且 $\textit{nums}[i + 1]$ 不在 $p$ 中，或者 $p[\textit{nums}[i + 1]] \gt s$，我们就将 $p[\textit{nums}[i + 1]]$ 设为 $s$。

最后，如果 $\textit{ans} = -\infty$，那么我们返回 $0$，否则返回 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> A good subarray has endpoints differing by $k$ in absolute value, and we want the maximum sum. $n \le 10^5$ forbids enumerating ends.
>
> The sum is a difference of prefix sums. For a right end $x$ the left end is $x-k$ or $x+k$, and we want the smallest prefix at that value.
>
> A hash map stores the minimum prefix (excluding the element itself). We update the answer from the current prefix, then offer that prefix to the next value.

We use a hash table $p$ to record the sum $s$ of the prefix array $\textit{nums}[0..i-1]$ for $\textit{nums}[i]$. If there are multiple identical $\textit{nums}[i]$, we only keep the smallest $s$. Initially, we set $p[\textit{nums}[0]]$ to $0$. In addition, we use a variable $s$ to record the current prefix sum, initially $s = 0$. Initialize the answer $\textit{ans}$ to $-\infty$.

Next, we enumerate $\textit{nums}[i]$, and maintain a variable $s$ to represent the sum of $\textit{nums}[0..i]$. If $\textit{nums}[i] - k$ is in $p$, then we have found a good subarray, and update the answer to $\textit{ans} = \max(\textit{ans}, s - p[\textit{nums}[i] - k])$. Similarly, if $\textit{nums}[i] + k$ is in $p$, then we have also found a good subarray, and update the answer to $\textit{ans} = \max(\textit{ans}, s - p[\textit{nums}[i] + k])$. Then, if $i + 1 \lt n$ and $\textit{nums}[i + 1]$ is not in $p$, or $p[\textit{nums}[i + 1]] \gt s$, we set $p[\textit{nums}[i + 1]]$ to $s$.

Finally, if $\textit{ans} = -\infty$, then we return $0$, otherwise return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 k"]) --> A["初始化前缀和 s = 0, 哈希表 p 存最小前置前缀和"]
    A --> B["遍历当前元素 x, 令 s 加上 x"]
    B --> C["若 p 含 x - k 或 x + k, 用 s 减去对应值更新 ans"]
    C --> D["更新 p[x] = min(原值, s - x)"]
    D --> E{"遍历完数组?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回 ans, 无解则返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3026 Maximum Good Subarray Sum.js](./3026%20Maximum%20Good%20Subarray%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-good-subarray-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximumSubarraySum(nums, k) {
    const p = new Map();
    p.set(nums[0], 0);
    let ans = -Infinity;
    let s = 0;
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        s += nums[i];
        if (p.has(nums[i] - k)) {
            ans = Math.max(ans, s - p.get(nums[i] - k));
        }
        if (p.has(nums[i] + k)) {
            ans = Math.max(ans, s - p.get(nums[i] + k));
        }
        if (i + 1 < n && (!p.has(nums[i + 1]) || p.get(nums[i + 1]) > s)) {
            p.set(nums[i + 1], s);
        }
    }
    return ans === -Infinity ? 0 : ans;
}
```

### Go

> 源码：[3026 Maximum Good Subarray Sum.go](./3026%20Maximum%20Good%20Subarray%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/maximum-good-subarray-sum/description/

func maximumSubarraySum(nums []int, k int) int64 {
	p := map[int]int64{nums[0]: 0}
	var s int64 = 0
	n := len(nums)
	var ans int64 = math.MinInt64
	for i, x := range nums {
		s += int64(x)
		if t, ok := p[nums[i]-k]; ok {
			ans = max(ans, s-t)
		}
		if t, ok := p[nums[i]+k]; ok {
			ans = max(ans, s-t)
		}
		if i+1 == n {
			break
		}
		if t, ok := p[nums[i+1]]; !ok || s < t {
			p[nums[i+1]] = s
		}
	}
	if ans == math.MinInt64 {
		return 0
	}
	return ans
}
```

### Rust

> 源码：[3026 Maximum Good Subarray Sum.rs](./3026%20Maximum%20Good%20Subarray%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-good-subarray-sum/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn maximum_subarray_sum(nums: Vec<i32>, k: i32) -> i64 {
        let mut num_to_prefix_sums = HashMap::<i32, i64>::new();
        let mut prefix_sum = 0;
        let mut result = i64::MIN;

        for num in nums {
            match num_to_prefix_sums.entry(num) {
                Entry::Occupied(occupied_entry) => {
                    let sum = occupied_entry.into_mut();

                    *sum = (*sum).min(prefix_sum);
                }
                Entry::Vacant(vacant_entry) => {
                    vacant_entry.insert(prefix_sum);
                }
            }

            prefix_sum += i64::from(num);

            for key in [num - k, num + k] {
                if let Some(&sum) = num_to_prefix_sums.get(&key) {
                    result = result.max(prefix_sum - sum);
                }
            }
        }

        if result == i64::MIN { 0 } else { result }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3026](https://leetcode.cn/problems/maximum-good-subarray-sum/description/) · [LeetCode #3026](https://leetcode.com/problems/maximum-good-subarray-sum/description/)。
