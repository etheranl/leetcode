# [905. 按奇偶排序数组 (Sort Array By Parity)](https://leetcode.cn/problems/sort-array-by-parity/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-array-by-parity/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-array-by-parity/description/) | 源码：[JavaScript](./905%20Sort%20Array%20By%20Parity.js) · [Go](./905%20Sort%20Array%20By%20Parity.go) · [Rust](./905%20Sort%20Array%20By%20Parity.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，将 <code>nums</code> 中的的所有偶数元素移动到数组的前面，后跟所有奇数元素。</p>

<p>返回满足此条件的 <strong>任一数组</strong> 作为答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,1,2,4]
<strong>输出：</strong>[2,4,3,1]
<strong>解释：</strong>[4,2,3,1]、[2,4,1,3] 和 [4,2,1,3] 也会被视作正确答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0]
<strong>输出：</strong>[0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 5000</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 要求偶数在前、奇数在后，相对顺序无要求。另开数组按奇偶分发即可，但可以原地完成。左右指针相向：左遇偶数、右遇奇数则各自收缩；否则交换。每个位置至多被访问常数次。

我们用两个指针 $i$ 和 $j$ 分别指向数组的首尾，当 $i < j$ 时，执行以下操作。

- 如果 $\textit{nums}[i]$ 为偶数，则 $i$ 自增 $1$。
- 如果 $\textit{nums}[j]$ 为奇数，则 $j$ 自减 $1$。
- 如果 $\textit{nums}[i]$ 为奇数，且 $\textit{nums}[j]$ 为偶数，则交换 $\textit{nums}[i]$ 和 $\textit{nums}[j]$。然后 $i$ 自增 $1$，而 $j$ 自减 $1$。

最后返回数组 $\textit{nums}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Even numbers should precede odds; relative order is free. An extra array would work, but the permutation can be done in place. Two pointers move inward: advance the left on an even, the right on an odd, otherwise swap. Each index is visited a constant number of times.

We use two pointers $i$ and $j$ to point to the beginning and end of the array respectively. When $i < j$, we perform the following operations.

- If $\textit{nums}[i]$ is even, then increment $i$ by $1$.
- If $\textit{nums}[j]$ is odd, then decrement $j$ by $1$.
- If $\textit{nums}[i]$ is odd and $\textit{nums}[j]$ is even, then swap $\textit{nums}[i]$ and $\textit{nums}[j]$. Then increment $i$ by $1$, and decrement $j$ by $1$.

Finally, return the array $\textit{nums}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums，设双指针 i = 0, j = n - 1"]) --> A{"i 小于 j?"}
    A -->|"否"| Z(["返回原地重排后的数组 nums"])
    A -->|"是"| B{"nums[i] 为偶数?"}
    B -->|"是"| C["左指针右移 i++"]
    B -->|"否"| D{"nums[j] 为奇数?"}
    D -->|"是"| E["右指针左移 j--"]
    D -->|"否"| F["交换 nums[i] 与 nums[j]，并 i++, j--"]
    C --> A
    E --> A
    F --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[905 Sort Array By Parity.js](./905%20Sort%20Array%20By%20Parity.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-array-by-parity/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArrayByParity = function (nums) {
    for (let i = 0, j = nums.length - 1; i < j;) {
        if (nums[i] % 2 === 0) {
            ++i;
        } else if (nums[j] % 2 === 1) {
            --j;
        } else {
            [nums[i], nums[j]] = [nums[j], nums[i]];
            ++i;
            --j;
        }
    }
    return nums;
};
```

### Go

> 源码：[905 Sort Array By Parity.go](./905%20Sort%20Array%20By%20Parity.go)

```go
// @desc see:https://leetcode.com/problems/sort-array-by-parity/description/

func sortArrayByParity(nums []int) []int {
	for i, j := 0, len(nums)-1; i < j; {
		if nums[i]%2 == 0 {
			i++
		} else if nums[j]%2 == 1 {
			j--
		} else {
			nums[i], nums[j] = nums[j], nums[i]
		}
	}
	return nums
}
```

### Rust

> 源码：[905 Sort Array By Parity.rs](./905%20Sort%20Array%20By%20Parity.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-array-by-parity/description/

impl Solution {
    pub fn sort_array_by_parity(mut nums: Vec<i32>) -> Vec<i32> {
        let (mut i, mut j) = (0, nums.len() - 1);
        while i < j {
            if nums[i] % 2 == 0 {
                i += 1;
            } else if nums[j] % 2 == 1 {
                j -= 1;
            } else {
                nums.swap(i, j);
                i += 1;
                j -= 1;
            }
        }
        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #905](https://leetcode.cn/problems/sort-array-by-parity/description/) · [LeetCode #905](https://leetcode.com/problems/sort-array-by-parity/description/)。
