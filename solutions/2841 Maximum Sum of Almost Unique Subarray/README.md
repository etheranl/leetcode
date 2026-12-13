# [2841. 几乎唯一子数组的最大和 (Maximum Sum of Almost Unique Subarray)](https://leetcode.cn/problems/maximum-sum-of-almost-unique-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-of-almost-unique-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-of-almost-unique-subarray/description/) | 源码：[JavaScript](./2841%20Maximum%20Sum%20of%20Almost%20Unique%20Subarray.js) · [Go](./2841%20Maximum%20Sum%20of%20Almost%20Unique%20Subarray.go) · [Rust](./2841%20Maximum%20Sum%20of%20Almost%20Unique%20Subarray.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和两个正整数&nbsp;<code>m</code>&nbsp;和&nbsp;<code>k</code>&nbsp;。</p>

<p>请你返回 <code>nums</code>&nbsp;中长度为 <code>k</code>&nbsp;的&nbsp;<strong>几乎唯一</strong>&nbsp;子数组的 <strong>最大和</strong>&nbsp;，如果不存在几乎唯一子数组，请你返回 <code>0</code>&nbsp;。</p>

<p>如果 <code>nums</code>&nbsp;的一个子数组有至少 <code>m</code>&nbsp;个互不相同的元素，我们称它是 <strong>几乎唯一</strong>&nbsp;子数组。</p>

<p>子数组指的是一个数组中一段连续 <strong>非空</strong>&nbsp;的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [2,6,7,3,1,7], m = 3, k = 4
<b>输出：</b>18
<b>解释：</b>总共有 3 个长度为 k = 4 的几乎唯一子数组。分别为 [2, 6, 7, 3] ，[6, 7, 3, 1] 和 [7, 3, 1, 7] 。这些子数组中，和最大的是 [2, 6, 7, 3] ，和为 18 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [5,9,9,2,4,5,4], m = 1, k = 3
<b>输出：</b>23
<b>解释：</b>总共有 5 个长度为 k = 3 的几乎唯一子数组。分别为 [5, 9, 9] ，[9, 9, 2] ，[9, 2, 4] ，[2, 4, 5] 和 [4, 5, 4] 。这些子数组中，和最大的是 [5, 9, 9] ，和为 23 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,1,2,1,2,1], m = 3, k = 3
<b>输出：</b>0
<b>解释：</b>输入数组中不存在长度为 <code>k = 3</code> 的子数组含有至少  <code>m = 3</code> 个互不相同元素的子数组。所以不存在几乎唯一子数组，最大和为 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= m &lt;= k &lt;= nums.length</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口 + 哈希表

> **思考**
>
> 长度为 $k$ 且不同元素不少于 $m$ 的子数组中，要求和最大。固定长度适合滑动窗口：用哈希表维护窗口内频次与元素和，种类数达到 $m$ 时更新答案。

我们可以遍历数组 $\textit{nums}$，维护一个大小为 $k$ 的窗口，用哈希表 $\textit{cnt}$ 统计窗口中每个元素的出现次数，用变量 $s$ 统计窗口中所有元素的和。如果 $\textit{cnt}$ 中不同元素的个数大于等于 $m$，那么我们就更新答案 $\textit{ans} = \max(\textit{ans}, s)$。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(k)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window + Hash Table

> **Thinking**
>
> We want the maximum sum among length-$k$ windows that contain at least $m$ distinct values. A sliding window with a frequency map and a running sum updates the answer whenever the distinct count is large enough.

We can traverse the array $\textit{nums}$, maintain a window of size $k$, use a hash table $\textit{cnt}$ to count the occurrence of each element in the window, and use a variable $s$ to sum all elements in the window. If the number of different elements in $\textit{cnt}$ is greater than or equal to $m$, then we update the answer $\textit{ans} = \max(\textit{ans}, s)$.

