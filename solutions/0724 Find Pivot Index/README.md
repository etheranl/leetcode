# [724. 寻找数组的中心下标 (Find Pivot Index)](https://leetcode.cn/problems/find-pivot-index/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/find-pivot-index/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-pivot-index/description/) | 源码：[JavaScript](./724%20Find%20Pivot%20Index.js) · [Go](./724%20Find%20Pivot%20Index.go) · [Rust](./724%20Find%20Pivot%20Index.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code> ，请计算数组的 <strong>中心下标 </strong>。</p>

<p>数组<strong> 中心下标</strong><strong> </strong>是数组的一个下标，其左侧所有元素相加的和等于右侧所有元素相加的和。</p>

<p>如果中心下标位于数组最左端，那么左侧数之和视为 <code>0</code> ，因为在下标的左侧不存在元素。这一点对于中心下标位于数组最右端同样适用。</p>

<p>如果数组有多个中心下标，应该返回 <strong>最靠近左边</strong> 的那一个。如果数组不存在中心下标，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1, 7, 3, 6, 5, 6]
<strong>输出：</strong>3
<strong>解释：</strong>
中心下标是 3 。
左侧数之和 sum = nums[0] + nums[1] + nums[2] = 1 + 7 + 3 = 11 ，
右侧数之和 sum = nums[4] + nums[5] = 5 + 6 = 11 ，二者相等。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1, 2, 3]
<strong>输出：</strong>-1
<strong>解释：</strong>
数组中不存在满足此条件的中心下标。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [2, 1, -1]
<strong>输出：</strong>0
<strong>解释：</strong>
中心下标是 0 。
左侧数之和 sum = 0 ，（下标 0 左侧不存在元素），
右侧数之和 sum = nums[1] + nums[2] = 1 + -1 = 0 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>-1000 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与主站 1991 题相同：<a href="https://leetcode.cn/problems/find-the-middle-index-in-array/" target="_blank">https://leetcode.cn/problems/find-the-middle-index-in-array/</a></p>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 寻找左侧和等于右侧和的下标。 $n\le 10^4$，对每个位置重算左右和为 $O(n^2)$，可以再压一档。
>
> 左右两侧之和的总和是固定的：若已知数组总和 $S$，则下标 $i$ 满足 $2\cdot\textit{left}+\textit{nums}[i]=S$。从左扫一遍维护左侧和即可。
>
> 实现上令 $\textit{right}$ 初值为总和，遇到 $x$ 先从右侧减去，再与 $\textit{left}$ 比较，最后把 $x$ 加入左侧。额外空间 $O(1)$。

我们定义变量 $\textit{left}$ 表示数组 $\textit{nums}$ 中下标 $i$ 左侧元素之和，变量 $\textit{right}$ 表示数组 $\textit{nums}$ 中下标 $i$ 右侧元素之和。初始时 $\textit{left} = 0$, $\textit{right} = \sum_{i = 0}^{n - 1} \textit{nums}[i]$。

遍历数组 $\textit{nums}$，对于当前遍历到的数字 $x$，我们更新 $\textit{right} = \textit{right} - x$，此时如果 $\textit{left}=\textit{right}$，说明当前下标 $i$ 就是中间位置，直接返回即可。否则，我们更新 $\textit{left} = \textit{left} + x$，继续遍历下一个数字。

遍历结束，如果没有找到中间位置，返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

相似题目：

- [1991. 找到数组的中间位置](https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1991.Find%20the%20Middle%20Index%20in%20Array/README.md)
- [2574. 左右元素和的差值](https://github.com/doocs/leetcode/blob/main/solution/2500-2599/2574.Left%20and%20Right%20Sum%20Differences/README.md)

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> Find an index whose left sum equals its right sum. Recomputing both sides at every $i$ is $O(n^2)$ for $n\le 10^4$.
>
> The two sides plus $\textit{nums}[i]$ make the total $S$, so $2\cdot\textit{left}+\textit{nums}[i]=S$. One left-to-right pass suffices.
>
> Start $\textit{right}$ at the total, subtract $x$ before comparing with $\textit{left}$, then add $x$ to the left. Extra space $O(1)$.

We define a variable $\textit{left}$ to represent the sum of elements to the left of index $i$ in the array $\textit{nums}$, and a variable $\textit{right}$ to represent the sum of elements to the right of index $i$ in the array $\textit{nums}$. Initially, $\textit{left} = 0$, $\textit{right} = \sum_{i = 0}^{n - 1} \textit{nums}[i]$.

We traverse the array $\textit{nums}$. For the current number $x$ being traversed, we update $\textit{right} = \textit{right} - x$. At this point, if $\textit{left} = \textit{right}$, it indicates that the current index $i$ is the middle position, and we can return it directly. Otherwise, we update $\textit{left} = \textit{left} + x$ and continue to traverse the next number.

If the middle position is not found by the end of the traversal, return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

Similar Problems:

- [1991. Find the Middle Index in Array](https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1991.Find%20the%20Middle%20Index%20in%20Array/README_EN.md)
- [2574. Left and Right Sum Differences](https://github.com/doocs/leetcode/blob/main/solution/2500-2599/2574.Left%20and%20Right%20Sum%20Differences/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 left = 0, right = 数组总和"]
    A --> B["遍历下标 i"]
    B --> C["right 减去 nums[i]"]
    C --> D{"left 等于 right?"}
    D -->|"是"| E(["返回中心下标 i"])
    D -->|"否"| F["left 加上 nums[i] 继续"]
    F --> B
    B -->|"遍历结束"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[724 Find Pivot Index.js](./724%20Find%20Pivot%20Index.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-pivot-index/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var pivotIndex = function (nums) {
    let left = 0,
        right = nums.reduce((a, b) => a + b);
    for (let i = 0; i < nums.length; ++i) {
        right -= nums[i];
        if (left == right) {
            return i;
        }
        left += nums[i];
    }
    return -1;
};
```

### Go

> 源码：[724 Find Pivot Index.go](./724%20Find%20Pivot%20Index.go)

```go
// @desc see:https://leetcode.com/problems/find-pivot-index/description/

func pivotIndex(nums []int) int {
	var left, right int
	for _, x := range nums {
		right += x
	}
	for i, x := range nums {
		right -= x
		if left == right {
			return i
		}
		left += x
	}
	return -1
}
```

### Rust

> 源码：[724 Find Pivot Index.rs](./724%20Find%20Pivot%20Index.rs)

```rust
// @desc see:https://leetcode.com/problems/find-pivot-index/description/

impl Solution {
    pub fn pivot_index(nums: Vec<i32>) -> i32 {
        let (mut left, mut right): (i32, i32) = (0, nums.iter().sum());
        for i in 0..nums.len() {
            right -= nums[i];
            if left == right {
                return i as i32;
            }
            left += nums[i];
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #724](https://leetcode.cn/problems/find-pivot-index/description/) · [LeetCode #724](https://leetcode.com/problems/find-pivot-index/description/)。
