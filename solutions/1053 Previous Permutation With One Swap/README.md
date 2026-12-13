# [1053. 交换一次的先前排列 (Previous Permutation With One Swap)](https://leetcode.cn/problems/previous-permutation-with-one-swap/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/previous-permutation-with-one-swap/description/) · [LeetCode 英文题面](https://leetcode.com/problems/previous-permutation-with-one-swap/description/) | 源码：[JavaScript](./1053%20Previous%20Permutation%20With%20One%20Swap.js) · [Go](./1053%20Previous%20Permutation%20With%20One%20Swap.go) · [Rust](./1053%20Previous%20Permutation%20With%20One%20Swap.rs)

## 题目描述

<p>给你一个正整数数组 <code>arr</code>（可能存在重复的元素），请你返回可在&nbsp;<strong>一次交换</strong>（交换两数字 <code>arr[i]</code> 和 <code>arr[j]</code> 的位置）后得到的、按<span data-keyword="lexicographically-smaller-string-alien">字典序</span>排列小于 <code>arr</code> 的最大排列。</p>

<p>如果无法这么操作，就请返回原数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [3,2,1]
<strong>输出：</strong>[3,1,2]
<strong>解释：</strong>交换 2 和 1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,1,5]
<strong>输出：</strong>[1,1,5]
<strong>解释：</strong>已经是最小排列
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,9,4,6,7]
<strong>输出：</strong>[1,7,4,6,9]
<strong>解释：</strong>交换 9 和 7
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= arr[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 只允许交换一次，要得到字典序最大的更小排列。从右往左找第一处下降 $\textit{arr}[i-1]>\textit{arr}[i]$，该处左边的值偏大，应换成右侧某个更小的数。
>
> 为使结果尽量大，应换成右侧小于 $\textit{arr}[i-1]$ 的最大数；若有重复，取最靠左的那一个，故从右扫描时跳过与前一位置相同的值。
>
> 找到后交换并返回；若无下降则已是最小排列。

我们先从右到左遍历数组，找到第一个满足 $\textit{arr}[i - 1] \gt \textit{arr}[i]$ 的下标 $i$，此时 $\textit{arr}[i - 1]$ 就是我们要交换的数字，我们再从右到左遍历数组，找到第一个满足 $\textit{arr}[j] \lt \textit{arr}[i - 1]$ 且 $\textit{arr}[j] \neq \textit{arr}[j - 1]$ 的下标 $j$，此时我们交换 $\textit{arr}[i - 1]$ 和 $\textit{arr}[j]$ 后返回即可。

如果遍历完数组都没有找到满足条件的下标 $i$，说明数组已经是最小排列，直接返回原数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> A single swap must produce the lexicographically largest permutation that is still smaller. The first descent $\textit{arr}[i-1]>\textit{arr}[i]$ from the right is the value that should become something smaller on its right.
>
> The replacement should be the largest right-hand value below $\textit{arr}[i-1]$; ties take the leftmost copy, so a right-to-left scan skips a value equal to its predecessor.
>
> Swap and return; if there is no descent the array is already minimal.

First, we traverse the array from right to left, find the first index $i$ that satisfies $\textit{arr}[i - 1] > \textit{arr}[i]$, then $\textit{arr}[i - 1]$ is the number we need to swap. Next, we traverse the array from right to left again, find the first index $j$ that satisfies $\textit{arr}[j] < \textit{arr}[i - 1]$ and $\textit{arr}[j] \neq \textit{arr}[j - 1]$. Now, we swap $\textit{arr}[i - 1]$ and $\textit{arr}[j]$ and return the array.

If we traverse the entire array and do not find an index $i$ that meets the conditions, it means the array is already the smallest permutation, so we just return the original array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr"]) --> A["从右往左找首个 arr[i - 1] 大于 arr[i]"]
    A --> B{"找到下降位置?"}
    B -->|"否"| Z(["已是最小排列，返回 arr"])
    B -->|"是"| C["从右往左找小于 arr[i - 1] 的最大元 arr[j]"]
    C --> D["跳过与左侧重复元素保证取最靠左"]
    D --> E["交换 arr[i - 1] 与 arr[j]"]
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1053 Previous Permutation With One Swap.js](./1053%20Previous%20Permutation%20With%20One%20Swap.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/previous-permutation-with-one-swap/description/
 */

/**
 * @param {number[]} arr
 * @return {number[]}
 */
function prevPermOpt1(arr) {
    const n = arr.length;
    for(let i = n - 1; i > 0; --i){
        if (arr[i - 1] > arr[i]) {
            for(let j = n - 1; j > i - 1; --j){
                if (arr[j] < arr[i - 1] && arr[j] !== arr[j - 1]) {
                    const t = arr[i - 1];
                    arr[i - 1] = arr[j];
                    arr[j] = t;
                    return arr;
                }
            }
        }
    }
    return arr;
}
```

### Go

> 源码：[1053 Previous Permutation With One Swap.go](./1053%20Previous%20Permutation%20With%20One%20Swap.go)

```go
// @desc see:https://leetcode.com/problems/previous-permutation-with-one-swap/description/

func prevPermOpt1(arr []int) []int {
	n := len(arr)
	for i := n - 1; i > 0; i-- {
		if arr[i-1] > arr[i] {
			for j := n - 1; j > i-1; j-- {
				if arr[j] < arr[i-1] && arr[j] != arr[j-1] {
					arr[i-1], arr[j] = arr[j], arr[i-1]
					return arr
				}
			}
		}
	}
	return arr
}
```

### Rust

> 源码：[1053 Previous Permutation With One Swap.rs](./1053%20Previous%20Permutation%20With%20One%20Swap.rs)

```rust
// @desc see:https://leetcode.com/problems/previous-permutation-with-one-swap/description/

impl Solution {
    pub fn prev_perm_opt1(arr: Vec<i32>) -> Vec<i32> {
        let mut arr = arr;
        let mut i = arr.len() - 1;
        let mut prev = arr[i];

        loop {
            i = i.wrapping_sub(1);

            if let Some(&num) = arr.get(i) {
                if prev < num {
                    let swap_with_candidates = &arr[i + 1..];
                    let j = swap_with_candidates.partition_point(|&x| x < num);
                    let swap_with_value = swap_with_candidates[j - 1];
                    let k = swap_with_candidates[..j - 1].partition_point(|&x| x < swap_with_value);

                    arr.swap(i, i + 1 + k);

                    break;
                }

                prev = num;
            } else {
                break;
            }
        }

        arr
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1053](https://leetcode.cn/problems/previous-permutation-with-one-swap/description/) · [LeetCode #1053](https://leetcode.com/problems/previous-permutation-with-one-swap/description/)。
