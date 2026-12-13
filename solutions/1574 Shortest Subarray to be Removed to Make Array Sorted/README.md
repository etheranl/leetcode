# [1574. 删除最短的子数组使剩余数组有序 (Shortest Subarray to be Removed to Make Array Sorted)](https://leetcode.cn/problems/shortest-subarray-to-be-removed-to-make-array-sorted/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`双指针`、`二分查找`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-subarray-to-be-removed-to-make-array-sorted/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-subarray-to-be-removed-to-make-array-sorted/description/) | 源码：[JavaScript](./1574%20Shortest%20Subarray%20to%20be%20Removed%20to%20Make%20Array%20Sorted.js) · [Go](./1574%20Shortest%20Subarray%20to%20be%20Removed%20to%20Make%20Array%20Sorted.go) · [Rust](./1574%20Shortest%20Subarray%20to%20be%20Removed%20to%20Make%20Array%20Sorted.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code>&nbsp;，请你删除一个子数组（可以为空），使得 <code>arr</code>&nbsp;中剩下的元素是 <strong>非递减</strong> 的。</p>

<p>一个子数组指的是原数组中连续的一个子序列。</p>

<p>请你返回满足题目要求的最短子数组的长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3,10,4,2,3,5]
<strong>输出：</strong>3
<strong>解释：</strong>我们需要删除的最短子数组是 [10,4,2] ，长度为 3 。剩余元素形成非递减数组 [1,2,3,3,5] 。
另一个正确的解为删除子数组 [3,10,4] 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [5,4,3,2,1]
<strong>输出：</strong>4
<strong>解释：</strong>由于数组是严格递减的，我们只能保留一个元素。所以我们需要删除长度为 4 的子数组，要么删除 [5,4,3,2]，要么删除 [4,3,2,1]。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3]
<strong>输出：</strong>0
<strong>解释：</strong>数组已经是非递减的了，我们不需要删除任何元素。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>arr = [1]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10^5</code></li>
	<li><code>0 &lt;= arr[i] &lt;= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针 + 二分查找

> **思考**
>
> 删除一段连续子数组后使剩余部分非递减，求最短删除长度。 $n\le 10^5$，不能枚举删除区间。剩余数组只能是「一段前缀加一段后缀」，且前缀的末元不超过后缀的首元。
>
> 先找出最长非递减前缀 $[0,i]$ 与后缀 $[j,n)$。整段有序则答案为 $0$；否则至少可删掉整段后缀或整段前缀。再枚举前缀右端 $l$，在后缀中二分第一个 $\ge \textit{arr}[l]$ 的位置 $r$，删除 $(l,r)$ 并取最短。

我们先找出数组的最长非递减前缀和最长非递减后缀，分别记为 $\textit{nums}[0..i]$ 和 $\textit{nums}[j..n-1]$。

如果 $i \geq j$，说明数组本身就是非递减的，返回 $0$。

否则，我们可以选择删除右侧后缀，也可以选择删除左侧前缀，因此初始时答案为 $\min(n - i - 1, j)$。

接下来，我们枚举左侧前缀的最右端点 $l$，对于每个 $l$，我们可以通过二分查找，在 $\textit{nums}[j..n-1]$ 中找到第一个大于等于 $\textit{nums}[l]$ 的位置，记为 $r$，此时我们可以删除 $\textit{nums}[l+1..r-1]$，并且更新答案 $\textit{ans} = \min(\textit{ans}, r - l - 1)$。继续枚举 $l$，最终得到答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Two Pointers + Binary Search

> **Thinking**
>
> Delete one contiguous subarray so the rest is nondecreasing, and minimize the deletion. $n\le 10^5$ forbids trying every interval. What remains is a prefix plus a suffix whose join is still sorted.
>
> Find the longest nondecreasing prefix $[0,i]$ and suffix $[j,n)$. If they already cover the array the answer is $0$; otherwise we may drop the whole suffix or the whole prefix. For each prefix end $l$, binary-search the first suffix index $r$ with $\textit{arr}[r]\ge \textit{arr}[l]$, delete $(l,r)$, and keep the shortest.

First, we find the longest non-decreasing prefix and the longest non-decreasing suffix of the array, denoted as $\textit{nums}[0..i]$ and $\textit{nums}[j..n-1]$, respectively.

