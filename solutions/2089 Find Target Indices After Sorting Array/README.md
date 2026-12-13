# [2089. 找出数组排序后的目标下标 (Find Target Indices After Sorting Array)](https://leetcode.cn/problems/find-target-indices-after-sorting-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-target-indices-after-sorting-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-target-indices-after-sorting-array/description/) | 源码：[JavaScript](./2089%20Find%20Target%20Indices%20After%20Sorting%20Array.js) · [Go](./2089%20Find%20Target%20Indices%20After%20Sorting%20Array.go) · [Rust](./2089%20Find%20Target%20Indices%20After%20Sorting%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 以及一个目标元素 <code>target</code> 。</p>

<p><strong>目标下标</strong> 是一个满足&nbsp;<code>nums[i] == target</code> 的下标 <code>i</code> 。</p>

<p>将 <code>nums</code> 按 <strong>非递减</strong> 顺序排序后，返回由 <code>nums</code> 中目标下标组成的列表。如果不存在目标下标，返回一个 <strong>空</strong> 列表。返回的列表必须按 <strong>递增</strong> 顺序排列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,5,2,3], target = 2
<strong>输出：</strong>[1,2]
<strong>解释：</strong>排序后，nums 变为 [1,<em><strong>2</strong></em>,<em><strong>2</strong></em>,3,5] 。
满足 nums[i] == 2 的下标是 1 和 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,5,2,3], target = 3
<strong>输出：</strong>[3]
<strong>解释：</strong>排序后，nums 变为 [1,2,2,<em><strong>3</strong></em>,5] 。
满足 nums[i] == 3 的下标是 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,5,2,3], target = 5
<strong>输出：</strong>[4]
<strong>解释：</strong>排序后，nums 变为 [1,2,2,3,<em><strong>5</strong></em>] 。
满足 nums[i] == 5 的下标是 4 。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,5,2,3], target = 4
<strong>输出：</strong>[]
<strong>解释：</strong>nums 中不含值为 4 的元素。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i], target &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> $n \le 100$，排序后收集等于 $\textit{target}$ 的下标。下标已按升序产生。
>
> 若需线性时间，也可数更小值个数与相等个数，再生成区间；当前实现直接排序。

将数组 `nums` 排序后，遍历数组，找出所有等于 $\textit{target}$ 的元素的下标，将其加入结果数组中。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> With $n \le 100$, sort and collect indices equal to $\textit{target}$; they already appear in increasing order.
>
> A linear count of smaller/equal values could build the same range; the code simply sorts.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 target"]) --> A["将 nums 升序排序"]
    A --> B["顺序遍历排序后的元素 nums[i]"]
    B --> C{"nums[i] == target?"}
    C -->|"是"| D["将下标 i 加入结果数组 ans"]
    C -->|"否"| B
    D --> B
    B -->|"遍历结束"| Z(["返回目标下标列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2089 Find Target Indices After Sorting Array.js](./2089%20Find%20Target%20Indices%20After%20Sorting%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-target-indices-after-sorting-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function targetIndices(nums, target) {
    nums.sort((a, b)=>a - b);
    let ans = [];
    for(let i = 0; i < nums.length; ++i){
        if (nums[i] == target) {
            ans.push(i);
        }
    }
    return ans;
}
```

### Go

> 源码：[2089 Find Target Indices After Sorting Array.go](./2089%20Find%20Target%20Indices%20After%20Sorting%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-target-indices-after-sorting-array/description/

func targetIndices(nums []int, target int) (ans []int) {
	sort.Ints(nums)
	for i, v := range nums {
		if v == target {
			ans = append(ans, i)
		}
	}
	return
}
```

### Rust

> 源码：[2089 Find Target Indices After Sorting Array.rs](./2089%20Find%20Target%20Indices%20After%20Sorting%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-target-indices-after-sorting-array/description/

use std::cmp::Ordering;

impl Solution {
    pub fn target_indices(nums: Vec<i32>, target: i32) -> Vec<i32> {
        let mut less = 0;
        let mut equal = 0;

        for num in nums {
            match num.cmp(&target) {
                Ordering::Less => less += 1,
                Ordering::Equal => equal += 1,
                Ordering::Greater => {}
            }
        }

        (less..less + equal).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2089](https://leetcode.cn/problems/find-target-indices-after-sorting-array/description/) · [LeetCode #2089](https://leetcode.com/problems/find-target-indices-after-sorting-array/description/)。
