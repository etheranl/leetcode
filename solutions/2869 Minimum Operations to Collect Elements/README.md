# [2869. 收集元素的最少操作次数 (Minimum Operations to Collect Elements)](https://leetcode.cn/problems/minimum-operations-to-collect-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-collect-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-collect-elements/description/) | 源码：[JavaScript](./2869%20Minimum%20Operations%20to%20Collect%20Elements.js) · [Go](./2869%20Minimum%20Operations%20to%20Collect%20Elements.go) · [Rust](./2869%20Minimum%20Operations%20to%20Collect%20Elements.rs)

## 题目描述

<p>给你一个正整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>一次操作中，你可以将数组的最后一个元素删除，将该元素添加到一个集合中。</p>

<p>请你返回收集元素&nbsp;<code>1, 2, ..., k</code>&nbsp;需要的&nbsp;<strong>最少操作次数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [3,1,5,4,2], k = 2
<b>输出：</b>4
<b>解释：</b>4 次操作后，集合中的元素依次添加了 2 ，4 ，5 和 1 。此时集合中包含元素 1 和 2 ，所以答案为 4 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [3,1,5,4,2], k = 5
<b>输出：</b>5
<b>解释：</b>5 次操作后，集合中的元素依次添加了 2 ，4 ，5 ，1 和 3 。此时集合中包含元素 1 到 5 ，所以答案为 5 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [3,2,5,3,1], k = 3
<b>输出：</b>4
<b>解释：</b>4 次操作后，集合中的元素依次添加了 1 ，3 ，5 和 2 。此时集合中包含元素 1 到 3  ，所以答案为 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= nums.length</code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
	<li>输入保证你可以收集到元素&nbsp;<code>1, 2, ..., k</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：逆序遍历

> **思考**
>
> 每次只能取数组末尾，故最少操作等于从右往左首次集齐 $1..k$ 时所经过的长度。逆序扫描并用布尔数组去重，集齐 $k$ 个不同目标值时返回 $n-i$。

我们可以逆序遍历数组，每次遍历到的元素如果小于等于 $k$，且没有被添加过，就将其添加到集合中，直到集合中包含了元素 $1$ 到 $k$ 为止。

时间复杂度 $O(n)$，空间复杂度 $O(k)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traverse in Reverse Order

> **Thinking**
>
> Each operation takes the current tail, so the answer is the shortest suffix that contains every integer in $1..k$. A reverse scan with a boolean array stops at the first time $k$ distinct targets are collected.

We can traverse the array in reverse order. For each element encountered during the traversal that is less than or equal to $k$ and has not been added to the set yet, we add it to the set until the set contains elements from $1$ to $k$.

The time complexity is $O(n)$, and the space complexity is $O(k)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标上界 k"]) --> A["初始化布尔数组 isAdded[0..k-1] 与 count = 0"]
    A --> B["从数组末尾 i = n - 1 开始逆序扫描"]
    B --> C{"nums[i] ≤ k 且尚未收集?"}
    C -->|"是"| D["标记已收集并使 count 加 1"]
    C -->|"否"| B
    D --> E{"count 等于 k?"}
    E -->|"是"| Z(["返回操作次数 n - i"])
    E -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2869 Minimum Operations to Collect Elements.js](./2869%20Minimum%20Operations%20to%20Collect%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-collect-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minOperations(nums, k) {
    const n = nums.length;
    const isAdded = Array(k).fill(false);
    let count = 0;
    for(let i = n - 1;; --i){
        if (nums[i] > k || isAdded[nums[i] - 1]) {
            continue;
        }
        isAdded[nums[i] - 1] = true;
        ++count;
        if (count === k) {
            return n - i;
        }
    }
}
```

### Go

> 源码：[2869 Minimum Operations to Collect Elements.go](./2869%20Minimum%20Operations%20to%20Collect%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-collect-elements/description/

func minOperations(nums []int, k int) int {
	isAdded := make([]bool, k)
	count := 0
	n := len(nums)
	for i := n - 1; ; i-- {
		if nums[i] > k || isAdded[nums[i]-1] {
			continue
		}
		isAdded[nums[i]-1] = true
		count++
		if count == k {
			return n - i
		}
	}
}
```

### Rust

> 源码：[2869 Minimum Operations to Collect Elements.rs](./2869%20Minimum%20Operations%20to%20Collect%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-collect-elements/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i32 {
        let target = (1 << (k.cast_unsigned() + 1)) - 2;
        let mut state = 0_u64;
        let mut result = 0;

        for &num in nums.iter().rev() {
            state |= 1 << num as u8;
            result += 1;

            if state & target == target {
                break;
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
- 题目来源：[力扣中文 #2869](https://leetcode.cn/problems/minimum-operations-to-collect-elements/description/) · [LeetCode #2869](https://leetcode.com/problems/minimum-operations-to-collect-elements/description/)。
