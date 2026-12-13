# [769. 最多能完成排序的块 (Max Chunks To Make Sorted)](https://leetcode.cn/problems/max-chunks-to-make-sorted/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`排序`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/max-chunks-to-make-sorted/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-chunks-to-make-sorted/description/) | 源码：[JavaScript](./769%20Max%20Chunks%20To%20Make%20Sorted.js) · [Go](./769%20Max%20Chunks%20To%20Make%20Sorted.go) · [Rust](./769%20Max%20Chunks%20To%20Make%20Sorted.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的整数数组 <code>arr</code> ，它表示在 <code>[0, n - 1]</code> 范围内的整数的排列。</p>

<p>我们将 <code>arr</code> 分割成若干 <strong>块</strong> (即分区)，并对每个块单独排序。将它们连接起来后，使得连接的结果和按升序排序后的原数组相同。</p>

<p>返回数组能分成的最多块数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> arr = [4,3,2,1,0]
<strong>输出:</strong> 1
<strong>解释:</strong>
将数组分成2块或者更多块，都无法得到所需的结果。
例如，分成 [4, 3], [2, 1, 0] 的结果是 [3, 4, 0, 1, 2]，这不是有序的数组。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> arr = [1,0,2,3,4]
<strong>输出:</strong> 4
<strong>解释:</strong>
我们可以把它分成两块，例如 [1, 0], [2, 3, 4]。
然而，分成 [1, 0], [2], [3], [4] 可以得到最多的块数。
对每个块单独排序后，结果为 [0, 1], [2], [3], [4]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == arr.length</code></li>
	<li><code>1 &lt;= n &lt;= 10</code></li>
	<li><code>0 &lt;= arr[i] &lt; n</code></li>
	<li><code>arr</code>&nbsp;中每个元素都 <strong>不同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 一次遍历

> **思考**
>
> 数组是 $0..n-1$ 的排列，切块分别排序后应还原。能在 $i$ 切开，当且仅当前 $i+1$ 个数恰好是 $0..i$。
>
> 这等价于前缀最大值等于 $i$。一遍维护 $mx$，相等则多一块。

由于 $\textit{arr}$ 是 $[0,..,n-1]$ 的一个排列，若已遍历过的数中的最大值 $mx$ 与当前遍历到的下标 $i$ 相等，说明可以进行一次分割，累加答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + One Pass

> **Thinking**
>
> The array is a permutation of $0..n-1$. A cut after $i$ is legal iff the prefix is exactly $\{0,\ldots,i\}$.
>
> That is the prefix maximum equaling $i$. One pass counting those hits.

Since $\textit{arr}$ is a permutation of $[0,..,n-1]$, if the maximum value $mx$ among the numbers traversed so far is equal to the current index $i$, it means a split can be made, and the answer is incremented.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0..n-1 排列 arr"]) --> A["初始化前缀最大值 mx = 0 与块数 ans = 0"]
    A --> B["遍历下标 i 更新 mx = max(mx, arr[i])"]
    B --> C{"mx 等于当前下标 i?"}
    C -->|"是"| D["前 i+1 个数恰好为 0..i，块数 ans 加 1"]
    C -->|"否"| E["继续扫描下一位置"]
    D --> Z(["遍历结束返回最多可分块数 ans"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[769 Max Chunks To Make Sorted.js](./769%20Max%20Chunks%20To%20Make%20Sorted.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-chunks-to-make-sorted/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function maxChunksToSorted(arr) {
    const stk = [];

    for (const x of arr) {
        if (stk.at(-1) > x) {
            const top = stk.pop();
            while (stk.length && stk.at(-1) > x) stk.pop();
            stk.push(top);
        } else stk.push(x);
    }

    return stk.length;
}
```

### Go

> 源码：[769 Max Chunks To Make Sorted.go](./769%20Max%20Chunks%20To%20Make%20Sorted.go)

```go
// @desc see:https://leetcode.com/problems/max-chunks-to-make-sorted/description/

func maxChunksToSorted(arr []int) int {
	ans, mx := 0, 0
	for i, v := range arr {
		mx = max(mx, v)
		if i == mx {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[769 Max Chunks To Make Sorted.rs](./769%20Max%20Chunks%20To%20Make%20Sorted.rs)

```rust
// @desc see:https://leetcode.com/problems/max-chunks-to-make-sorted/description/

impl Solution {
    pub fn max_chunks_to_sorted(arr: Vec<i32>) -> i32 {
        let mut ans = 0;
        let mut mx = 0;
        for i in 0..arr.len() {
            mx = mx.max(arr[i]);
            if mx == (i as i32) {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #769](https://leetcode.cn/problems/max-chunks-to-make-sorted/description/) · [LeetCode #769](https://leetcode.com/problems/max-chunks-to-make-sorted/description/)。
