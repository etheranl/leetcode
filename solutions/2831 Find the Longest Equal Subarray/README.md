# [2831. 找出最长等值子数组 (Find the Longest Equal Subarray)](https://leetcode.cn/problems/find-the-longest-equal-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-longest-equal-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-longest-equal-subarray/description/) | 源码：[JavaScript](./2831%20Find%20the%20Longest%20Equal%20Subarray.js) · [Go](./2831%20Find%20the%20Longest%20Equal%20Subarray.go) · [Rust](./2831%20Find%20the%20Longest%20Equal%20Subarray.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 和一个整数 <code>k</code> 。</p>

<p>如果子数组中所有元素都相等，则认为子数组是一个 <strong>等值子数组</strong> 。注意，空数组是 <strong>等值子数组</strong> 。</p>

<p>从 <code>nums</code> 中删除最多 <code>k</code> 个元素后，返回可能的最长等值子数组的长度。</p>

<p><strong>子数组</strong> 是数组中一个连续且可能为空的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,2,3,1,3], k = 3
<strong>输出：</strong>3
<strong>解释：</strong>最优的方案是删除下标 2 和下标 4 的元素。
删除后，nums 等于 [1, 3, 3, 3] 。
最长等值子数组从 i = 1 开始到 j = 3 结束，长度等于 3 。
可以证明无法创建更长的等值子数组。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,2,2,1,1], k = 2
<strong>输出：</strong>4
<strong>解释：</strong>最优的方案是删除下标 2 和下标 3 的元素。 
删除后，nums 等于 [1, 1, 1, 1] 。 
数组自身就是等值子数组，长度等于 4 。 
可以证明无法创建更长的等值子数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= nums.length</code></li>
	<li><code>0 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 双指针

> **思考**
>
> 等值子数组允许删除至多 $k$ 个其它元素。窗口内「非众数」个数超过 $k$ 时即不合法。用哈希表维护频次并记录窗口内最大频次 $mx$，当 $r-l+1-mx>k$ 时右移左端；最终 $mx$ 即为最长等值长度。

我们用双指针维护一个单调变长的窗口，用哈希表维护窗口中每个元素出现的次数。

窗口中的所有元素个数减去窗口中出现次数最多的元素个数，就是窗口中需要删除的元素个数。

每一次，我们将右指针指向的元素加入窗口，然后更新哈希表，同时更新窗口中出现次数最多的元素个数。当窗口中需要删除的元素个数超过了 $k$ 时，我们就移动一次左指针，然后更新哈希表。

遍历结束后，返回出现次数最多的元素个数即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Two Pointers

> **Thinking**
>
> An equal subarray may delete at most $k$ other values. A window is illegal once the count of non-majority elements exceeds $k$. A frequency map tracks the peak count $mx$; shrink from the left when $r-l+1-mx>k$. The answer is that peak.

We use two pointers to maintain a monotonically variable length window, and a hash table to maintain the number of occurrences of each element in the window.

The number of all elements in the window minus the number of the most frequently occurring element in the window is the number of elements that need to be deleted from the window.

Each time, we add the element pointed to by the right pointer to the window, then update the hash table, and also update the number of the most frequently occurring element in the window. When the number of elements that need to be deleted from the window exceeds $k$, we move the left pointer once, and then update the hash table.

After the traversal, return the number of the most frequently occurring element.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与最大删除数 k"]) --> A["初始化频次表 cnt，左端 l = 0，众数频次 mx = 0"]
    A --> B["右指针 r 遍历数组，cnt[nums[r]] 加 1"]
    B --> C["更新窗口历史最大频次 mx = max(mx, cnt[nums[r]])"]
    C --> D{"窗口长 r - l + 1 - mx 大于 k?"}
    D -->|"是"| E["cnt[nums[l]] 减 1 且左指针 l 右移一位"]
    D -->|"否"| B
    E --> B
    B -->|"遍历结束"| Z(["返回 mx"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2831 Find the Longest Equal Subarray.js](./2831%20Find%20the%20Longest%20Equal%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-longest-equal-subarray/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function longestEqualSubarray(nums, k) {
    const cnt = new Map();
    let mx = 0;
    let l = 0;
    for(let r = 0; r < nums.length; ++r){
        cnt.set(nums[r], (cnt.get(nums[r]) ?? 0) + 1);
        mx = Math.max(mx, cnt.get(nums[r]));
        if (r - l + 1 - mx > k) {
            cnt.set(nums[l], cnt.get(nums[l]) - 1);
            ++l;
        }
    }
    return mx;
}
```

### Go

> 源码：[2831 Find the Longest Equal Subarray.go](./2831%20Find%20the%20Longest%20Equal%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/find-the-longest-equal-subarray/description/

func longestEqualSubarray(nums []int, k int) int {
	cnt := map[int]int{}
	mx, l := 0, 0
	for r, x := range nums {
		cnt[x]++
		mx = max(mx, cnt[x])
		if r-l+1-mx > k {
			cnt[nums[l]]--
			l++
		}
	}
	return mx
}
```

### Rust

> 源码：[2831 Find the Longest Equal Subarray.rs](./2831%20Find%20the%20Longest%20Equal%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-longest-equal-subarray/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_equal_subarray(nums: Vec<i32>, k: i32) -> i32 {
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut mx = 0;
        let mut l = 0;
        for (r, &x) in nums.iter().enumerate() {
            let e = cnt.entry(x).or_insert(0);
            *e += 1;
            mx = mx.max(*e);
            if (r - l + 1) as i32 - mx > k {
                *cnt.get_mut(&nums[l]).unwrap() -= 1;
                l += 1;
            }
        }
        mx
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2831](https://leetcode.cn/problems/find-the-longest-equal-subarray/description/) · [LeetCode #2831](https://leetcode.com/problems/find-the-longest-equal-subarray/description/)。
