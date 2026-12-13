# [3702. 按位异或非零的最长子序列 (Longest Subsequence With Non-Zero Bitwise XOR)](https://leetcode.cn/problems/longest-subsequence-with-non-zero-bitwise-xor/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-subsequence-with-non-zero-bitwise-xor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/description/) | 源码：[JavaScript](./3702%20Longest%20Subsequence%20With%20Non-Zero%20Bitwise%20XOR.js) · [Go](./3702%20Longest%20Subsequence%20With%20Non-Zero%20Bitwise%20XOR.go) · [Rust](./3702%20Longest%20Subsequence%20With%20Non-Zero%20Bitwise%20XOR.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>返回 <code>nums</code> 中 <strong>按位异或</strong>（XOR）计算结果&nbsp;<strong>非零&nbsp;</strong>的&nbsp;<strong>最长子序列&nbsp;</strong>的长度。如果不存在这样的&nbsp;<strong>子序列&nbsp;</strong>，返回 0 。</p>

<p><strong>子序列&nbsp;</strong>是一个&nbsp;<strong>非空&nbsp;</strong>数组，可以通过从原数组中删除一些或不删除任何元素（不改变剩余元素的顺序）派生而来。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>最长子序列之一是 <code>[2, 3]</code>。按位异或计算为 <code>2 XOR 3 = 1</code>，它是非零的。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>最长子序列是 <code>[2, 3, 4]</code>。按位异或计算为 <code>2 XOR 3 XOR 4 = 5</code>，它是非零的。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> $n\le 10^5$，不能枚举子序列。子序列的异或等于全体异或再去掉若干元素；若全体异或已非零，则整段即为答案。若所有元素都是 $0$，则任何子序列异或都为 $0$。否则全体异或为 $0$ 且存在非零元素，删去其中一个非零元素即可使剩余异或非零。因此一遍扫描全体异或与零的个数即可判定。

如果数组中所有元素的按位异或结果不为零，那么整个数组即为所求最长子序列，长度为数组长度。

如果数组中所有元素均为零，那么不存在按位异或非零的子序列，返回 $0$。

否则，我们可以从数组中删除一个非零元素，使得剩余元素的按位异或结果不为零，最长子序列长度为数组长度减 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> $n\le 10^5$ rules out enumerating subsequences. The XOR of a subsequence is the XOR of the whole array after deleting some elements. If the total XOR is already nonzero, the full array is optimal. If every element is $0$, no nonzero XOR exists. Otherwise the total XOR is $0$ but a nonzero value remains, so deleting one nonzero element makes the XOR nonzero. A single scan of the total XOR and the zero count decides the three cases.

If the bitwise XOR of all elements in the array is non-zero, then the entire array is the desired longest subsequence, with length equal to the array length.

If all elements in the array are zero, then there is no subsequence with non-zero bitwise XOR, so we return $0$.

Otherwise, we can remove one non-zero element from the array to make the bitwise XOR of the remaining elements non-zero. The length of the longest subsequence is the array length minus $1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["遍历求全体按位异或 xor 与 0 的个数 cnt0"]
    A --> B{"xor ≠ 0?"}
    B -->|"是"| C(["全数组合法, 返回 n"])
    B -->|"否"| D{"cnt0 等于 n?"}
    D -->|"是"| E(["全为 0 无解, 返回 0"])
    D -->|"否"| F(["删去一个非零元素, 返回 n - 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3702 Longest Subsequence With Non-Zero Bitwise XOR.js](./3702%20Longest%20Subsequence%20With%20Non-Zero%20Bitwise%20XOR.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestSubsequence(nums) {
    let [xor, cnt0] = [
        0,
        0
    ];
    for (const x of nums){
        xor ^= x;
        cnt0 += x === 0 ? 1 : 0;
    }
    const n = nums.length;
    if (xor) {
        return n;
    }
    if (cnt0 === n) {
        return 0;
    }
    return n - 1;
}
```

### Go

> 源码：[3702 Longest Subsequence With Non-Zero Bitwise XOR.go](./3702%20Longest%20Subsequence%20With%20Non-Zero%20Bitwise%20XOR.go)

```go
// @desc see:https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/description/

func longestSubsequence(nums []int) int {
	var xor, cnt0 int
	for _, x := range nums {
		xor ^= x
		if x == 0 {
			cnt0++
		}
	}
	n := len(nums)
	if xor != 0 {
		return n
	}
	if cnt0 == n {
		return 0
	}
	return n - 1
}
```

### Rust

> 源码：[3702 Longest Subsequence With Non-Zero Bitwise XOR.rs](./3702%20Longest%20Subsequence%20With%20Non-Zero%20Bitwise%20XOR.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/description/

impl Solution {
    pub fn longest_subsequence(nums: Vec<i32>) -> i32 {
        let mut xor = 0;
        let mut cnt0 = 0;
        for &x in &nums {
            xor ^= x;
            if x == 0 {
                cnt0 += 1;
            }
        }
        let n = nums.len() as i32;
        if xor != 0 {
            n
        } else if cnt0 == n {
            0
        } else {
            n - 1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3702](https://leetcode.cn/problems/longest-subsequence-with-non-zero-bitwise-xor/description/) · [LeetCode #3702](https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/description/)。
