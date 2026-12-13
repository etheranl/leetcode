# [2826. 将三个组排序 (Sorting Three Groups)](https://leetcode.cn/problems/sorting-three-groups/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/sorting-three-groups/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sorting-three-groups/description/) | 源码：[JavaScript](./2826%20Sorting%20Three%20Groups.js) · [Go](./2826%20Sorting%20Three%20Groups.go) · [Rust](./2826%20Sorting%20Three%20Groups.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;。<code>nums</code>&nbsp;的每个元素是 1，2 或 3。在每次操作中，你可以删除&nbsp;<code>nums</code>&nbsp;中的一个元素。返回使 nums 成为 <strong>非递减</strong>&nbsp;顺序所需操作数的 <strong>最小值</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [2,1,3,2,1]
<b>输出：</b>3
<b>解释：</b>
其中一个最优方案是删除 nums[0]，nums[2] 和 nums[3]。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,3,2,1,3,3]
<b>输出：</b>2
<b>解释：</b>
其中一个最优方案是删除 nums[1] 和 nums[2]。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [2,2,2,2,3,3]
<b>输出：</b>0
<b>解释：</b>
nums 已是非递减顺序的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 3</code></li>
</ul>

<p><strong>进阶：</strong>你可以使用&nbsp;<code>O(n)</code>&nbsp;时间复杂度以内的算法解决吗？</p>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 美丽数组是值域为 $\{1,2,3\}$ 的非降序列，每次可将一个数改成另一值。若枚举每个位置的最终值，需保证从左到右不降。 $f[j]$ 表示当前前缀末项变为 $j+1$ 的最少操作，转移只从不超过 $j$ 的前一状态而来，并滚动保存三态。

我们定义 $f[i][j]$ 表示将前 $i$ 个数变成美丽数组，并且第 $i$ 个数变成 $j+1$ 的最少操作次数。那么答案就是 $\min(f[n][0], f[n][1], f[n][2])$。

我们可以枚举第 $i$ 个数变成 $j+1$ 的所有情况，然后取最小值。这里我们可以用滚动数组优化空间复杂度。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A beautiful array is nondecreasing over $\{1,2,3\}$. Assigning a final value to each position must keep the sequence nondecreasing. $f[j]$ is the minimum cost for the current prefix to end with $j+1$, taking a previous state at most $j$, and only three states are kept.

We define $f[i][j]$ as the minimum number of operations to turn the first $i$ numbers into a beautiful array, and the $i$th number is changed to $j+1$. The answer is $\min(f[n][0], f[n][1], f[n][2])$.

We can enumerate all cases where the $i$th number is changed to $j+1$, and then take the minimum value. Here, we can use a rolling array to optimize the space complexity.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入值域 1~3 数组 nums"]) --> A["初始化三态代价 f = [0, 0, 0]"]
    A --> B["遍历元素 x"]
    B --> C["枚举当前位置目标组 j ∈ [0, 2]"]
    C --> D["g[j] = min(f[0..j]) + (x ≠ j+1 ? 1 : 0)"]
    D --> E["令 f = g 继续下一元素"]
    E --> B
    B -->|"遍历结束"| Z(["返回 min(f[0], f[1], f[2])"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2826 Sorting Three Groups.js](./2826%20Sorting%20Three%20Groups.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sorting-three-groups/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumOperations(nums) {
    let f = new Array(3).fill(0);
    for (const x of nums){
        const g = new Array(3).fill(0);
        if (x === 1) {
            g[0] = f[0];
            g[1] = Math.min(f[0], f[1]) + 1;
            g[2] = Math.min(f[0], Math.min(f[1], f[2])) + 1;
        } else if (x === 2) {
            g[0] = f[0] + 1;
            g[1] = Math.min(f[0], f[1]);
            g[2] = Math.min(f[0], Math.min(f[1], f[2])) + 1;
        } else {
            g[0] = f[0] + 1;
            g[1] = Math.min(f[0], f[1]) + 1;
            g[2] = Math.min(f[0], Math.min(f[1], f[2]));
        }
        f = g;
    }
    return Math.min(...f);
}
```

### Go

> 源码：[2826 Sorting Three Groups.go](./2826%20Sorting%20Three%20Groups.go)

```go
// @desc see:https://leetcode.com/problems/sorting-three-groups/description/

func minimumOperations(nums []int) int {
	f := make([]int, 3)
	for _, x := range nums {
		g := make([]int, 3)
		if x == 1 {
			g[0] = f[0]
			g[1] = min(f[0], f[1]) + 1
			g[2] = min(f[0], min(f[1], f[2])) + 1
		} else if x == 2 {
			g[0] = f[0] + 1
			g[1] = min(f[0], f[1])
			g[2] = min(f[0], min(f[1], f[2])) + 1
		} else {
			g[0] = f[0] + 1
			g[1] = min(f[0], f[1]) + 1
			g[2] = min(f[0], min(f[1], f[2]))
		}
		f = g
	}
	return min(f[0], min(f[1], f[2]))
}
```

### Rust

> 源码：[2826 Sorting Three Groups.rs](./2826%20Sorting%20Three%20Groups.rs)

```rust
// @desc see:https://leetcode.com/problems/sorting-three-groups/description/

impl Solution {
    pub fn minimum_operations(nums: Vec<i32>) -> i32 {
        let mut max_length_1 = 0;
        let mut max_length_2 = 0;
        let mut max_length_3 = 0;
        let n = nums.len() as u32;

        for num in nums {
            match num {
                1 => max_length_1 += 1,
                2 => max_length_2 = u32::max(max_length_1, max_length_2) + 1,
                _ => max_length_3 = u32::max(u32::max(max_length_1, max_length_2), max_length_3) + 1,
            }
        }

        let max_length = u32::max(u32::max(max_length_1, max_length_2), max_length_3);

        (n - max_length) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2826](https://leetcode.cn/problems/sorting-three-groups/description/) · [LeetCode #2826](https://leetcode.com/problems/sorting-three-groups/description/)。
