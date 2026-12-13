# [3978. 唯一中间元素 (Unique Middle Element)](https://leetcode.cn/problems/unique-middle-element/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-middle-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-middle-element/description/) | 源码：[JavaScript](./3978%20Unique%20Middle%20Element.js) · [Go](./3978%20Unique%20Middle%20Element.go) · [Rust](./3978%20Unique%20Middle%20Element.rs)

## 题目描述

<p>给你一个长度为奇数 <code>n</code> 的整数数组 <code>nums</code> 。</p>

<p>如果 <code>nums</code> 的下标中间元素在数组中&nbsp;<strong>恰好&nbsp;</strong>出现一次，返回 <code>true</code> 。否则返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 的中间元素是 2 ，它恰好出现一次。</p>

<p>因此，答案为 <code>true</code> 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 的中间元素是 2 ，它出现了两次。</p>

<p>因此，答案为 <code>false</code> 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>n</code> 是奇数。</li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 数组长度为奇数，中间下标唯一。判断该值在全数组中是否只出现一次，用 $\textit{count}$ 即可。
>
> $n\le 100$，一次线性统计。

我们取出数组中间下标的元素，统计其在数组中出现的次数，若为 $1$ 则返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The length is odd, so the middle index is unique. The middle value is unique in the whole array iff $\textit{count}$ returns $1$.
>
> $n\le 100$, so one linear tally suffices.

We take the element at the middle index of the array and count how many times it appears. If the count is $1$, return $\textit{true}$; otherwise return $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入奇数长度数组 nums"]) --> A["定位中间元素 target = nums[⌊n/2⌋]"]
    A --> B["遍历数组统计等于 target 的元素个数 cnt"]
    B --> C{"cnt 是否严格等于 1?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3978 Unique Middle Element.js](./3978%20Unique%20Middle%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-middle-element/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function isMiddleElementUnique(nums) {
    let cnt = 0;
    for (const x of nums){
        if (x === nums[nums.length >> 1]) {
            ++cnt;
        }
    }
    return cnt === 1;
}
```

### Go

> 源码：[3978 Unique Middle Element.go](./3978%20Unique%20Middle%20Element.go)

```go
// @desc see:https://leetcode.com/problems/unique-middle-element/description/

func isMiddleElementUnique(nums []int) bool {
	cnt := 0
	for _, x := range nums {
		if x == nums[len(nums)/2] {
			cnt++
		}
	}
	return cnt == 1
}
```

### Rust

> 源码：[3978 Unique Middle Element.rs](./3978%20Unique%20Middle%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-middle-element/description/

impl Solution {
    pub fn is_middle_element_unique(nums: Vec<i32>) -> bool {
        let half = nums.len() / 2;
        let middle = nums[half];

        !(nums[..half].contains(&middle) || nums[half + 1..].contains(&middle))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3978](https://leetcode.cn/problems/unique-middle-element/description/) · [LeetCode #3978](https://leetcode.com/problems/unique-middle-element/description/)。
