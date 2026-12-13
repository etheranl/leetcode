# [217. 存在重复元素 (Contains Duplicate)](https://leetcode.cn/problems/contains-duplicate/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/contains-duplicate/description/) · [LeetCode 英文题面](https://leetcode.com/problems/contains-duplicate/description/) | 源码：[JavaScript](./217%20Contains%20Duplicate.js) · [Go](./217%20Contains%20Duplicate.go) · [Rust](./217%20Contains%20Duplicate.rs)

## 题目描述

给你一个整数数组 <code>nums</code> 。如果任一值在数组中出现 <strong>至少两次</strong> ，返回 <code>true</code> ；如果数组中每个元素互不相同，返回 <code>false</code> 。
<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,1]</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<p>元素 1 在下标 0 和 3 出现。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4]</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>

<p><strong>解释：</strong></p>

<p>所有元素都不同。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,1,3,3,4,3,2,4,2]</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 双重循环比较任意一对元素可行，但 $n$ 较大时偏慢。相等元素在排序后必然相邻。
>
> 为此先排序，再检查相邻两项是否相等。

我们先对数组 `nums` 进行排序。

然后遍历数组，如果存在相邻两个元素相同，说明数组中存在重复元素，直接返回 `true`。

否则，遍历结束，返回 `false`。

时间复杂度 $O(n \log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Comparing every pair works but is slow for large $n$. Equal values become adjacent after sorting.
>
> Sort the array, then check whether any two neighbors are equal.

First, we sort the array `nums`.

Then, we traverse the array. If there are two adjacent elements that are the same, it means that there are duplicate elements in the array, and we directly return `true`.

Otherwise, when the traversal ends, we return `false`.

The time complexity is $O(n \log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["对数组 nums 进行升序排序"]
    A --> B["从下标 1 开始顺序遍历相邻元素"]
    B --> C{"nums[i] 等于 nums[i-1] ?"}
    C -->|"是"| D(["存在重复, 返回 true"])
    C -->|"否"| E{"遍历完数组?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[217 Contains Duplicate.js](./217%20Contains%20Duplicate.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/contains-duplicate/description/
*/

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function (nums) {
  let set = new Set(nums)
  return nums.length !== set.size
};

containsDuplicate([1, 3, 4, 1])
```

### Go

> 源码：[217 Contains Duplicate.go](./217%20Contains%20Duplicate.go)

```go
// @desc see:https://leetcode.com/problems/contains-duplicate/description/

func containsDuplicate(nums []int) bool {
	sort.Ints(nums)
	for i, v := range nums[1:] {
		if v == nums[i] {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[217 Contains Duplicate.rs](./217%20Contains%20Duplicate.rs)

```rust
// @desc see:https://leetcode.com/problems/contains-duplicate/description/

impl Solution {
    pub fn contains_duplicate(mut nums: Vec<i32>) -> bool {
        nums.sort();
        let n = nums.len();
        for i in 1..n {
            if nums[i - 1] == nums[i] {
                return true;
            }
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #217](https://leetcode.cn/problems/contains-duplicate/description/) · [LeetCode #217](https://leetcode.com/problems/contains-duplicate/description/)。
