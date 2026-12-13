# [3353. 最小总操作数 (Minimum Total Operations) 🔒](https://leetcode.cn/problems/minimum-total-operations/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-total-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-total-operations/description/) | 源码：[JavaScript](./3353%20Minimum%20Total%20Operations.js) · [Go](./3353%20Minimum%20Total%20Operations.go) · [Rust](./3353%20Minimum%20Total%20Operations.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code><font face="monospace">nums</font></code>，你可以在这个数组上进行&nbsp;<em>任意</em>&nbsp;次操作。</p>

<p>在每次 <strong>操作</strong>&nbsp;中，你可以：</p>

<ul>
	<li>选择这个数组的一个 <strong>前缀</strong>。</li>
	<li>选择一个整数&nbsp;<code><font face="monospace">k</font></code>（可以为负）并且对选中前缀的每一个元素加&nbsp;<code><font face="monospace">k</font></code>。</li>
</ul>

<p>数组的 <strong>前缀</strong> 是一个子数组，从数组的开头开始并延伸到数组内的任何位置。</p>

<p>返回使&nbsp;<code>arr</code>&nbsp;中的所有元素都相等的 <strong>最小</strong>&nbsp;操作数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,4,2]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>操作 1</strong>：选择长度为 2 的前缀&nbsp;<code>[1, 4]</code>&nbsp;并且对其中的所有元素加&nbsp;-2。数组变为&nbsp;<code>[-1, 2, 2]</code>。</li>
	<li><strong>操作 2</strong>：选择长度为 1 的前缀&nbsp;<code>[-1]</code>&nbsp;并且对其中的所有元素加 3。数组变为&nbsp;<code>[2, 2, 2]</code>。</li>
	<li>因此，所需的最小操作数为 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [10,10,10]</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>所有元素已经相等，所以不需要操作。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 一次操作把某个前缀全部改为同一值。目标是把整个数组变成相等，次数尽量少。
>
> 从右往左看，最终值必是 $\textit{nums}[n-1]$；每当相邻两项不同，就必须多一次「把左侧前缀改掉」。
>
> 因此答案等于相邻不相等的对数，一次扫描即可。

我们可以遍历数组，对于每个元素，如果它与前一个元素不相等，那么就需要进行一次操作，最后返回操作的次数即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> An operation rewrites a prefix to a single value. We want the whole array equal with as few operations as possible.
>
> The final value must be $\textit{nums}[n-1]$. Each adjacent mismatch requires one extra prefix rewrite to the left.
>
> Hence the answer is the number of adjacent unequal pairs, counted in one scan.

We can traverse the array, and for each element, if it is not equal to the previous element, we need to perform an operation. Finally, we return the number of operations.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化操作数 ans = 0"]
    A --> B["从下标 i = 1 遍历 nums 到末尾"]
    B --> C{"nums[i] ≠ nums[i - 1]?"}
    C -->|"是"| D["必须改一次左侧前缀，ans 加 1"]
    C -->|"否"| B
    D --> B
    B --> Z(["遍历结束返回最小总操作数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3353 Minimum Total Operations.js](./3353%20Minimum%20Total%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-total-operations/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
    let ans = 0;
    for (let i = 1; i < nums.length; ++i) {
        ans += nums[i] !== nums[i - 1] ? 1 : 0;
    }
    return ans;
};
```

### Go

> 源码：[3353 Minimum Total Operations.go](./3353%20Minimum%20Total%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/minimum-total-operations/description/

func minOperations(nums []int) (ans int) {
	for i, x := range nums[1:] {
		if x != nums[i] {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3353 Minimum Total Operations.rs](./3353%20Minimum%20Total%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-total-operations/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        for i in 1..nums.len() {
            if nums[i] != nums[i - 1] {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3353](https://leetcode.cn/problems/minimum-total-operations/description/) · [LeetCode #3353](https://leetcode.com/problems/minimum-total-operations/description/)。
