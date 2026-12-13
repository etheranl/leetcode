# [3151. 特殊数组 I (Special Array I)](https://leetcode.cn/problems/special-array-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/special-array-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/special-array-i/description/) | 源码：[JavaScript](./3151%20Special%20Array%20I.js) · [Go](./3151%20Special%20Array%20I.go) · [Rust](./3151%20Special%20Array%20I.rs)

## 题目描述

<p>如果数组的每一对相邻元素都是两个奇偶性不同的数字，则该数组被认为是一个 <strong>特殊数组</strong>。换句话说，每一对中的元素 <strong>必须</strong> 有一个是偶数，另一个是奇数。</p>

<p>你有一个整数数组 <code>nums</code>。如果 <code>nums</code> 是一个 <strong>特殊数组</strong> ，返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1]</span></p>

<p><strong>输出：</strong><span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>只有一个元素，所以答案为 <code>true</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,1,4]</span></p>

<p><strong>输出：</strong><span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>只有两对相邻元素： <code>(2,1)</code> 和 <code>(1,4)</code>，它们都包含了奇偶性不同的数字，因此答案为 <code>true</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [4,3,1,6]</span></p>

<p><strong>输出：</strong><span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p><code>nums[1]</code> 和 <code>nums[2]</code> 都是奇数。因此答案为 <code>false</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 特殊数组要求相邻元素奇偶性不同。任一相等奇偶即失败，不必看更远的元素。
>
> $n$ 很小，一次相邻比较足够。
>
> 对 `pairwise(nums)` 检查模 $2$ 是否都不同，全部不同则返回真。

我们从左到右遍历数组，对于每一对相邻元素，如果它们的奇偶性相同，那么数组就不是特殊数组，返回 `false`；否则，数组是特殊数组，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> A special array needs adjacent elements of opposite parity. One equal-parity pair already fails.
>
> A single neighbor pass is enough at the given length.
>
> Return whether every adjacent pair differs modulo $2$.

We traverse the array from left to right. For each pair of adjacent elements, if their parity is the same, then the array is not a special array, return `false`; otherwise, the array is a special array, return `true`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["从 i = 1 遍历至末尾"]
    A --> B{"nums[i] 与 nums[i-1] 同奇偶?"}
    B -->|"是"| C(["返回 false"])
    B -->|"否"| D{"是否遍历完?"}
    D -->|"否"| A
    D -->|"是"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3151 Special Array I.js](./3151%20Special%20Array%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/special-array-i/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function isArraySpecial(nums) {
    for(let i = 1; i < nums.length; ++i){
        if (nums[i] % 2 === nums[i - 1] % 2) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[3151 Special Array I.go](./3151%20Special%20Array%20I.go)

```go
// @desc see:https://leetcode.com/problems/special-array-i/description/

func isArraySpecial(nums []int) bool {
	for i, x := range nums[1:] {
		if x%2 == nums[i]%2 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[3151 Special Array I.rs](./3151%20Special%20Array%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/special-array-i/description/

impl Solution {
    pub fn is_array_special(nums: Vec<i32>) -> bool {
        let mut iter = nums.iter().copied();

        iter.next().is_none_or(|mut prev| {
            iter.all(|num| {
                let result = (num ^ prev) & 1 != 0;

                prev = num;

                result
            })
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3151](https://leetcode.cn/problems/special-array-i/description/) · [LeetCode #3151](https://leetcode.com/problems/special-array-i/description/)。
