# [213. 打家劫舍 II (House Robber II)](https://leetcode.cn/problems/house-robber-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/house-robber-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/house-robber-ii/description/) | 源码：[JavaScript](./213%20House%20Robber%20II.js) · [Go](./213%20House%20Robber%20II.go) · [Rust](./213%20House%20Robber%20II.rs)

## 题目描述

<p>你是一个专业的小偷，计划偷窃沿街的房屋，每间房内都藏有一定的现金。这个地方所有的房屋都 <strong>围成一圈</strong> ，这意味着第一个房屋和最后一个房屋是紧挨着的。同时，相邻的房屋装有相互连通的防盗系统，<strong>如果两间相邻的房屋在同一晚上被小偷闯入，系统会自动报警</strong> 。</p>

<p>给定一个代表每个房屋存放金额的非负整数数组，计算你 <strong>在不触动警报装置的情况下</strong> ，今晚能够偷窃到的最高金额。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,2]
<strong>输出：</strong>3
<strong>解释：</strong>你不能先偷窃 1 号房屋（金额 = 2），然后偷窃 3 号房屋（金额 = 2）, 因为他们是相邻的。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,1]
<strong>输出：</strong>4
<strong>解释：</strong>你可以先偷窃 1 号房屋（金额 = 1），然后偷窃 3 号房屋（金额 = 3）。
&nbsp;    偷窃到的最高金额 = 1 + 3 = 4 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 房屋围成环，第一间与最后一间相邻，不能同时偷，线性打家劫舍不能直接套用。
>
> 为此拆成两段：不偷第一间、或不偷最后一间，分别做线性 DP，再取较大者；仅一间时直接返回该值。

环状排列意味着第一个房屋和最后一个房屋中最多只能选择一个偷窃，因此可以把此环状排列房间问题约化为两个单排排列房屋子问题。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Houses form a circle, so the first and last cannot both be robbed, and the linear recurrence does not apply directly.
>
> We split into two linear instances—drop the first house, or drop the last—and take the better of the two. A single house is returned as-is.

The circular arrangement means that at most one of the first and last houses can be chosen for theft, so this circular arrangement problem can be reduced to two single-row house problems.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入环形房屋金额 nums"]) --> A{"数组长度等于 1 ?"}
    A -->|"是"| Z(["直接返回 nums[0]"])
    A -->|"否"| B["拆为不偷首屋 [1..n-1] 与不偷尾屋 [0..n-2]"]
    B --> C["各自滚动 DP: cur = max(cur, prev + nums[i])"]
    C --> D["取两段线性 DP 结果的较大值"]
    D --> E(["返回最大偷窃金额"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[213 House Robber II.js](./213%20House%20Robber%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/house-robber-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function (nums) {
  if (nums.length === 1) return nums[0];
  const robRange = (lo, hi) => {
    let prev = 0, cur = 0;
    for (let i = lo; i <= hi; i++) [prev, cur] = [cur, Math.max(cur, prev + nums[i])];
    return cur;
  };
  return Math.max(robRange(0, nums.length - 2), robRange(1, nums.length - 1));
};
```

### Go

> 源码：[213 House Robber II.go](./213%20House%20Robber%20II.go)

```go
// @desc see:https://leetcode.com/problems/house-robber-ii/description/

func rob(nums []int) int {
	n := len(nums)
	if n == 1 {
		return nums[0]
	}
	return max(robRange(nums, 0, n-2), robRange(nums, 1, n-1))
}

func robRange(nums []int, l, r int) int {
	f, g := 0, 0
	for _, x := range nums[l : r+1] {
		f, g = max(f, g), f+x
	}
	return max(f, g)
}
```

### Rust

> 源码：[213 House Robber II.rs](./213%20House%20Robber%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/house-robber-ii/description/

impl Solution {
    pub fn rob(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        if n == 1 {
            return nums[0];
        }
        let rob_range = |l, r| {
            let mut f = [0, 0];
            for i in l..r {
                f = [f[0].max(f[1]), f[0] + nums[i]];
            }
            f[0].max(f[1])
        };
        rob_range(0, n - 1).max(rob_range(1, n))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #213](https://leetcode.cn/problems/house-robber-ii/description/) · [LeetCode #213](https://leetcode.com/problems/house-robber-ii/description/)。
