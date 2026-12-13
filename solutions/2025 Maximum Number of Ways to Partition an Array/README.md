# [2025. 分割数组的最多方案数 (Maximum Number of Ways to Partition an Array)](https://leetcode.cn/problems/maximum-number-of-ways-to-partition-an-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`枚举`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-ways-to-partition-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/description/) | 源码：[JavaScript](./2025%20Maximum%20Number%20of%20Ways%20to%20Partition%20an%20Array.js) · [Go](./2025%20Maximum%20Number%20of%20Ways%20to%20Partition%20an%20Array.go) · [Rust](./2025%20Maximum%20Number%20of%20Ways%20to%20Partition%20an%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始且长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;。<strong>分割</strong>&nbsp;数组 <code>nums</code>&nbsp;的方案数定义为符合以下两个条件的 <code>pivot</code>&nbsp;数目：</p>

<ul>
	<li><code>1 &lt;= pivot &lt; n</code></li>
	<li><code>nums[0] + nums[1] + ... + nums[pivot - 1] == nums[pivot] + nums[pivot + 1] + ... + nums[n - 1]</code></li>
</ul>

<p>同时给你一个整数&nbsp;<code>k</code>&nbsp;。你可以将&nbsp;<code>nums</code>&nbsp;中&nbsp;<strong>一个</strong>&nbsp;元素变为&nbsp;<code>k</code>&nbsp;或&nbsp;<strong>不改变</strong>&nbsp;数组。</p>

<p>请你返回在 <strong>至多</strong>&nbsp;改变一个元素的前提下，<strong>最多</strong>&nbsp;有多少种方法 <strong>分割</strong>&nbsp;<code>nums</code>&nbsp;使得上述两个条件都满足。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [2,-1,2], k = 3
<b>输出：</b>1
<b>解释：</b>一个最优的方案是将 nums[0] 改为 k&nbsp;。数组变为 [<em><strong>3</strong></em>,-1,2] 。
有一种方法分割数组：
- pivot = 2 ，我们有分割 [3,-1 | 2]：3 + -1 == 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [0,0,0], k = 1
<b>输出：</b>2
<b>解释：</b>一个最优的方案是不改动数组。
有两种方法分割数组：
- pivot = 1 ，我们有分割 [0 | 0,0]：0 == 0 + 0 。
- pivot = 2 ，我们有分割 [0,0 | 0]: 0 + 0 == 0 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [22,4,-25,-20,-15,15,-16,7,19,-10,0,-13,-14], k = -33
<b>输出：</b>4
<b>解释：</b>一个最优的方案是将 nums[2] 改为 k 。数组变为 [22,4,<em><strong>-33</strong></em>,-20,-15,15,-16,7,19,-10,0,-13,-14] 。
有四种方法分割数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= k, nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 分割要求左右和相等，即某个前缀等于总和一半。 $n \le 10^5$，至多改一个位置为 $k$，不能对每个改法再扫一遍前缀。
>
> 不改时，若总和为偶数，答案是前缀恰为半和的个数（不含末尾）。改 $\textit{nums}[i]$ 为 $k$ 时，左侧前缀不变、右侧每个前缀加 $d=k-\textit{nums}[i]$，合法切分分别对应两个不同的目标前缀。
>
> 用 $\textit{left}$、 $\textit{right}$ 维护当前下标两侧的前缀计数，从左扫到右即可在线性时间内取最大值。

我们可以先预处理得到数组 $\textit{nums}$ 对应的前缀和数组 $s$，其中 $s[i]$ 表示数组 $\textit{nums}[0,...i-1]$ 的和。那么数组所有元素之和为 $s[n - 1]$。

如果不修改数组 $\textit{nums}$，那么两个子数组的和相等的条件是 $s[n - 1]$ 必须为偶数，如果 $s[n - 1]$ 为偶数，那么我们求出 $\textit{ans} = \frac{\textit{right}[s[n - 1] / 2]}{2}$。