If $i \geq j$, it means the array is already non-decreasing, so we return $0$.

Otherwise, we can choose to delete the right suffix or the left prefix. Therefore, initially, the answer is $\min(n - i - 1, j)$.

Next, we enumerate the right endpoint $l$ of the left prefix. For each $l$, we can use binary search to find the first position greater than or equal to $\textit{nums}[l]$ in $\textit{nums}[j..n-1]$, denoted as $r$. At this point, we can delete $\textit{nums}[l+1..r-1]$ and update the answer $\textit{ans} = \min(\textit{ans}, r - l - 1)$. Continue enumerating $l$ to get the final answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A["从右向左找最长非递减后缀起点 r"]
    A --> B{"r 等于 0?"}
    B -->|"是"| C(["整体已非递减，返回 0"])
    B -->|"否"| D["初始化 ans = r，左指针 l = 0 沿非递减前缀右移"]
    D --> E["右移 r 直到 arr[l] ≤ arr[r] 或 r 越界"]
    E --> F["用删除长度 r - l - 1 更新最小 ans"]
    F -->|"前缀仍非递减则继续"| D
    D -->|"前缀结束"| Z(["返回最短删除长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1574 Shortest Subarray to be Removed to Make Array Sorted.js](./1574%20Shortest%20Subarray%20to%20be%20Removed%20to%20Make%20Array%20Sorted.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-subarray-to-be-removed-to-make-array-sorted/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function findLengthOfShortestSubarray(arr) {
    let [l, r, n] = [0, arr.length - 1, arr.length];

    while (r && arr[r - 1] <= arr[r]) r--;
    if (r === 0) return 0;

    let ans = r;
    while (l < r && (!l || arr[l - 1] <= arr[l])) {
        while (r < n && arr[l] > arr[r]) r++;
        ans = Math.min(ans, r - l - 1);
        l++;
    }

    return ans;
}
```

### Go

> 源码：[1574 Shortest Subarray to be Removed to Make Array Sorted.go](./1574%20Shortest%20Subarray%20to%20be%20Removed%20to%20Make%20Array%20Sorted.go)

```go
// @desc see:https://leetcode.com/problems/shortest-subarray-to-be-removed-to-make-array-sorted/description/

func findLengthOfShortestSubarray(arr []int) int {
	n := len(arr)
	i, j := 0, n-1
	for i+1 < n && arr[i] <= arr[i+1] {
		i++
	}
	for j-1 >= 0 && arr[j-1] <= arr[j] {
		j--
	}
	if i >= j {
		return 0
	}
	ans := min(n-i-1, j)
	for l := 0; l <= i; l++ {
		r := j + sort.SearchInts(arr[j:], arr[l])
		ans = min(ans, r-l-1)
	}
	return ans
}
```

### Rust

> 源码：[1574 Shortest Subarray to be Removed to Make Array Sorted.rs](./1574%20Shortest%20Subarray%20to%20be%20Removed%20to%20Make%20Array%20Sorted.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-subarray-to-be-removed-to-make-array-sorted/description/

impl Solution {
    pub fn find_length_of_shortest_subarray(arr: Vec<i32>) -> i32 {
        let n = arr.len();
        let mut prev = i32::MAX;
        let mut i = n;

        loop {
            if let Some(&num) = arr.get(i.wrapping_sub(1)) {
                if num > prev {
                    break;
                }

                prev = num;
                i -= 1;
            } else {
                return 0;
            }
        }

        prev = i32::MIN;

        let mut length = i;

        'outer: while let Some(&right) = arr.get(i) {
            loop {
                let left = arr[i - length];

                if left < prev {
                    break 'outer;
                }

                prev = left;

                if right < left {
                    break;
                }

                length -= 1;
            }

            i += 1;
        }

        loop {
            let left = arr[i - length];

            if left < prev {
                break;
            }

            prev = left;
            length -= 1;
        }

        length as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1574](https://leetcode.cn/problems/shortest-subarray-to-be-removed-to-make-array-sorted/description/) · [LeetCode #1574](https://leetcode.com/problems/shortest-subarray-to-be-removed-to-make-array-sorted/description/)。
