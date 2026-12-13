# [2461. 长度为 K 子数组中的最大和 (Maximum Sum of Distinct Subarrays With Length K)](https://leetcode.cn/problems/maximum-sum-of-distinct-subarrays-with-length-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-of-distinct-subarrays-with-length-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/description/) | 源码：[JavaScript](./2461%20Maximum%20Sum%20of%20Distinct%20Subarrays%20With%20Length%20K.js) · [Go](./2461%20Maximum%20Sum%20of%20Distinct%20Subarrays%20With%20Length%20K.go) · [Rust](./2461%20Maximum%20Sum%20of%20Distinct%20Subarrays%20With%20Length%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> 。请你从 <code>nums</code> 中满足下述条件的全部子数组中找出最大子数组和：</p>

<ul>
	<li>子数组的长度是 <code>k</code>，且</li>
	<li>子数组中的所有元素 <strong>各不相同 。</strong></li>
</ul>

<p>返回满足题面要求的最大子数组和。如果不存在子数组满足这些条件，返回 <code>0</code> 。</p>

<p><strong>子数组</strong> 是数组中一段连续非空的元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,5,4,2,9,9,9], k = 3
<strong>输出：</strong>15
<strong>解释：</strong>nums 中长度为 3 的子数组是：
- [1,5,4] 满足全部条件，和为 10 。
- [5,4,2] 满足全部条件，和为 11 。
- [4,2,9] 满足全部条件，和为 15 。
- [2,9,9] 不满足全部条件，因为元素 9 出现重复。
- [9,9,9] 不满足全部条件，因为元素 9 出现重复。
因为 15 是满足全部条件的所有子数组中的最大子数组和，所以返回 15 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [4,4,4], k = 3
<strong>输出：</strong>0
<strong>解释：</strong>nums 中长度为 3 的子数组是：
- [4,4,4] 不满足全部条件，因为元素 4 出现重复。
因为不存在满足全部条件的子数组，所以返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口 + 哈希表

> **思考**
>
> 定长 $k$ 且元素互异的子数组最大和， $n \le 10^5$。滑动窗口维护和与频次表：窗口内不同元素个数等于 $k$ 时更新答案。右端纳入、左端弹出，弹出后次数为 $0$ 则删键。

我们维护一个长度为 $k$ 的滑动窗口，用哈希表 $\textit{cnt}$ 记录窗口中每个数字出现的次数，用变量 $s$ 记录窗口中所有数字的和。每次滑动窗口，如果窗口中的数字都不重复，那么更新答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window + Hash Table

> **Thinking**
>
> Maximum sum of a length-$k$ window with distinct values, $n\le 10^5$. Slide a window of sum and frequencies; when the map size equals $k$, update the answer. Drop a key when its count hits zero.

We maintain a sliding window of length $k$, use a hash table $\textit{cnt}$ to record the count of each number in the window, and use a variable $s$ to record the sum of all numbers in the window. Each time we slide the window, if all numbers in the window are unique, we update the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与窗口长度 k"]) --> A["初始化哈希表 cnt 与前 k 个元素和 s"]
    A --> B{"cnt.size 等于 k?"}
    B -->|"是"| C["用 s 更新最大和 ans"]
    B -->|"否"| D["向右滑动窗口：纳入新元素、弹出左端"]
    C --> D
    D --> E["左端计数归零时从 cnt 中删除该键"]
    E -->|"未到末尾"| B
    E -->|"遍历结束"| Z(["返回最大子数组和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2461 Maximum Sum of Distinct Subarrays With Length K.js](./2461%20Maximum%20Sum%20of%20Distinct%20Subarrays%20With%20Length%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximumSubarraySum(nums, k) {
    const n = nums.length;
    const cnt = new Map();
    let s = 0;
    for(let i = 0; i < k; ++i){
        cnt.set(nums[i], (cnt.get(nums[i]) ?? 0) + 1);
        s += nums[i];
    }
    let ans = cnt.size === k ? s : 0;
    for(let i = k; i < n; ++i){
        cnt.set(nums[i], (cnt.get(nums[i]) ?? 0) + 1);
        cnt.set(nums[i - k], cnt.get(nums[i - k]) - 1);
        if (cnt.get(nums[i - k]) === 0) {
            cnt.delete(nums[i - k]);
        }
        s += nums[i] - nums[i - k];
        if (cnt.size === k) {
            ans = Math.max(ans, s);
        }
    }
    return ans;
}
```

### Go

> 源码：[2461 Maximum Sum of Distinct Subarrays With Length K.go](./2461%20Maximum%20Sum%20of%20Distinct%20Subarrays%20With%20Length%20K.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/description/

func maximumSubarraySum(nums []int, k int) (ans int64) {
	n := len(nums)
	cnt := map[int]int64{}
	var s int64
	for _, x := range nums[:k] {
		cnt[x]++
		s += int64(x)
	}
	if len(cnt) == k {
		ans = s
	}
	for i := k; i < n; i++ {
		cnt[nums[i]]++
		cnt[nums[i-k]]--
		if cnt[nums[i-k]] == 0 {
			delete(cnt, nums[i-k])
		}
		s += int64(nums[i] - nums[i-k])
		if len(cnt) == k && ans < s {
			ans = s
		}
	}
	return
}
```

### Rust

> 源码：[2461 Maximum Sum of Distinct Subarrays With Length K.rs](./2461%20Maximum%20Sum%20of%20Distinct%20Subarrays%20With%20Length%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

struct Counter {
    counts: HashMap<u32, u32>,
    sum: u64,
}

impl Counter {
    fn add(&mut self, value: u32) {
        match self.counts.entry(value) {
            Entry::Occupied(occupied_entry) => *occupied_entry.into_mut() += 1,
            Entry::Vacant(vacant_entry) => {
                vacant_entry.insert(1);
            }
        }

        self.sum += u64::from(value);
    }

    fn remove(&mut self, value: u32) {
        match self.counts.entry(value) {
            Entry::Occupied(occupied_entry) => {
                if *occupied_entry.get() == 1 {
                    occupied_entry.remove();
                } else {
                    *occupied_entry.into_mut() -= 1;
                }
            }
            Entry::Vacant(_) => unreachable!(),
        }

        self.sum -= u64::from(value);
    }
}

impl Solution {
    pub fn maximum_subarray_sum(nums: Vec<i32>, k: i32) -> i64 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let k = k as usize;

        let mut counter = Counter {
            counts: HashMap::with_capacity(k),
            sum: 0,
        };

        let (left, right) = nums.split_at(k - 1);

        for &value in left {
            counter.add(value);
        }

        let mut result = 0;

        nums.iter().zip(right).for_each(|(&old, &new)| {
            counter.add(new);

            if counter.counts.len() == k {
                result = result.max(counter.sum);
            }

            counter.remove(old);
        });

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2461](https://leetcode.cn/problems/maximum-sum-of-distinct-subarrays-with-length-k/description/) · [LeetCode #2461](https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/description/)。