如果修改数组 $\textit{nums}$，那么我们可以枚举每一个修改的位置 $i$，将 $\textit{nums}[i]$ 修改为 $k$，那么数组总和的变化量 $d = k - \textit{nums}[i]$，此时 $i$ 左侧部分的和保持不变，那么合法的分割要满足 $s[i] = s[n - 1] + d - s[i]$，即 $s[i] = \frac{s[n - 1] + d}{2}$；而右侧部分的每个前缀和都增加了 $d$，那么合法的分割要满足 $s[i] + d = s[n - 1] + d - (s[i] + d)$，即 $s[i] = \frac{s[n - 1] - d}{2}$。我们用哈希表 $\textit{left}$ 和 $\textit{right}$ 分别记录左侧部分和右侧部分每个前缀和出现的次数，那么我们可以求出 $\textit{ans} = \max(\textit{ans}, \textit{left}[\frac{s[n - 1] + d}{2}]) + \textit{right}[\frac{s[n - 1] - d}{2}]$。

最后，我们返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> A valid cut has equal halves, i.e. a prefix equal to half the total. With $n \le 10^5$ and one optional replacement by $k$, rescanning prefixes per edit is too slow.
>
> Without edit, if the sum is even, count prefixes equal to the half-sum (excluding the end). Replacing $\textit{nums}[i]$ by $k$ leaves left prefixes unchanged and shifts right ones by $d=k-\textit{nums}[i]$, giving two target keys.
>
> Maps $\textit{left}$ and $\textit{right}$ track those frequencies as the cut pointer moves, so the maximum is obtained in linear time.

We can preprocess to get the prefix sum array $s$ corresponding to the array $\textit{nums}$, where $s[i]$ represents the sum of the array $\textit{nums}[0,...i-1]$. Therefore, the sum of all elements in the array is $s[n - 1]$.

If we do not modify the array $\textit{nums}$, the condition for the sums of the two subarrays to be equal is that $s[n - 1]$ must be even. If $s[n - 1]$ is even, then we calculate $\textit{ans} = \frac{\textit{right}[s[n - 1] / 2]}{2}$.

