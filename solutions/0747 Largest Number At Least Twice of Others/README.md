# [747. 至少是其他数字两倍的最大数 (Largest Number At Least Twice of Others)](https://leetcode.cn/problems/largest-number-at-least-twice-of-others/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-number-at-least-twice-of-others/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-number-at-least-twice-of-others/description/) | 源码：[JavaScript](./747%20Largest%20Number%20At%20Least%20Twice%20of%20Others.js) · [Go](./747%20Largest%20Number%20At%20Least%20Twice%20of%20Others.go) · [Rust](./747%20Largest%20Number%20At%20Least%20Twice%20of%20Others.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，其中总是存在 <strong>唯一的</strong> 一个最大整数 。</p>

<p>请你找出数组中的最大元素并检查它是否 <strong>至少是数组中每个其他数字的两倍</strong> 。如果是，则返回 <strong>最大元素的下标</strong> ，否则返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,6,1,0]
<strong>输出：</strong>1
<strong>解释：</strong>6 是最大的整数，对于数组中的其他整数，6 至少是数组中其他元素的两倍。6 的下标是 1 ，所以返回 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>-1
<strong>解释：</strong>4 没有超过 3 的两倍大，所以返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 50</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>nums</code> 中的最大元素是唯一的</li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 判断唯一最大值是否至少是其余元素的两倍。长度不超过 $50$，找出最大与次大比较即可。
>
> 最大值唯一，故只需 $x\ge 2y$。取最大的两个数，再用 $\textit{index}$ 找回 $x$ 的下标。

我们可以遍历数组 $\textit{nums}$，找到数组中的最大值 $x$ 和第二大的值 $y$，如果 $x \ge 2y$，则返回 $x$ 的下标，否则返回 $-1$。

我们也可以先找到数组中的最大值 $x$，同时找到最大值 $x$ 的下标 $k$。然后再遍历一次数组，如果发现 $k$ 以外的元素 $y$ 满足 $x < 2y$，则返回 $-1$。否则遍历结束后返回 $k$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> Decide whether the unique maximum is at least twice every other value. $n\le 50$; compare the top two.
>
> The maximum is unique, so $x\ge 2y$ suffices. `nlargest(2)` then `index` of $x$.

We can traverse the array $\textit{nums}$ to find the maximum value $x$ and the second largest value $y$ in the array. If $x \ge 2y$, then return the index of $x$, otherwise return $-1$.

We can also first find the maximum value $x$ in the array and find the index $k$ of the maximum value $x$ at the same time. Then traverse the array again. If we find an element $y$ outside of $k$ that satisfies $x < 2y$, then return $-1$. Otherwise, return $k$ after the traversal ends.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["首遍扫描找出最大值下标 k"]
    A --> B["二遍扫描检查其余元素下标 i ≠ k"]
    B --> C{"存在 nums[k] 小于 2 × nums[i]?"}
    C -->|"是"| D(["不满足条件返回 -1"])
    C -->|"否"| E(["全部满足返回 k"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[747 Largest Number At Least Twice of Others.js](./747%20Largest%20Number%20At%20Least%20Twice%20of%20Others.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-number-at-least-twice-of-others/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var dominantIndex = function (nums) {
    let k = 0;
    for (let i = 0; i < nums.length; ++i) {
        if (nums[i] > nums[k]) {
            k = i;
        }
    }
    for (let i = 0; i < nums.length; ++i) {
        if (i !== k && nums[k] < nums[i] * 2) {
            return -1;
        }
    }
    return k;
};
```

### Go

> 源码：[747 Largest Number At Least Twice of Others.go](./747%20Largest%20Number%20At%20Least%20Twice%20of%20Others.go)

```go
// @desc see:https://leetcode.com/problems/largest-number-at-least-twice-of-others/description/

func dominantIndex(nums []int) int {
	k := 0
	for i, x := range nums {
		if nums[k] < x {
			k = i
		}
	}
	for i, x := range nums {
		if k != i && nums[k] < x*2 {
			return -1
		}
	}
	return k
}
```

### Rust

> 源码：[747 Largest Number At Least Twice of Others.rs](./747%20Largest%20Number%20At%20Least%20Twice%20of%20Others.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-number-at-least-twice-of-others/description/

impl Solution {
    pub fn dominant_index(nums: Vec<i32>) -> i32 {
        let mut max = -1;
        let mut max_index = -1;
        let mut second_max = -1;

        for (i, num) in (0..).zip(nums) {
            if num > second_max {
                if num > max {
                    second_max = max;
                    max = num;
                    max_index = i;
                } else {
                    second_max = num;
                }
            }
        }

        if max >= second_max * 2 { max_index } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #747](https://leetcode.cn/problems/largest-number-at-least-twice-of-others/description/) · [LeetCode #747](https://leetcode.com/problems/largest-number-at-least-twice-of-others/description/)。