After the traversal ends, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(k)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, m, k"]) --> A["前 k 个元素频次入哈希表 cnt，求和 s"]
    A --> B["若 cnt.size ≥ m 则 ans = s，否则 0"]
    B --> C["窗口右移一格，更新进出元素频次与 s"]
    C --> D{"窗口内不同元素数 cnt.size ≥ m?"}
    D -->|"是"| E["更新 ans = max(ans, s)"]
    D -->|"否"| C
    E --> C
    C -->|"遍历结束"| Z(["返回最大和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2841 Maximum Sum of Almost Unique Subarray.js](./2841%20Maximum%20Sum%20of%20Almost%20Unique%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-almost-unique-subarray/description/
 */

/**
 * @param {number[]} nums
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
function maxSum(nums, m, k) {
    const n = nums.length;
    const cnt = new Map();
    let s = 0;
    for(let i = 0; i < k; ++i){
        cnt.set(nums[i], (cnt.get(nums[i]) || 0) + 1);
        s += nums[i];
    }
    let ans = cnt.size >= m ? s : 0;
    for(let i = k; i < n; ++i){
        cnt.set(nums[i], (cnt.get(nums[i]) || 0) + 1);
        cnt.set(nums[i - k], cnt.get(nums[i - k]) - 1);
        if (cnt.get(nums[i - k]) === 0) {
            cnt.delete(nums[i - k]);
        }
        s += nums[i] - nums[i - k];
        if (cnt.size >= m) {
            ans = Math.max(ans, s);
        }
    }
    return ans;
}
```

### Go

> 源码：[2841 Maximum Sum of Almost Unique Subarray.go](./2841%20Maximum%20Sum%20of%20Almost%20Unique%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-of-almost-unique-subarray/description/

func maxSum(nums []int, m int, k int) int64 {
	cnt := map[int]int{}
	var s int64
	for _, x := range nums[:k] {
		cnt[x]++
		s += int64(x)
	}
	var ans int64
	if len(cnt) >= m {
		ans = s
	}
	for i := k; i < len(nums); i++ {
		cnt[nums[i]]++
		cnt[nums[i-k]]--
		if cnt[nums[i-k]] == 0 {
			delete(cnt, nums[i-k])
		}
		s += int64(nums[i]) - int64(nums[i-k])
		if len(cnt) >= m {
			ans = max(ans, s)
		}
	}
	return ans
}
```

### Rust

> 源码：[2841 Maximum Sum of Almost Unique Subarray.rs](./2841%20Maximum%20Sum%20of%20Almost%20Unique%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-of-almost-unique-subarray/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    fn add_num(counts: &mut HashMap<u32, u32>, num: u32) {
        counts.entry(num).and_modify(|count| *count += 1).or_insert(0);
    }

    fn remove_num(counts: &mut HashMap<u32, u32>, num: u32) {
        let Entry::Occupied(entry) = counts.entry(num) else {
            unreachable!()
        };

        if *entry.get() == 0 {
            entry.remove();
        } else {
            *entry.into_mut() -= 1;
        }
    }

    pub fn max_sum(nums: Vec<i32>, m: i32, k: i32) -> i64 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let m = m.cast_unsigned();
        let (left, right) = nums.split_at(k.cast_unsigned() as usize - 1);
        let mut counts = HashMap::new();

        let mut sum = left.iter().fold(0, |sum, &num| {
            Self::add_num(&mut counts, num);

            sum + u64::from(num)
        });

        let mut result = 0;

        nums.iter().zip(right).for_each(|(&old, &new)| {
            Self::add_num(&mut counts, new);
            sum += u64::from(new);

            if counts.len() as u32 >= m {
                result = result.max(sum);
            }

            Self::remove_num(&mut counts, old);
            sum -= u64::from(old);
        });

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2841](https://leetcode.cn/problems/maximum-sum-of-almost-unique-subarray/description/) · [LeetCode #2841](https://leetcode.com/problems/maximum-sum-of-almost-unique-subarray/description/)。
