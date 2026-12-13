# [2104. 子数组范围和 (Sum of Subarray Ranges)](https://leetcode.cn/problems/sum-of-subarray-ranges/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-subarray-ranges/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-subarray-ranges/description/) | 源码：[JavaScript](./2104%20Sum%20of%20Subarray%20Ranges.js) · [Go](./2104%20Sum%20of%20Subarray%20Ranges.go) · [Rust](./2104%20Sum%20of%20Subarray%20Ranges.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。<code>nums</code> 中，子数组的 <strong>范围</strong> 是子数组中最大元素和最小元素的差值。</p>

<p>返回 <code>nums</code> 中 <strong>所有</strong> 子数组范围的 <strong>和</strong> <em>。</em></p>

<p>子数组是数组中一个连续 <strong>非空</strong> 的元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>4
<strong>解释：</strong>nums 的 6 个子数组如下所示：
[1]，范围 = 最大 - 最小 = 1 - 1 = 0 
[2]，范围 = 2 - 2 = 0
[3]，范围 = 3 - 3 = 0
[1,2]，范围 = 2 - 1 = 1
[2,3]，范围 = 3 - 2 = 1
[1,2,3]，范围 = 3 - 1 = 2
所有范围的和是 0 + 0 + 0 + 1 + 1 + 2 = 4</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,3]
<strong>输出：</strong>4
<strong>解释：</strong>nums 的 6 个子数组如下所示：
[1]，范围 = 最大 - 最小 = 1 - 1 = 0
[3]，范围 = 3 - 3 = 0
[3]，范围 = 3 - 3 = 0
[1,3]，范围 = 3 - 1 = 2
[3,3]，范围 = 3 - 3 = 0
[1,3,3]，范围 = 3 - 1 = 2
所有范围的和是 0 + 0 + 0 + 2 + 0 + 2 = 4
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,-2,-3,4,1]
<strong>输出：</strong>59
<strong>解释：</strong>nums 中所有子数组范围的和是 59
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以设计一种时间复杂度为 <code>O(n)</code> 的解决方案吗？</p>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 子数组极差之和等于每个子数组最大值减最小值之和。 $n\le 1000$，枚举左右端点并在扩展时维护当前区间的最大、最小值，时间为 $O(n^2)$，足以通过。
>
> 无需对每个区间重新扫描：固定左端 $i$ 后向右推进 $j$，只需用新元素更新 $mi$、 $mx$ 并累加差值。
>
> 因此双重循环即可得到全部极差之和。

循环遍历 $i$，作为子数组的起始位置。对于每个 $i$，遍历每个 $j$ 作为子数组的终止位置，此过程中不断求解子数组的最大值、最小值，然后累加差值到结果 `ans` 中。

最后返回 `ans` 即可。

时间复杂度 $O(n^2)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The sum of ranges is the sum of $\max-\min$ over every subarray. With $n\le 1000$, enumerating endpoints while maintaining the current max and min is $O(n^2)$ and acceptable.
>
> The inner scan need not restart: after fixing left index $i$, extending $j$ only updates $mi$ and $mx$ and adds their difference.
>
> A double loop therefore accumulates every range.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums, 初始化 res = 0"]) --> A["外层枚举左端 i = 0 到 n - 2, 置 min = max = nums[i]"]
    A --> B["内层右移右端 j = i + 1 到 n - 1"]
    B --> C["更新区间 min 与 max, 累加 res += max - min"]
    C --> D{"j 遍历结束?"}
    D -->|"否"| B
    D -->|"是"| E{"所有左端 i 枚举完毕?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回子数组范围和 res"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2104 Sum of Subarray Ranges.js](./2104%20Sum%20of%20Subarray%20Ranges.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-subarray-ranges/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function subArrayRanges(nums) {
    const n = nums.length;
    let res = 0;
    for(let i = 0; i < n - 1; i++){
        let min = nums[i];
        let max = nums[i];
        for(let j = i + 1; j < n; j++){
            min = Math.min(min, nums[j]);
            max = Math.max(max, nums[j]);
            res += max - min;
        }
    }
    return res;
}
```

### Go

> 源码：[2104 Sum of Subarray Ranges.go](./2104%20Sum%20of%20Subarray%20Ranges.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-subarray-ranges/description/

func subArrayRanges(nums []int) int64 {
	var ans int64
	n := len(nums)
	for i := 0; i < n-1; i++ {
		mi, mx := nums[i], nums[i]
		for j := i + 1; j < n; j++ {
			mi = min(mi, nums[j])
			mx = max(mx, nums[j])
			ans += (int64)(mx - mi)
		}
	}
	return ans
}
```

### Rust

> 源码：[2104 Sum of Subarray Ranges.rs](./2104%20Sum%20of%20Subarray%20Ranges.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-subarray-ranges/description/

impl Solution {
    pub fn sub_array_ranges(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut res: i64 = 0;
        for i in 1..n {
            let mut min = nums[i - 1];
            let mut max = nums[i - 1];
            for j in i..n {
                min = min.min(nums[j]);
                max = max.max(nums[j]);
                res += (max - min) as i64;
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2104](https://leetcode.cn/problems/sum-of-subarray-ranges/description/) · [LeetCode #2104](https://leetcode.com/problems/sum-of-subarray-ranges/description/)。
