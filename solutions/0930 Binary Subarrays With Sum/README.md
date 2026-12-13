# [930. 和相同的二元子数组 (Binary Subarrays With Sum)](https://leetcode.cn/problems/binary-subarrays-with-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-subarrays-with-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-subarrays-with-sum/description/) | 源码：[JavaScript](./930%20Binary%20Subarrays%20With%20Sum.js) · [Go](./930%20Binary%20Subarrays%20With%20Sum.go) · [Rust](./930%20Binary%20Subarrays%20With%20Sum.rs)

## 题目描述

<p>给你一个二元数组 <code>nums</code> ，和一个整数 <code>goal</code> ，请你统计并返回有多少个和为 <code>goal</code> 的<strong> 非空</strong> 子数组。</p>

<p><strong>子数组</strong> 是数组的一段连续部分。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,0,1,0,1], goal = 2
<strong>输出：</strong>4
<strong>解释：</strong>
有 4 个满足题目要求的子数组：[1,0,1]、[1,0,1,0]、[0,1,0,1]、[1,0,1]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,0,0,0,0], goal = 0
<strong>输出：</strong>15
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 3 * 10<sup>4</sup></code></li>
	<li><code>nums[i]</code> 不是 <code>0</code> 就是 <code>1</code></li>
	<li><code>0 <= goal <= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：数组或哈希表 + 前缀和

> **思考**
>
> 求元素为 $0/1$ 的数组中和为 $\textit{goal}$ 的子数组个数。 $n$ 较大，不能枚举区间。前缀和 $s$ 出现时，左端满足 $s-\textit{goal}$ 的前缀个数即为以当前为右端的答案。用计数表维护前缀出现次数，初始 $\textit{cnt}[0]=1$。

我们可以用数组或哈希表 $\textit{cnt}$ 记录每个前缀和出现的次数，其中 $\textit{cnt}[i]$ 表示前缀和为 $i$ 的子数组个数。初始时 $\textit{cnt}[0] = 1$。

接下来我们遍历数组 `nums`，用变量 $s$ 维护当前的前缀和，对于每个 $s$，我们可以计算出 $s - \textit{goal}$ 出现的次数，即为以当前位置结尾的满足条件的子数组个数，累加到答案中。然后我们将 $s$ 的计数值加 $1$。

最终的答案即为满足条件的子数组个数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count subarrays of a $0/1$ array whose sum is $\textit{goal}$. $n$ is large, so enumerating intervals is too slow. When the prefix sum is $s$, the number of earlier prefixes equal to $s-\textit{goal}$ is the number of good subarrays ending here. A counter of prefix frequencies, starting at $\textit{cnt}[0]=1$, answers each step in $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 数组 nums 与 goal"]) --> A["初始化计数表 cnt[0]=1, 前缀和 s=0"]
    A --> B["遍历元素 v 累加 s += v"]
    B --> C{"s ≥ goal?"}
    C -->|"是"| D["ans 累加 cnt[s - goal]"]
    C -->|"否"| E["跳过累加"]
    D --> F["记录当前前缀和 cnt[s]++"]
    E --> F
    F --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[930 Binary Subarrays With Sum.js](./930%20Binary%20Subarrays%20With%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-subarrays-with-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} goal
 * @return {number}
 */
var numSubarraysWithSum = function (nums, goal) {
    const cnt = new Array(nums.length + 1).fill(0);
    cnt[0] = 1;
    let ans = 0;
    let s = 0;
    for (const v of nums) {
        s += v;
        if (s >= goal) {
            ans += cnt[s - goal];
        }
        ++cnt[s];
    }
    return ans;
};
```

### Go

> 源码：[930 Binary Subarrays With Sum.go](./930%20Binary%20Subarrays%20With%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/binary-subarrays-with-sum/description/

func numSubarraysWithSum(nums []int, goal int) (ans int) {
	cnt := map[int]int{0: 1}
	s := 0
	for _, v := range nums {
		s += v
		ans += cnt[s-goal]
		cnt[s]++
	}
	return
}
```

### Rust

> 源码：[930 Binary Subarrays With Sum.rs](./930%20Binary%20Subarrays%20With%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-subarrays-with-sum/description/

use std::collections::VecDeque;

impl Solution {
    pub fn num_subarrays_with_sum(nums: Vec<i32>, goal: i32) -> i32 {
        let goal = goal.cast_unsigned() as usize;
        let mut queue = VecDeque::with_capacity(goal);
        let mut iter = (0_u32..).zip(nums);

        while queue.len() < goal {
            loop {
                if let Some((i, num)) = iter.next() {
                    if num != 0 {
                        queue.push_back(i);

                        break;
                    }
                } else {
                    return 0;
                }
            }
        }

        if let Some(&leading_zeros) = queue.front() {
            let mut factor = leading_zeros + 1;
            let mut result = factor;

            for (i, num) in iter {
                if num != 0 {
                    let removed = queue.pop_front().unwrap();

                    queue.push_back(i);

                    factor = *queue.front().unwrap() - removed;
                }

                result += factor;
            }

            result as _
        } else {
            let mut result = 0;
            let mut prev_1 = u32::MAX;

            for (i, num) in iter {
                if num == 0 {
                    result += i.wrapping_sub(prev_1);
                } else {
                    prev_1 = i;
                }
            }

            result as _
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #930](https://leetcode.cn/problems/binary-subarrays-with-sum/description/) · [LeetCode #930](https://leetcode.com/problems/binary-subarrays-with-sum/description/)。
