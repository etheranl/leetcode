# [220. 存在重复元素 III (Contains Duplicate III)](https://leetcode.cn/problems/contains-duplicate-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`桶排序`、`有序集合`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/contains-duplicate-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/contains-duplicate-iii/description/) | 源码：[JavaScript](./220%20Contains%20Duplicate%20III.js) · [Go](./220%20Contains%20Duplicate%20III.go) · [Rust](./220%20Contains%20Duplicate%20III.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数 <code>indexDiff</code> 和 <code>valueDiff</code> 。</p>

<p>找出满足下述条件的下标对 <code>(i, j)</code>：</p>

<ul>
	<li><code>i != j</code>,</li>
	<li><code>abs(i - j) &lt;= indexDiff</code></li>
	<li><code>abs(nums[i] - nums[j]) &lt;= valueDiff</code></li>
</ul>

<p>如果存在，返回 <code>true</code><em> ；</em>否则，返回<em> </em><code>false</code><em> </em>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,1], indexDiff = 3, valueDiff = 0
<strong>输出：</strong>true
<strong>解释：</strong>可以找出 (i, j) = (0, 3) 。
满足下述 3 个条件：
i != j --&gt; 0 != 3
abs(i - j) &lt;= indexDiff --&gt; abs(0 - 3) &lt;= 3
abs(nums[i] - nums[j]) &lt;= valueDiff --&gt; abs(1 - 1) &lt;= 0
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,5,9,1,5,9], indexDiff = 2, valueDiff = 3
<strong>输出：</strong>false
<strong>解释：</strong>尝试所有可能的下标对 (i, j) ，均无法满足这 3 个条件，因此返回 false 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= indexDiff &lt;= nums.length</code></li>
	<li><code>0 &lt;= valueDiff &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口 + 有序集合

> **思考**
>
> 除下标差不超过 $\textit{indexDiff}$ 外，还要求值差不超过 $\textit{valueDiff}$。哈希只能判相等，无法在窗口内找“最接近”的数。
>
> 维护长度为 $\textit{indexDiff}$ 的有序集合：对 $v$ 查找不小于 $v-\textit{valueDiff}$ 的最小元，若它也不超过 $v+\textit{valueDiff}$ 则成功。随后插入 $v$，并删去滑出窗口的元素。

我们维护一个大小为 $k$ 的滑动窗口，窗口中的元素保持有序。

遍历数组 $\textit{nums}$，对于每个元素 $\textit{nums}[i]$，我们在有序集合中查找第一个大于等于 $\textit{nums}[i] - t$ 的元素，如果元素存在，并且该元素小于等于 $\textit{nums}[i] + t$，说明找到了一对符合条件的元素，返回 `true`。否则，我们将 $\textit{nums}[i]$ 插入到有序集合中，并且如果有序集合的大小超过了 $k$，我们需要将最早加入有序集合的元素删除。

时间复杂度 $O(n \log k)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。对于每个元素，我们需要 $O(\log k)$ 的时间来查找有序集合中的元素，一共有 $n$ 个元素，因此总时间复杂度是 $O(n \log k)$。

## Solution Explanation (English)

### Solution 1: Sliding Window + Ordered Set

> **Thinking**
>
> We need a pair whose indices differ by at most $\textit{indexDiff}$ and values by at most $\textit{valueDiff}$. A hash set only tests equality, not nearest neighbors.
>
> Keep an ordered set of the last $\textit{indexDiff}$ values. For $v$, look up the least element $\ge v-\textit{valueDiff}$; if it is also $\le v+\textit{valueDiff}$, we are done. Then insert $v$ and drop the value that leaves the window.

We maintain a sliding window of size $k$, and the elements in the window are kept in order.

We traverse the array $\textit{nums}$. For each element $\textit{nums}[i]$, we look for the first element in the ordered set that is greater than or equal to $\textit{nums}[i] - t$. If the element exists, and this element is less than or equal to $\textit{nums}[i] + t$, it means we have found a pair of elements that meet the conditions, and we return `true`. Otherwise, we insert $\textit{nums}[i]$ into the ordered set, and if the size of the ordered set exceeds $k$, we need to remove the earliest added element from the ordered set.

