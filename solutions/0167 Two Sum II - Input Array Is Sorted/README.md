# [167. 两数之和 II - 输入有序数组 (Two Sum II - Input Array Is Sorted)](https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/description/) · [LeetCode 英文题面](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/) | 源码：[JavaScript](./167%20Two%20Sum%20II%20-%20Input%20Array%20Is%20Sorted.js) · [Go](./167%20Two%20Sum%20II%20-%20Input%20Array%20Is%20Sorted.go) · [Rust](./167%20Two%20Sum%20II%20-%20Input%20Array%20Is%20Sorted.rs)

## 题目描述

<p>给你一个下标从 <strong>1</strong> 开始的整数数组&nbsp;<code>numbers</code> ，该数组已按<strong><em> </em>非递减顺序排列</strong>。</p>

<p>请你从数组中找出满足相加之和等于目标数&nbsp;<code>target</code> 的 <strong>两个</strong> 数。令这两个数分别是 <code>numbers[index<sub>1</sub>]</code> 和 <code>numbers[index<sub>2</sub>]</code> ，其中&nbsp;<code>1 &lt;= index<sub>1</sub> &lt; index<sub>2</sub> &lt;= numbers.length</code> 。</p>

<p>以长度为 2 的整数数组 <code>[index<sub>1</sub>, index<sub>2</sub>]</code> 的形式返回这两个整数的下标 <code>index<sub>1</sub></code><em> </em>和<em> </em><code>index<sub>2</sub></code>。</p>

<p>你可以假设每个输入 <strong>只对应唯一的答案</strong> ，而且你 <strong>不可以</strong> 重复使用相同的元素。</p>

<p>你所设计的解决方案必须只使用常数级的额外空间。</p>
&nbsp;

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>numbers = [<strong><em>2</em></strong>,<strong><em>7</em></strong>,11,15], target = 9
<strong>输出：</strong>[1,2]
<strong>解释：</strong>2 与 7 之和等于目标数 9 。因此 index<sub>1</sub> = 1, index<sub>2</sub> = 2 。返回 [1, 2] 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>numbers = [<strong><em>2</em></strong>,3,<strong><em>4</em></strong>], target = 6
<strong>输出：</strong>[1,3]
<strong>解释：</strong>2 与 4 之和等于目标数 6 。因此 index<sub>1</sub> = 1, index<sub>2</sub> = 3 。返回 [1, 3] 。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>numbers = [<strong><em>-1</em></strong>,<strong><em>0</em></strong>], target = -1
<strong>输出：</strong>[1,2]
<strong>解释：</strong>-1 与 0 之和等于目标数 -1 。因此 index<sub>1</sub> = 1, index<sub>2</sub> = 2 。返回 [1, 2] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= numbers.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>-1000 &lt;= numbers[i] &lt;= 1000</code></li>
	<li><code>numbers</code> 按 <strong>非递减顺序</strong> 排列</li>
	<li><code>-1000 &lt;= target &lt;= 1000</code></li>
	<li><strong>仅存在一个有效答案</strong></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 有序数组上的两数之和，下标从 $1$ 计，恰好一对答案。哈希表是 $O(n)$ 空间。对每个 $\textit{numbers}[i]$ 在右侧二分 $\textit{target}-\textit{numbers}[i]$， $n\le 3\times 10^4$，时间 $O(n \log n)$，空间 $O(1)$。

我们注意到数组按照非递减顺序排列，因此对于每个 $\textit{numbers}[i]$，可以通过二分查找的方式找到 $\textit{target} - \textit{numbers}[i]$ 的位置，如果存在，那么返回 $[i + 1, j + 1]$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{numbers}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Two sum on a sorted array, 1-based indices, exactly one pair. A hash map uses $O(n)$ space. For each $\textit{numbers}[i]$ binary-search $\textit{target}-\textit{numbers}[i]$ on the right. $n\le 3\times 10^4$, so $O(n \log n)$ time and $O(1)$ space.

Note that the array is sorted in non-decreasing order, so for each `numbers[i]`, we can find the position of `target - numbers[i]` by binary search, and return $[i + 1, j + 1]$ if it exists.

The time complexity is $O(n \log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{numbers}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入升序数组 numbers 与 target"]) --> A["初始化双指针 l = 0, r = n - 1"]
    A --> B["计算当前和 sum = numbers[l] + numbers[r]"]
    B --> C{"比较 sum 与 target"}
    C -->|"相等"| Z(["返回 1-based 下标 [l + 1, r + 1]"])
    C -->|"sum 小于 target"| D["左指针右移 l++ 增大和"]
    C -->|"sum 大于 target"| E["右指针左移 r-- 减小和"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[167 Two Sum II - Input Array Is Sorted.js](./167%20Two%20Sum%20II%20-%20Input%20Array%20Is%20Sorted.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/
 */

/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (numbers, target) {
  let l = 0, r = numbers.length - 1;
  while (l < r) {
    const sum = numbers[l] + numbers[r];
    if (sum === target) return [l + 1, r + 1];
    if (sum < target) l++; else r--;
  }
  return [];
};
```

### Go

> 源码：[167 Two Sum II - Input Array Is Sorted.go](./167%20Two%20Sum%20II%20-%20Input%20Array%20Is%20Sorted.go)

```go
// @desc see:https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/

func twoSum(numbers []int, target int) []int {
	for i, n := 0, len(numbers); ; i++ {
		x := target - numbers[i]
		j := sort.SearchInts(numbers[i+1:], x) + i + 1
		if j < n && numbers[j] == x {
			return []int{i + 1, j + 1}
		}
	}
}
```

### Rust

> 源码：[167 Two Sum II - Input Array Is Sorted.rs](./167%20Two%20Sum%20II%20-%20Input%20Array%20Is%20Sorted.rs)

```rust
// @desc see:https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/

use std::cmp::Ordering;

impl Solution {
    pub fn two_sum(numbers: Vec<i32>, target: i32) -> Vec<i32> {
        let n = numbers.len();
        let mut l = 0;
        let mut r = n - 1;
        loop {
            match (numbers[l] + numbers[r]).cmp(&target) {
                Ordering::Less => {
                    l += 1;
                }
                Ordering::Greater => {
                    r -= 1;
                }
                Ordering::Equal => {
                    break;
                }
            }
        }
        vec![(l as i32) + 1, (r as i32) + 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #167](https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/description/) · [LeetCode #167](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/)。
