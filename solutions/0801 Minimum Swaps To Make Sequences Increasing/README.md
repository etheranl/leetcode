# [801. 使序列递增的最小交换次数 (Minimum Swaps To Make Sequences Increasing)](https://leetcode.cn/problems/minimum-swaps-to-make-sequences-increasing/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-swaps-to-make-sequences-increasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-swaps-to-make-sequences-increasing/description/) | 源码：[JavaScript](./801%20Minimum%20Swaps%20To%20Make%20Sequences%20Increasing.js) · [Go](./801%20Minimum%20Swaps%20To%20Make%20Sequences%20Increasing.go) · [Rust](./801%20Minimum%20Swaps%20To%20Make%20Sequences%20Increasing.rs)

## 题目描述

<p>我们有两个长度相等且不为空的整型数组&nbsp;<code>nums1</code>&nbsp;和&nbsp;<code>nums2</code>&nbsp;。在一次操作中，我们可以交换&nbsp;<code>nums1[i]</code>&nbsp;和&nbsp;<code>nums2[i]</code>的元素。</p>

<ul>
	<li>例如，如果 <code>nums1 = [1,2,3,<u>8</u>]</code> ， <code>nums2 =[5,6,7,<u>4</u>]</code> ，你可以交换 <code>i = 3</code> 处的元素，得到 <code>nums1 =[1,2,3,4]</code> 和 <code>nums2 =[5,6,7,8]</code> 。</li>
</ul>

<p>返回 <em>使 <code>nums1</code> 和 <code>nums2</code> <strong>严格递增&nbsp;</strong>所需操作的最小次数</em> 。</p>

<p>数组&nbsp;<code>arr</code>&nbsp;<strong>严格递增</strong> 且&nbsp;&nbsp;<code>arr[0] &lt; arr[1] &lt; arr[2] &lt; ... &lt; arr[arr.length - 1]</code>&nbsp;。</p>

<p><b>注意：</b></p>

<ul>
	<li>用例保证可以实现操作。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums1 = [1,3,5,4], nums2 = [1,2,3,7]
<strong>输出:</strong> 1
<strong>解释: </strong>
交换 A[3] 和 B[3] 后，两个数组如下:
A = [1, 3, 5, 7] ， B = [1, 2, 3, 4]
两个数组均为严格递增的。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums1 = [0,3,5,8,9], nums2 = [2,1,4,6,9]
<strong>输出:</strong> 1
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= nums1.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums2.length == nums1.length</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 2 * 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每个下标可选择交换或不交换，穷举全部 $2^n$ 方案在 $n\le 10^5$ 时不可行。某一位置能否保持两条序列严格递增，只取决于它与前一位置在交换后的相对大小。
>
> 为此记录做到当前位置且「本位置不换 / 本位置交换」的最少次数。转移按与前一位是否已经递增、以及交叉后是否仍递增分情况讨论；转移只依赖上一位置的两个状态，滚动两个变量即可。

定义 $a$, $b$ 分别表示使得下标 $[0..i]$ 的元素序列严格递增，且第 $i$ 个元素不交换、交换的最小交换次数。下标从 $0$ 开始。

当 $i=0$ 时，有 $a = 0$, $b=1$。

当 $i\gt 0$ 时，我们先将此前 $a$, $b$ 的值保存在 $x$, $y$ 中，然后分情况讨论：

如果 $\textit{nums1}[i - 1] \ge \textit{nums1}[i]$ 或者 $\textit{nums2}[i - 1] \ge \textit{nums2}[i]$，为了使得两个序列均严格递增，下标 $i-1$ 和 $i$ 对应的元素的相对位置必须发生变化。也就是说，如果前一个位置交换了，那么当前位置不交换，因此有 $a = y$；如果前一个位置没有交换，那么当前位置必须交换，因此有 $b = x + 1$。

否则，下标 $i-1$ 和 $i$ 对应的元素的相对位置可以不发生变化，那么有 $b = y + 1$。另外，如果满足 $\textit{nums1}[i - 1] \lt \textit{nums2}[i]$ 并且 $\textit{nums2}[i - 1] \lt \textit{nums1}[i]$，那么下标 $i-1$ 和 $i$ 对应的元素的相对位置可以发生变化，此时 $a$ 和 $b$ 可以取较小值，因此有 $a = \min(a, y)$ 和 $b = \min(b, x + 1)$。

最后，返回 $a$ 和 $b$ 中较小值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each index may be swapped or left as is; enumerating $2^n$ assignments is infeasible for $n\le 10^5$. Whether both sequences stay strictly increasing at a position depends only on the previous index after those two swap decisions.
>
> We therefore keep the minimum swaps to reach the current index with this position unswapped or swapped. Transitions follow from whether the pair is already increasing and whether a cross-swap still increases; only the previous two states are needed, so two rolling variables suffice.