The time complexity is $O(n \log k)$, where $n$ is the length of the array $\textit{nums}$. For each element, we need $O(\log k)$ time to find the element in the ordered set, and there are $n$ elements in total, so the total time complexity is $O(n \log k)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, indexDiff 与 valueDiff"]) --> A["初始化有序集合维护大小 indexDiff 的滑动窗口"]
    A --> B["遍历元素 v = nums[i]"]
    B --> C["在集合中二分查找 ≥ v - valueDiff 的最小元素 y"]
    C --> D{"y 存在且 y ≤ v + valueDiff ?"}
    D -->|"是"| Z(["返回 true"])
    D -->|"否"| E["将 v 插入有序集合并移除滑出窗口的旧元素"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[220 Contains Duplicate III.js](./220%20Contains%20Duplicate%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/contains-duplicate-iii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} indexDiff
 * @param {number} valueDiff
 * @return {boolean}
 */
var containsNearbyAlmostDuplicate = function (nums, indexDiff, valueDiff) {
  const buckets = new Map(), size = valueDiff + 1;
  for (let i = 0; i < nums.length; i++) {
    const id = Math.floor(nums[i] / size);
    if (buckets.has(id)) return true;
    if (buckets.has(id - 1) && nums[i] - buckets.get(id - 1) <= valueDiff) return true;
    if (buckets.has(id + 1) && buckets.get(id + 1) - nums[i] <= valueDiff) return true;
    buckets.set(id, nums[i]);
    if (i >= indexDiff) buckets.delete(Math.floor(nums[i - indexDiff] / size));
  }
  return false;
};
```

### Go

> 源码：[220 Contains Duplicate III.go](./220%20Contains%20Duplicate%20III.go)

```go
// @desc see:https://leetcode.com/problems/contains-duplicate-iii/description/

func containsNearbyAlmostDuplicate(nums []int, k int, t int) bool {
	n := len(nums)
	left, right := 0, 0
	rbt := redblacktree.NewWithIntComparator()
	for right < n {
		cur := nums[right]
		right++
		if p, ok := rbt.Floor(cur); ok && cur-p.Key.(int) <= t {
			return true
		}
		if p, ok := rbt.Ceiling(cur); ok && p.Key.(int)-cur <= t {
			return true
		}
		rbt.Put(cur, struct{}{})
		if right-left > k {
			rbt.Remove(nums[left])
			left++
		}
	}
	return false
}
```

### Rust

> 源码：[220 Contains Duplicate III.rs](./220%20Contains%20Duplicate%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/contains-duplicate-iii/description/

use std::collections::HashMap;

impl Solution {
    fn i32_to_u32(value: i32) -> u32 {
        u32::from_le_bytes(value.wrapping_sub(i32::MIN).to_le_bytes())
    }

    pub fn contains_nearby_almost_duplicate(nums: Vec<i32>, k: i32, t: i32) -> bool {
        let k = k.cast_unsigned();
        let t = t.cast_unsigned();
        let bucket_size = t + 1;
        let split = nums.len().min((k + 1) as _);
        let mut visited = HashMap::with_capacity(split);
        let (left, right) = nums.split_at(split);

        for num in left.iter().copied().map(Self::i32_to_u32) {
            let bucket = num / bucket_size;

            if visited.insert(num / bucket_size, num).is_some() {
                return true;
            }

            if let Some(j) = bucket.checked_sub(1)
                && let Some(&value) = visited.get(&j)
                && num - value <= t
            {
                return true;
            }

            if let Some(j) = bucket.checked_add(1)
                && let Some(&value) = visited.get(&j)
                && value - num <= t
            {
                return true;
            }
        }

        for (i, num) in right.iter().copied().map(Self::i32_to_u32).enumerate() {
            visited.remove(&(Self::i32_to_u32(nums[i]) / bucket_size));

            let bucket = num / bucket_size;

            if visited.insert(bucket, num).is_some() {
                return true;
            }

            if let Some(j) = bucket.checked_sub(1)
                && let Some(&value) = visited.get(&j)
                && num - value <= t
            {
                return true;
            }

            if let Some(j) = bucket.checked_add(1)
                && let Some(&value) = visited.get(&j)
                && value - num <= t
            {
                return true;
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #220](https://leetcode.cn/problems/contains-duplicate-iii/description/) · [LeetCode #220](https://leetcode.com/problems/contains-duplicate-iii/description/)。
