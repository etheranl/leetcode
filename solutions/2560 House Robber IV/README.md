# [2560. 打家劫舍 IV (House Robber IV)](https://leetcode.cn/problems/house-robber-iv/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/house-robber-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/house-robber-iv/description/) | 源码：[JavaScript](./2560%20House%20Robber%20IV.js) · [Go](./2560%20House%20Robber%20IV.go) · [Rust](./2560%20House%20Robber%20IV.rs)

## 题目描述

<p>沿街有一排连续的房屋。每间房屋内都藏有一定的现金。现在有一位小偷计划从这些房屋中窃取现金。</p>

<p>由于相邻的房屋装有相互连通的防盗系统，所以小偷 <strong>不会窃取相邻的房屋</strong> 。</p>

<p>小偷的 <strong>窃取能力</strong> 定义为他在窃取过程中能从单间房屋中窃取的 <strong>最大金额</strong> 。</p>

<p>给你一个整数数组 <code>nums</code> 表示每间房屋存放的现金金额。形式上，从左起第 <code>i</code> 间房屋中放有 <code>nums[i]</code> 美元。</p>

<p>另给你一个整数&nbsp;<code>k</code> ，表示窃贼将会窃取的 <strong>最少</strong> 房屋数。小偷总能窃取至少 <code>k</code> 间房屋。</p>

<p>返回小偷的 <strong>最小</strong> 窃取能力。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,5,9], k = 2
<strong>输出：</strong>5
<strong>解释：</strong>
小偷窃取至少 2 间房屋，共有 3 种方式：
- 窃取下标 0 和 2 处的房屋，窃取能力为 max(nums[0], nums[2]) = 5 。
- 窃取下标 0 和 3 处的房屋，窃取能力为 max(nums[0], nums[3]) = 9 。
- 窃取下标 1 和 3 处的房屋，窃取能力为 max(nums[1], nums[3]) = 9 。
因此，返回 min(5, 9, 9) = 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,7,9,3,1], k = 2
<strong>输出：</strong>2
<strong>解释：</strong>共有 7 种窃取方式。窃取能力最小的情况所对应的方式是窃取下标 0 和 4 处的房屋。返回 max(nums[0], nums[4]) = 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= (nums.length + 1)/2</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + 贪心

> **思考**
>
> 能力定义为所偷房屋金额的最大值，房屋不能相邻，要偷至少 $k$ 间并最小化该能力。枚举子集在 $n\le 10^5$ 下不可行。
>
> 能力 $x$ 越大越容易凑满 $k$ 间，故对 $x$ 二分。检验时从左到右贪心：金额不超过 $x$ 且与上一间不相邻就偷，能偷满 $k$ 则 $x$ 可行。 $\textit{bisect\_left}$ 给出最小可行能力。

题目求的是窃贼的最小窃取能力，我们可以二分枚举窃贼的窃取能力，对于枚举的能力 $x$，我们可以通过贪心的方式判断窃贼是否能够窃取至少 $k$ 间房屋，具体地，我们从左到右遍历数组，对于当前遍历到的房屋 $i$，如果 $\textit{nums}[i] \leq x$ 且 $i$ 与上一个窃取的房屋的下标之差大于 $1$，则窃贼可以窃取房屋 $i$，否则窃贼不能窃取房屋 $i$。累计窃取的房屋数，如果窃取的房屋数大于等于 $k$，则说明窃贼可以窃取至少 $k$ 间房屋，此时窃贼的窃取能力 $x$ 可能是最小的，否则窃贼的窃取能力 $x$ 不是最小的。

时间复杂度 $O(n \log m)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums}$ 的长度和数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Binary Search + Greedy

> **Thinking**
>
> Capability is the maximum value among robbed houses; houses cannot be adjacent, at least $k$ must be robbed, and that maximum should be minimized. Subset search fails at $n\le 10^5$.
>
> Larger $x$ only makes the quota easier, so binary-search $x$. When checking, rob left to right whenever the value is $\le x$ and the previous pick is not adjacent. Filling $k$ houses witnesses feasibility; $\textit{bisect\_left}$ returns the smallest such $x$.

The problem is asking for the minimum stealing ability of the thief. We can use binary search to enumerate the stealing ability of the thief. For the enumerated ability $x$, we can use a greedy approach to determine whether the thief can steal at least $k$ houses. Specifically, we traverse the array from left to right. For the current house $i$ we are traversing, if $\textit{nums}[i] \leq x$ and the difference between the index of $i$ and the last stolen house is greater than $1$, then the thief can steal house $i$. Otherwise, the thief cannot steal house $i$. We accumulate the number of stolen houses. If the number of stolen houses is greater than or equal to $k$, it means that the thief can steal at least $k$ houses, and at this time, the stealing ability $x$ of the thief might be the minimum. Otherwise, the stealing ability $x$ of the thief is not the minimum.

The time complexity is $O(n \log m)$, and the space complexity is $O(1)$, where $n$ and $m$ are the length of the array $\textit{nums}$ and the maximum value in the array $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入房屋金额 nums 与至少窃取数 k"]) --> A["确定二分范围：下界 1，上界 max(nums)"]
    A --> B["取中点能力值 mid，从左向右贪心检验"]
    B --> C["若 nums[i] ≤ mid 且不与上间相邻则窃取并计数"]
    C --> D{"总窃取间数 ≥ k?"}
    D -->|"是"| E["mid 可行，尝试更小能力 right = mid"]
    D -->|"否"| F["mid 过小，抬高下界 left = mid + 1"]
    E --> G{"left 小于 right?"}
    F --> G
    G -->|"是"| B
    G -->|"否"| Z(["返回最小可行窃取能力 left"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2560 House Robber IV.js](./2560%20House%20Robber%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/house-robber-iv/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minCapability(nums, k) {
    const f = (mx)=>{
        let cnt = 0;
        let j = -2;
        for(let i = 0; i < nums.length; ++i){
            if (nums[i] <= mx && i - j > 1) {
                ++cnt;
                j = i;
            }
        }
        return cnt >= k;
    };
    let left = 1;
    let right = Math.max(...nums);
    while(left < right){
        const mid = left + right >> 1;
        if (f(mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}
```

### Go

> 源码：[2560 House Robber IV.go](./2560%20House%20Robber%20IV.go)

```go
// @desc see:https://leetcode.com/problems/house-robber-iv/description/

func minCapability(nums []int, k int) int {
	return sort.Search(1e9+1, func(x int) bool {
		cnt, j := 0, -2
		for i, v := range nums {
			if v > x || i == j+1 {
				continue
			}
			cnt++
			j = i
		}
		return cnt >= k
	})
}
```

### Rust

> 源码：[2560 House Robber IV.rs](./2560%20House%20Robber%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/house-robber-iv/description/

impl Solution {
    fn check(nums: &[u32], mut k: u32, capacity: u32) -> bool {
        let mut selected = false;

        nums.iter().any(|&num| {
            selected = num <= capacity && !selected;
            k -= u32::from(selected);

            k == 0
        })
    }

    pub fn min_capability(nums: Vec<i32>, k: i32) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let k = k.cast_unsigned();
        let mut left = nums.iter().fold(u32::MAX, |min, &x| min.min(x));
        let mut right = nums.iter().fold(0, |min, &x| min.max(x));

        while left < right {
            let middle = u32::midpoint(left, right);

            if Self::check(&nums, k, middle) {
                right = middle;
            } else {
                left = middle + 1;
            }
        }

        left as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2560](https://leetcode.cn/problems/house-robber-iv/description/) · [LeetCode #2560](https://leetcode.com/problems/house-robber-iv/description/)。