Define $a$ and $b$ to represent the minimum number of swaps needed to make the element sequences strictly increasing up to index $[0..i]$, with the $i$-th element not swapped and swapped, respectively. The index starts from $0$.

When $i=0$, we have $a = 0$ and $b = 1$.

When $i \gt 0$, we first save the previous values of $a$ and $b$ in $x$ and $y$, and then discuss the following cases:

If $\textit{nums1}[i - 1] \ge \textit{nums1}[i]$ or $\textit{nums2}[i - 1] \ge \textit{nums2}[i]$, to make both sequences strictly increasing, the relative positions of the elements at indices $i-1$ and $i$ must change. That is, if the previous position was swapped, then the current position should not be swapped, so $a = y$; if the previous position was not swapped, then the current position must be swapped, so $b = x + 1$.

Otherwise, the relative positions of the elements at indices $i-1$ and $i$ do not need to change, so $b = y + 1$. Additionally, if $\textit{nums1}[i - 1] \lt \textit{nums2}[i]$ and $\textit{nums2}[i - 1] \lt \textit{nums1}[i]$, the relative positions of the elements at indices $i-1$ and $i$ can change, so $a$ and $b$ can take the smaller values, thus $a = \min(a, y)$ and $b = \min(b, x + 1)$.

Finally, return the smaller value between $a$ and $b$.

The time complexity is $O(n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1 与 nums2"]) --> A["初始化 a = 0 (本位不换), b = 1 (本位交换)"]
    A --> B["从 i = 1 遍历至 n - 1，备份 x = a, y = b"]
    B --> C{"同位置非严格递增 (必须与前位动作相反)?"}
    C -->|"是"| D["更新 a = y, b = x + 1"]
    C -->|"否"| E{"交叉比较亦严格递增?"}
    E -->|"是"| F["更新 a = min(x, y), b = a + 1"]
    E -->|"否"| G["仅保持同动作：a = x, b = y + 1"]
    D --> Z(["遍历结束返回 min(a, b)"])
    F --> Z
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[801 Minimum Swaps To Make Sequences Increasing.js](./801%20Minimum%20Swaps%20To%20Make%20Sequences%20Increasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-swaps-to-make-sequences-increasing/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function minSwap(nums1, nums2) {
    let [a, b] = [
        0,
        1
    ];
    for(let i = 1; i < nums1.length; ++i){
        let x = a, y = b;
        if (nums1[i - 1] >= nums1[i] || nums2[i - 1] >= nums2[i]) {
            a = y;
            b = x + 1;
        } else {
            b = y + 1;
            if (nums1[i - 1] < nums2[i] && nums2[i - 1] < nums1[i]) {
                a = Math.min(a, y);
                b = Math.min(b, x + 1);
            }
        }
    }
    return Math.min(a, b);
}
```

### Go

> 源码：[801 Minimum Swaps To Make Sequences Increasing.go](./801%20Minimum%20Swaps%20To%20Make%20Sequences%20Increasing.go)

```go
// @desc see:https://leetcode.com/problems/minimum-swaps-to-make-sequences-increasing/description/

func minSwap(nums1 []int, nums2 []int) int {
	a, b, n := 0, 1, len(nums1)
	for i := 1; i < n; i++ {
		x, y := a, b
		if nums1[i-1] >= nums1[i] || nums2[i-1] >= nums2[i] {
			a, b = y, x+1
		} else {
			b = y + 1
			if nums1[i-1] < nums2[i] && nums2[i-1] < nums1[i] {
				a = min(a, y)
				b = min(b, x+1)
			}
		}
	}
	return min(a, b)
}
```

### Rust

> 源码：[801 Minimum Swaps To Make Sequences Increasing.rs](./801%20Minimum%20Swaps%20To%20Make%20Sequences%20Increasing.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-swaps-to-make-sequences-increasing/description/

impl Solution {
    pub fn min_swap(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let mut min_swap_1 = 0_u32;
        let mut min_swap_2 = 0_u32;
        let mut prev_left = i32::MIN;
        let mut prev_right = i32::MIN;

        for (&left, &right) in nums1.iter().zip(&nums2) {
            let (new_min_swap_1, new_min_swap_2) = if left > prev_left && right > prev_right {
                if left > prev_right && right > prev_left {
                    let new_min_swap_1 = min_swap_1.min(min_swap_2);

                    (new_min_swap_1, new_min_swap_1 + 1)
                } else {
                    (min_swap_1, min_swap_2 + 1)
                }
            } else {
                (min_swap_2, min_swap_1 + 1)
            };

            min_swap_1 = new_min_swap_1;
            min_swap_2 = new_min_swap_2;
            prev_left = left;
            prev_right = right;
        }

        min_swap_1.min(min_swap_2) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #801](https://leetcode.cn/problems/minimum-swaps-to-make-sequences-increasing/description/) · [LeetCode #801](https://leetcode.com/problems/minimum-swaps-to-make-sequences-increasing/description/)。