If we modify the array $\textit{nums}$, we can enumerate each modification position $i$, change $\textit{nums}[i]$ to $k$, then the change in the total sum of the array is $d = k - \textit{nums}[i]$. At this time, the sum of the left part of $i$ remains unchanged, so the legal split must satisfy $s[i] = s[n - 1] + d - s[i]$, that is, $s[i] = \frac{s[n - 1] + d}{2}$. Each prefix sum of the right part has increased by $d$, so the legal split must satisfy $s[i] + d = s[n - 1] + d - (s[i] + d)$, that is, $s[i] = \frac{s[n - 1] - d}{2}$. We use hash tables $\textit{left}$ and $\textit{right}$ to record the number of times each prefix sum appears in the left and right parts, respectively. Then we can calculate $\textit{ans} = \max(\textit{ans}, \textit{left}[\frac{s[n - 1] + d}{2}]) + \textit{right}[\frac{s[n - 1] - d}{2}]$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标值 k"]) --> A["计算前缀和 prefixSums，统计所有分割差 diff 到 rightDiffs"]
    A --> B["不修改时答案 ans = rightDiffs[0]（前缀等于半和的切分数）"]
    B --> C["从左到右枚举修改位置 i，设差值 d = k - nums[i]"]
    C --> D["左侧匹配 leftDiffs[d]，右侧匹配 rightDiffs[-d]，更新 ans"]
    D --> E["随 i 右移，将当前切分差从 rightDiffs 移入 leftDiffs"]
    E --> C
    C -->|"枚举结束"| Z(["返回最多分割方案数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2025 Maximum Number of Ways to Partition an Array.js](./2025%20Maximum%20Number%20of%20Ways%20to%20Partition%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var waysToPartition = function(nums, k) {
  const n = nums.length;
  const prefixSums = [nums[0]];
  const leftDiffs = new Map();
  const rightDiffs = new Map();

  for (let i = 1; i < n; i++) {
    prefixSums[i] = prefixSums[i - 1] + nums[i];
    const diff = prefixSums[i - 1];
    rightDiffs.set(diff, (rightDiffs.get(diff) || 0) + 1);
  }

  const totalSum = prefixSums[n - 1];
  let result = totalSum % 2 === 0 ? (rightDiffs.get(totalSum / 2) || 0) : 0;

  for (let i = 0; i < n; i++) {
    const delta = k - nums[i];
    const newTotalSum = totalSum + delta;

    if (newTotalSum % 2 === 0) {
      const targetSum = newTotalSum / 2;
      const waysFromLeft = leftDiffs.get(targetSum) || 0;
      const waysFromRight = rightDiffs.get(targetSum - delta) || 0;
      result = Math.max(result, waysFromLeft + waysFromRight);
    }

    if (i < n - 1) {
      const currentDiff = prefixSums[i];
      leftDiffs.set(currentDiff, (leftDiffs.get(currentDiff) || 0) + 1);
      rightDiffs.set(currentDiff, rightDiffs.get(currentDiff) - 1);
    }
  }

  return result;
};
```

### Go

> 源码：[2025 Maximum Number of Ways to Partition an Array.go](./2025%20Maximum%20Number%20of%20Ways%20to%20Partition%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/description/

func waysToPartition(nums []int, k int) (ans int) {
	n := len(nums)
	s := make([]int, n)
	s[0] = nums[0]
	right := map[int]int{}
	for i := range nums[:n-1] {
		right[s[i]]++
		s[i+1] = s[i] + nums[i+1]
	}
	if s[n-1]%2 == 0 {
		ans = right[s[n-1]/2]
	}
	left := map[int]int{}
	for i, x := range nums {
		d := k - x
		if (s[n-1]+d)%2 == 0 {
			t := left[(s[n-1]+d)/2] + right[(s[n-1]-d)/2]
			if ans < t {
				ans = t
			}
		}
		left[s[i]]++
		right[s[i]]--
	}
	return
}
```

### Rust

> 源码：[2025 Maximum Number of Ways to Partition an Array.rs](./2025%20Maximum%20Number%20of%20Ways%20to%20Partition%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/description/

use std::collections::HashMap;
use std::collections::hash_map::{Entry, OccupiedEntry};

impl Solution {
    fn unwrap_occupied(entry: Entry<i32, u32>) -> OccupiedEntry<i32, u32> {
        match entry {
            Entry::Occupied(entry) => entry,
            Entry::Vacant(_) => unreachable!(),
        }
    }

    pub fn ways_to_partition(nums: Vec<i32>, k: i32) -> i32 {
        let mut right_counts = HashMap::new();
        let mut sum = 0;

        for &num in &nums {
            sum += num;

            match right_counts.entry(sum) {
                Entry::Occupied(entry) => *entry.into_mut() += 1,
                Entry::Vacant(entry) => {
                    entry.insert(1);
                }
            }
        }

        let mut result = if sum % 2 == 0 {
            right_counts.get(&(sum / 2)).copied().unwrap_or(0) - u32::from(sum == 0)
        } else {
            0
        };

        let mut left_counts = HashMap::new();
        let mut left_sum = 0;

        for &num in &nums {
            left_sum += num;

            let right_count = Self::unwrap_occupied(right_counts.entry(left_sum));

            if *right_count.get() == 1 {
                right_count.remove();
            } else {
                *right_count.into_mut() -= 1;
            }

            let diff = k - num;
            let new_sum = sum + diff;

            if new_sum % 2 == 0 {
                let left_half = new_sum / 2;
                let right_half = left_half - diff;
                let mut score = u32::from(left_sum == right_half);

                if let Some(&left_count) = left_counts.get(&left_half) {
                    score += left_count;
                }

                if let Some(&right_count) = right_counts.get(&right_half) {
                    score += right_count;
                }

                result = result.max(score - u32::from(new_sum == 0));
            }

            match left_counts.entry(left_sum) {
                Entry::Occupied(entry) => *entry.into_mut() += 1,
                Entry::Vacant(entry) => {
                    entry.insert(1);
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2025](https://leetcode.cn/problems/maximum-number-of-ways-to-partition-an-array/description/) · [LeetCode #2025](https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/description/)。
