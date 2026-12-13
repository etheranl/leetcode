# [2289. 使数组按非递减顺序排列 (Steps to Make Array Non-decreasing)](https://leetcode.cn/problems/steps-to-make-array-non-decreasing/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`链表`、`动态规划`、`单调栈`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/steps-to-make-array-non-decreasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/steps-to-make-array-non-decreasing/description/) | 源码：[JavaScript](./2289%20Steps%20to%20Make%20Array%20Non-decreasing.js) · [Go](./2289%20Steps%20to%20Make%20Array%20Non-decreasing.go) · [Rust](./2289%20Steps%20to%20Make%20Array%20Non-decreasing.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。在一步操作中，移除所有满足&nbsp;<code>nums[i - 1] &gt; nums[i]</code> 的 <code>nums[i]</code> ，其中 <code>0 &lt; i &lt; nums.length</code> 。</p>

<p>重复执行步骤，直到 <code>nums</code> 变为 <strong>非递减</strong> 数组，返回所需执行的操作数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,3,4,4,7,3,6,11,8,5,11]
<strong>输出：</strong>3
<strong>解释：</strong>执行下述几个步骤：
- 步骤 1 ：[5,<em><strong>3</strong></em>,4,4,7,<em><strong>3</strong></em>,6,11,<em><strong>8</strong></em>,<em><strong>5</strong></em>,11] 变为 [5,4,4,7,6,11,11]
- 步骤 2 ：[5,<em><strong>4</strong></em>,4,7,<em><strong>6</strong></em>,11,11] 变为 [5,4,7,11,11]
- 步骤 3 ：[5,<em><strong>4</strong></em>,7,11,11] 变为 [5,7,11,11]
[5,7,11,11] 是一个非递减数组，因此，返回 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,5,7,7,13]
<strong>输出：</strong>0
<strong>解释：</strong>nums 已经是一个非递减数组，因此，返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 每一轮同时删掉所有「左边相邻且严格更大」的元素，问多少轮后数组非递减。 $n \le 10^5$，不能真的一轮轮模拟。一个元素被删掉的时刻，取决于它右边连续上升段被左侧更大值「吃掉」需要的步数。
>
> 从右往左维护单调栈：栈中是尚未被当前值消灭的下标。弹出时， $dp[i] = \max(dp[i]+1, dp[\textit{stk}.\textit{top}])$，表示 $i$ 要多一轮才能轮到更远的那个。答案是 $dp$ 的最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each round deletes every element that is strictly smaller than its left neighbor; we want the number of rounds. $n \le 10^5$ forbids simulating rounds. The deletion time of an index is determined by how long a decreasing suffix to its right takes to be absorbed by a larger left value.
>
> A stack from the right holds indices not yet eaten. Popping updates $dp[i] = \max(dp[i]+1, dp[\textit{top}])$. The answer is $\max(dp)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化单调递减栈（存值与消除步数）"]
    A --> B["从左向右遍历元素 x"]
    B --> C{"栈顶元素 ≤ x?"}
    C -->|"是"| D["弹栈并用栈顶步数更新 max_step"]
    D --> C
    C -->|"否"| E["若栈非空令 step = max_step + 1 否则 0"]
    E --> F["更新全局最大步数并将 (x, step) 入栈"]
    F --> B
    B -->|"遍历结束"| Z(["返回总操作步数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2289 Steps to Make Array Non-decreasing.js](./2289%20Steps%20to%20Make%20Array%20Non-decreasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/steps-to-make-array-non-decreasing/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function totalSteps(nums) {
    let ans = 0;
    let stack = [];
    for (let num of nums){
        let max = 0;
        while(stack.length && stack[0][0] <= num){
            max = Math.max(stack[0][1], max);
            stack.shift();
        }
        if (stack.length) max++;
        ans = Math.max(max, ans);
        stack.unshift([
            num,
            max
        ]);
    }
    return ans;
}
```

### Go

> 源码：[2289 Steps to Make Array Non-decreasing.go](./2289%20Steps%20to%20Make%20Array%20Non-decreasing.go)

```go
// @desc see:https://leetcode.com/problems/steps-to-make-array-non-decreasing/description/

func totalSteps(nums []int) int {
	stk := []int{}
	ans, n := 0, len(nums)
	dp := make([]int, n)
	for i := n - 1; i >= 0; i-- {
		for len(stk) > 0 && nums[i] > nums[stk[len(stk)-1]] {
			dp[i] = max(dp[i]+1, dp[stk[len(stk)-1]])
			stk = stk[:len(stk)-1]
			ans = max(ans, dp[i])
		}
		stk = append(stk, i)
	}
	return ans
}
```

### Rust

> 源码：[2289 Steps to Make Array Non-decreasing.rs](./2289%20Steps%20to%20Make%20Array%20Non-decreasing.rs)

```rust
// @desc see:https://leetcode.com/problems/steps-to-make-array-non-decreasing/description/

impl Solution {
    pub fn total_steps(nums: Vec<i32>) -> i32 {
        let mut stack = Vec::new();
        let mut top = (0_u32, 0_u32);
        let mut result = 0;

        for num in nums {
            let num = num.cast_unsigned();
            let mut max_steps = 0;

            loop {
                if num < top.0 {
                    stack.push(top);
                    top = (num, max_steps + 1);
                    result = result.max(top.1);

                    break;
                }

                max_steps = max_steps.max(top.1);

                if let Some(new_top) = stack.pop() {
                    top = new_top;
                } else {
                    top.0 = num;

                    break;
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
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2289](https://leetcode.cn/problems/steps-to-make-array-non-decreasing/description/) · [LeetCode #2289](https://leetcode.com/problems/steps-to-make-array-non-decreasing/description/)。
