# [3914. 使数组非递减需要的最小累计值 (Minimum Operations to Make Array Non Decreasing)](https://leetcode.cn/problems/minimum-operations-to-make-array-non-decreasing/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-array-non-decreasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/description/) | 源码：[JavaScript](./3914%20Minimum%20Operations%20to%20Make%20Array%20Non%20Decreasing.js) · [Go](./3914%20Minimum%20Operations%20to%20Make%20Array%20Non%20Decreasing.go) · [Rust](./3914%20Minimum%20Operations%20to%20Make%20Array%20Non%20Decreasing.rs)

## 题目描述

<p data-end="140" data-start="88">给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>一次操作中，你可以选择任意一个<strong>&nbsp;子数组</strong> <code>nums[l..r]</code>，并将该&nbsp;<strong>子数组&nbsp;</strong>中的每个元素都增加 <code>x</code>，其中 <code>x</code> 可以是任意<strong>正</strong>整数。</p>

<p>返回使数组变为<strong>&nbsp;非递减&nbsp;</strong>所需的所有操作中，所选 <code>x</code> 的值之和可能达到的&nbsp;<strong>最小值</strong>。</p>

<p>如果对于所有 <code>0 &lt;= i &lt; n - 1</code>，都有 <code>nums[i] &lt;= nums[i + 1]</code>，则称数组是&nbsp;<strong>非递减&nbsp;</strong>的。</p>

<p><strong>子数组</strong>&nbsp;是数组中一个连续<b>、&nbsp;非空</b> 的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,3,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>一种最优操作方案为：</p>

<ul>
	<li>选择子数组 <code>[2..3]</code>，并增加 <code>x = 1</code>，得到 <code>[3, 3, 3, 2]</code></li>
	<li>选择子数组 <code>[3..3]</code>，并增加 <code>x = 1</code>，得到 <code>[3, 3, 3, 3]</code></li>
</ul>

<p>数组变为非递减，所选 <code>x</code> 的总和为 <code>1 + 1 = 2</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>一种最优操作方案为：</p>

<ul>
	<li>选择子数组 <code>[1..3]</code>，并增加 <code>x = 4</code>，得到 <code>[5, 5, 6, 7]</code></li>
</ul>

<p>数组变为非递减，所选 <code>x</code> 的总和为 <code>4</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 每次只允许把某个元素加一，使数组非降。从左到右若出现下降，后面的元素必须至少抬到前一个的高度，且抬高不会影响更左侧已满足的关系。
>
> 因此对每一对相邻元素 $(a,b)$，若 $a>b$，贡献恰为 $a-b$，否则为 $0$。把这些局部差额求和即为最少操作次数。
>
> $n\le 10^5$，一次线性扫描即可。

我们可以从左到右遍历数组，统计每对相邻元素之间的差值。如果当前元素比前一个元素小，那么我们需要增加当前元素，使其至少和前一个元素相等。增加的值就是前一个元素与当前元素的差值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Each operation increments one entry by one. Walking left to right, a descent forces the later value up to the previous height, and that lift cannot break any already-satisfied prefix.
>
> Hence each adjacent pair $(a,b)$ contributes $\max(a-b,0)$. The sum of these local gaps is the minimum number of increments.
>
> With $n\le 10^5$ a single linear scan suffices.

We can traverse the array from left to right and calculate the difference between each pair of adjacent elements. If the current element is smaller than the previous one, we need to increase the current element so that it is at least equal to the previous element. The amount to increase is the difference between the previous element and the current element.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化累计操作数 ans = 0"]
    A --> B["从下标 i = 1 向右遍历相邻对 (nums[i-1], nums[i])"]
    B --> C{"nums[i - 1] 大于 nums[i]?"}
    C -->|"是"| D["累加必须填补的差额 nums[i - 1] - nums[i]"]
    C -->|"否"| E["已满足非降，增加 0"]
    D --> B
    E --> B
    B -->|"扫描完毕"| Z(["返回最小累计增加值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3914 Minimum Operations to Make Array Non Decreasing.js](./3914%20Minimum%20Operations%20to%20Make%20Array%20Non%20Decreasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    let ans = 0;
    for(let i = 1; i < nums.length; ++i){
        ans += Math.max(nums[i - 1] - nums[i], 0);
    }
    return ans;
}
```

### Go

> 源码：[3914 Minimum Operations to Make Array Non Decreasing.go](./3914%20Minimum%20Operations%20to%20Make%20Array%20Non%20Decreasing.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/description/

func minOperations(nums []int) (ans int64) {
	for i := 1; i < len(nums); i++ {
		ans += max(int64(nums[i-1]-nums[i]), 0)
	}
	return
}
```

### Rust

> 源码：[3914 Minimum Operations to Make Array Non Decreasing.rs](./3914%20Minimum%20Operations%20to%20Make%20Array%20Non%20Decreasing.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i64 {
        let mut ans = 0_i64;
        for w in nums.windows(2) {
            ans += (w[0] as i64 - w[1] as i64).max(0);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3914](https://leetcode.cn/problems/minimum-operations-to-make-array-non-decreasing/description/) · [LeetCode #3914](https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/description/)。
