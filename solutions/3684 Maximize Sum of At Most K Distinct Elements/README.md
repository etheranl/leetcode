# [3684. 至多 K 个不同元素的最大和 (Maximize Sum of At Most K Distinct Elements)](https://leetcode.cn/problems/maximize-sum-of-at-most-k-distinct-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-sum-of-at-most-k-distinct-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-sum-of-at-most-k-distinct-elements/description/) | 源码：[JavaScript](./3684%20Maximize%20Sum%20of%20At%20Most%20K%20Distinct%20Elements.js) · [Go](./3684%20Maximize%20Sum%20of%20At%20Most%20K%20Distinct%20Elements.go) · [Rust](./3684%20Maximize%20Sum%20of%20At%20Most%20K%20Distinct%20Elements.rs)

## 题目描述

<p>给你一个&nbsp;<strong>正整数&nbsp;</strong>数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>从 <code>nums</code> 中选择最多 <code>k</code> 个元素，使它们的和最大化。但是，所选的数字必须 <strong>互不相同</strong>&nbsp;。</p>

<p>返回一个包含所选数字的数组，数组中的元素按<strong>&nbsp;严格递减&nbsp;</strong>顺序排序。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [84,93,100,77,90], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">[100,93,90]</span></p>

<p><strong>解释：</strong></p>

<p>最大和为 283，可以通过选择 93、100 和 90 实现。将它们按严格递减顺序排列，得到 <code>[100, 93, 90]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [84,93,100,77,93], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">[100,93,84]</span></p>

<p><strong>解释：</strong></p>

<p>最大和为 277，可以通过选择 84、93 和 100 实现。将它们按严格递减顺序排列，得到 <code>[100, 93, 84]</code>。不能选择 93、100 和另一个 93，因为所选数字必须互不相同。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1,2,2,2], k = 6</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1]</span></p>

<p><strong>解释：</strong></p>

<p>最大和为 3，可以通过选择 1 和 2 实现。将它们按严格递减顺序排列，得到 <code>[2, 1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 从数组选至多 $k$ 个互不相同的数，按严格递减输出。应优先选最大的若干个不同值。
>
> 排序后从右往左扫，跳过与后一个相同的值，依次收入答案，取满 $k$ 个停止。
>
> 从大到小保证递减，去重保证互异。

我们先对数组 $\textit{nums}$ 进行排序，然后从后向前遍历，选择最大的 $k$ 个不同的元素。由于我们需要严格递减的顺序，因此在选择时需要跳过重复的元素。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为 $\textit{nums}$ 数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Pick at most $k$ distinct values and emit them in strictly decreasing order. The largest distinct values are optimal.
>
> Sort, scan from the right, skip a value equal to its neighbor, and collect until $k$ values are taken.
>
> Right-to-left order is decreasing; skipping duplicates keeps them distinct.

We first sort the array $\textit{nums}$, then iterate from the end to the beginning, selecting the largest $k$ distinct elements. Since we require a strictly decreasing order, we skip duplicate elements during selection.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the $\textit{nums}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 k"]) --> A["将 nums 升序排序并初始化结果 ans"]
    A --> B["从尾部 i = n - 1 倒序遍历"]
    B --> C{"当前元素与后一元素相等?"}
    C -->|"是"| D["跳过重复值"]
    C -->|"否"| E["加入 ans 并令 k 减一"]
    D --> F{"k 等于 0 或遍历完?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回递减结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3684 Maximize Sum of At Most K Distinct Elements.js](./3684%20Maximize%20Sum%20of%20At%20Most%20K%20Distinct%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-sum-of-at-most-k-distinct-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function maxKDistinct(nums, k) {
    nums.sort((a, b)=>a - b);
    const ans = [];
    const n = nums.length;
    for(let i = n - 1; ~i; --i){
        if (i + 1 < n && nums[i] === nums[i + 1]) {
            continue;
        }
        ans.push(nums[i]);
        if (--k === 0) {
            break;
        }
    }
    return ans;
}
```

### Go

> 源码：[3684 Maximize Sum of At Most K Distinct Elements.go](./3684%20Maximize%20Sum%20of%20At%20Most%20K%20Distinct%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/maximize-sum-of-at-most-k-distinct-elements/description/

func maxKDistinct(nums []int, k int) (ans []int) {
	slices.Sort(nums)
	n := len(nums)
	for i := n - 1; i >= 0; i-- {
		if i+1 < n && nums[i] == nums[i+1] {
			continue
		}
		ans = append(ans, nums[i])
		if k--; k == 0 {
			break
		}
	}
	return
}
```

### Rust

> 源码：[3684 Maximize Sum of At Most K Distinct Elements.rs](./3684%20Maximize%20Sum%20of%20At%20Most%20K%20Distinct%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-sum-of-at-most-k-distinct-elements/description/

use std::collections::HashSet;

impl Solution {
    pub fn max_k_distinct(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let mut nums = nums;
        let k = k.cast_unsigned() as usize;
        let set = nums.iter().copied().collect::<HashSet<_>>();

        nums.clear();
        nums.extend(set);

        let compare = |lhs: &_, rhs: &_| i32::cmp(rhs, lhs);

        if k < nums.len() {
            nums.select_nth_unstable_by(k, compare);
            nums.truncate(k);
        }

        nums.sort_unstable_by(compare);

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3684](https://leetcode.cn/problems/maximize-sum-of-at-most-k-distinct-elements/description/) · [LeetCode #3684](https://leetcode.com/problems/maximize-sum-of-at-most-k-distinct-elements/description/)。
