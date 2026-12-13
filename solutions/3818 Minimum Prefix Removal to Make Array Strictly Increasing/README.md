# [3818. 移除前缀使数组严格递增 (Minimum Prefix Removal to Make Array Strictly Increasing)](https://leetcode.cn/problems/minimum-prefix-removal-to-make-array-strictly-increasing/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-prefix-removal-to-make-array-strictly-increasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-prefix-removal-to-make-array-strictly-increasing/description/) | 源码：[JavaScript](./3818%20Minimum%20Prefix%20Removal%20to%20Make%20Array%20Strictly%20Increasing.js) · [Go](./3818%20Minimum%20Prefix%20Removal%20to%20Make%20Array%20Strictly%20Increasing.go) · [Rust](./3818%20Minimum%20Prefix%20Removal%20to%20Make%20Array%20Strictly%20Increasing.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你需要从 <code>nums</code> 中<strong>&nbsp;恰好&nbsp;</strong>移除一个前缀（可以为空）。</p>

<p>返回一个整数，表示被移除的前缀的<strong>&nbsp;最小</strong>&nbsp;长度，使得剩余的数组 <strong>严格递增</strong>&nbsp;。</p>

<p>数组的<strong>&nbsp;前缀&nbsp;</strong>是从数组的起始位置开始，一直延伸到任意位置的子数组。</p>

<p>如果一个数组的每个元素都严格大于它的前一个元素（若存在），则称该数组<strong>&nbsp;严格递增</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,-1,2,3,3,4,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>移除前缀 <code>prefix = [1, -1, 2, 3]</code> 后，剩余数组为 <code>[3, 4, 5]</code>，严格递增。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,3,-2,-5]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>移除前缀 <code>prefix = [4, 3, -2]</code> 后，剩余数组为 <code>[-5]</code>，严格递增。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>数组 <code>nums = [1, 2, 3, 4]</code> 已经是严格递增的，因此移除空前缀即可。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup>​​​​​​​</code></li>
</ul>

## 解题思路（中文）

### 方法一：倒序遍历

> **思考**
>
> 必须删去一个前缀（可空）使剩余严格递增，并要前缀尽量短。 $n \le 10^5$，不能枚举每个前缀再检查。
>
> 剩余段必须是原数组的某个后缀，且该后缀本身严格递增。最短前缀对应最长合法后缀。
>
> 从右往左走，遇到第一处 $\textit{nums}[i-1] \ge \textit{nums}[i]$ 即无法再延长，答案为 $i$。
>
> 若一直走到头，则整个数组已递增，答案为 $0$。

我们可以从数组的末尾开始往前遍历，找到第一个不满足严格递增条件的位置 $i$，即满足 $\textit{nums}[i-1] \geq \textit{nums}[i]$ 的位置。此时，移除前缀的最小长度即为 $i$。

如果整个数组都是严格递增的，那么我们不需要移除任何前缀，返回 $0$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Reverse Traversal

> **Thinking**
>
> We must drop a (possibly empty) prefix so the rest is strictly increasing, and the prefix should be as short as possible. $n \le 10^5$ forbids testing every prefix.
>
> The remainder is a suffix that is itself strictly increasing. The shortest prefix is the complement of the longest such suffix.
>
> Walking right to left, the first descent $\textit{nums}[i-1] \ge \textit{nums}[i]$ stops the suffix; the answer is $i$.
>
> If no descent appears, the whole array is increasing and the answer is $0$.

We can traverse the array backwards from the end to find the first position $i$ that does not satisfy the strictly increasing condition, i.e., $\textit{nums}[i-1] \geq \textit{nums}[i]$. At this point, the minimum length of the prefix to remove is $i$.

If the entire array is strictly increasing, we do not need to remove any prefix, so we return $0$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["从末尾 i = n - 1 向左倒序遍历"]
    A --> B{"i 大于 0 且 nums[i-1] ≥ nums[i]?"}
    B -->|"是"| C(["立即返回最短移除前缀长度 i"])
    B -->|"否"| D["i 减一继续向左检查"]
    D --> B
    B -->|"遍历至下标 0"| Z(["数组已严格递增，返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3818 Minimum Prefix Removal to Make Array Strictly Increasing.js](./3818%20Minimum%20Prefix%20Removal%20to%20Make%20Array%20Strictly%20Increasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-prefix-removal-to-make-array-strictly-increasing/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumPrefixLength(nums) {
    for(let i = nums.length - 1; i; --i){
        if (nums[i - 1] >= nums[i]) {
            return i;
        }
    }
    return 0;
}
```

### Go

> 源码：[3818 Minimum Prefix Removal to Make Array Strictly Increasing.go](./3818%20Minimum%20Prefix%20Removal%20to%20Make%20Array%20Strictly%20Increasing.go)

```go
// @desc see:https://leetcode.com/problems/minimum-prefix-removal-to-make-array-strictly-increasing/description/

func minimumPrefixLength(nums []int) int {
	for i := len(nums) - 1; i > 0; i-- {
		if nums[i-1] >= nums[i] {
			return i
		}
	}
	return 0
}
```

### Rust

> 源码：[3818 Minimum Prefix Removal to Make Array Strictly Increasing.rs](./3818%20Minimum%20Prefix%20Removal%20to%20Make%20Array%20Strictly%20Increasing.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-prefix-removal-to-make-array-strictly-increasing/description/

impl Solution {
    pub fn minimum_prefix_length(nums: Vec<i32>) -> i32 {
        let mut iter = nums.iter().copied();

        iter.next_back()
            .and_then(|mut right| {
                iter.rposition(|left| {
                    if left < right {
                        right = left;

                        false
                    } else {
                        true
                    }
                })
            })
            .map_or(0, |i| i as i32 + 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3818](https://leetcode.cn/problems/minimum-prefix-removal-to-make-array-strictly-increasing/description/) · [LeetCode #3818](https://leetcode.com/problems/minimum-prefix-removal-to-make-array-strictly-increasing/description/)。
