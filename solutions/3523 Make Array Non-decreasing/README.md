# [3523. 非递减数组的最大长度 (Make Array Non-decreasing)](https://leetcode.cn/problems/make-array-non-decreasing/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/make-array-non-decreasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-array-non-decreasing/description/) | 源码：[JavaScript](./3523%20Make%20Array%20Non-decreasing.js) · [Go](./3523%20Make%20Array%20Non-decreasing.go) · [Rust](./3523%20Make%20Array%20Non-decreasing.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。在一次操作中，你可以选择一个子数组，并将其替换为一个等于该子数组&nbsp;<strong>最大值&nbsp;</strong>的单个元素。</p>

<p>返回经过零次或多次操作后，数组仍为&nbsp;<strong>非递减&nbsp;</strong>的情况下，数组&nbsp;<strong>可能的最大长度</strong>。</p>

<p><strong>子数组&nbsp;</strong>是数组中一个连续、<b>非空&nbsp;</b>的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,2,5,3,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>实现最大长度的一种方法是：</p>

<ol>
	<li>将子数组 <code>nums[1..2] = [2, 5]</code> 替换为 <code>5</code> → <code>[4, 5, 3, 5]</code>。</li>
	<li>将子数组 <code>nums[2..3] = [3, 5]</code> 替换为 <code>5</code> → <code>[4, 5, 5]</code>。</li>
</ol>

<p>最终数组 <code>[4, 5, 5]</code> 是非递减的，长度为 <font face="monospace">3。</font></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>无需任何操作，因为数组 <code>[1,2,3]</code> 已经是非递减的。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 2 * 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 一次操作把子数组缩成其最大值，最终序列是原数组从左到右的一条不降链。 $n \le 2 \cdot 10^5$，不能搜索所有缩法。
>
> 贪心保留每个不小于当前最大值的元素并更新最大值，能留下的个数即最大长度：被跳过的元素都可并入右侧某个更大（或相等）的段。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An operation collapses a subarray to its maximum, so the final sequence is a non-decreasing chain taken from left to right. $n \le 2 \cdot 10^5$ forbids searching every collapse.
>
> Keep every value that is at least the running maximum and update that maximum. Skipped values can merge into a later larger (or equal) segment, so the number kept is optimal.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化保留长度 ans = 0 与最大值 mx = 0"]
    A --> B["从左向右遍历元素 x"]
    B --> C{"x ≥ mx?"}
    C -->|"是"| D["ans 加 1 并更新 mx = x"]
    C -->|"否"| E["跳过 x 并入后续更大段"]
    D --> F{"是否遍历完数组?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回非递减最大长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3523 Make Array Non-decreasing.js](./3523%20Make%20Array%20Non-decreasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-array-non-decreasing/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumPossibleSize(nums) {
    let [ans, mx] = [
        0,
        0
    ];
    for (const x of nums){
        if (mx <= x) {
            ++ans;
            mx = x;
        }
    }
    return ans;
}
```

### Go

> 源码：[3523 Make Array Non-decreasing.go](./3523%20Make%20Array%20Non-decreasing.go)

```go
// @desc see:https://leetcode.com/problems/make-array-non-decreasing/description/

func maximumPossibleSize(nums []int) int {
	ans, mx := 0, 0
	for _, x := range nums {
		if mx <= x {
			ans++
			mx = x
		}
	}
	return ans
}
```

### Rust

> 源码：[3523 Make Array Non-decreasing.rs](./3523%20Make%20Array%20Non-decreasing.rs)

```rust
// @desc see:https://leetcode.com/problems/make-array-non-decreasing/description/

impl Solution {
    pub fn maximum_possible_size(nums: Vec<i32>) -> i32 {
        let mut prev = 0;
        let mut result = 0;

        for num in nums {
            let num = num.cast_unsigned();

            if num >= prev {
                prev = num;
                result += 1;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3523](https://leetcode.cn/problems/make-array-non-decreasing/description/) · [LeetCode #3523](https://leetcode.com/problems/make-array-non-decreasing/description/)。
