# [962. 最大宽度坡 (Maximum Width Ramp)](https://leetcode.cn/problems/maximum-width-ramp/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`双指针`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-width-ramp/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-width-ramp/description/) | 源码：[JavaScript](./962%20Maximum%20Width%20Ramp.js) · [Go](./962%20Maximum%20Width%20Ramp.go) · [Rust](./962%20Maximum%20Width%20Ramp.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>A</code>，<em>坡</em>是元组&nbsp;<code>(i, j)</code>，其中&nbsp;&nbsp;<code>i &lt; j</code>&nbsp;且&nbsp;<code>A[i] &lt;= A[j]</code>。这样的坡的宽度为&nbsp;<code>j - i</code>。</p>

<p>找出&nbsp;<code>A</code>&nbsp;中的坡的最大宽度，如果不存在，返回 0 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>[6,0,8,2,1,5]
<strong>输出：</strong>4
<strong>解释：</strong>
最大宽度的坡为 (i, j) = (1, 5): A[1] = 0 且 A[5] = 5.
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>[9,8,1,0,1,9,4,0,4,1]
<strong>输出：</strong>7
<strong>解释：</strong>
最大宽度的坡为 (i, j) = (2, 9): A[2] = 1 且 A[9] = 1.
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>2 &lt;= A.length &lt;= 50000</code></li>
	<li><code>0 &lt;= A[i] &lt;= 50000</code></li>
</ol>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 求最宽的 $i<j$ 且 $\textit{nums}[i]\le \textit{nums}[j]$。枚举所有对为平方级。可作为左端的下标必须构成从左开始的严格递减序列，否则更左且更小的值更优。单调栈记下这些候选，再从右往左用 $j$ 弹出能构成坡的栈顶，宽度取最大。

根据题意，我们可以发现，所有可能的 $\textit{nums}[i]$ 所构成的子序列一定是单调递减的。为什么呢？我们不妨用反证法证明一下。

假设存在 $i_1<i_2$，并且 $\textit{nums}[i_1]\leq\textit{nums}[i_2]$，那么实际上 $\textit{nums}[i_2]$ 一定不可能是一个候选值，因为 $\textit{nums}[i_1]$ 更靠左，会是一个更优的值。因此 $\textit{nums}[i]$ 所构成的子序列一定单调递减，并且 $i$ 一定是从 0 开始。

我们用一个从栈底到栈顶单调递减的栈 $\textit{stk}$ 来存储所有可能的 $\textit{nums}[i]$，然后我们从右边界开始遍历 $j$，若遇到 $\textit{nums}[\textit{stk}.\textit{top}()]\leq\textit{nums}[j]$，说明此时构成一个坡，循环弹出栈顶元素，更新 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 表示 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> Find the widest $i<j$ with $\textit{nums}[i]\le \textit{nums}[j]$. All pairs are quadratic. Useful left ends form a strictly decreasing sequence from the start; a later larger value is never a better left. A monotonic stack stores those candidates, then $j$ walks from the right and pops every stack top that forms a ramp, keeping the maximum width.

According to the problem, we can find that the subsequence formed by all possible $\textit{nums}[i]$ must be monotonically decreasing. Why is that? Let's prove it by contradiction.

Suppose there exist $i_1<i_2$ and $\textit{nums}[i_1]\leq\textit{nums}[i_2]$, then actually $\textit{nums}[i_2]$ cannot be a candidate value, because $\textit{nums}[i_1]$ is more to the left and would be a better value. Therefore, the subsequence formed by $\textit{nums}[i]$ must be monotonically decreasing, and $i$ must start from 0.

We use a monotonically decreasing stack $\textit{stk}$ (from bottom to top) to store all possible $\textit{nums}[i]$. Then we traverse $j$ starting from the right boundary. If we encounter $\textit{nums}[\textit{stk}.\textit{top}()]\leq\textit{nums}[j]$, it means a ramp is formed at this point. We cyclically pop the top elements from the stack and update $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ represents the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["正序遍历将严格递减元素下标压入单调栈 stk"]
    A --> B["从右向左枚举右端点 j = n-1..0"]
    B --> C{"stk 非空且 nums[栈顶] ≤ nums[j]?"}
    C -->|"是"| D["弹出栈顶 i 并更新 ans = max(ans, j - i)"]
    D --> C
    C -->|"否"| B
    B --> Z(["遍历结束返回最大宽度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[962 Maximum Width Ramp.js](./962%20Maximum%20Width%20Ramp.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-width-ramp/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxWidthRamp(nums) {
    let [ans, n] = [0, nums.length];
    const stk = [];

    for (let i = 0; i < n - 1; i++) {
        if (stk.length === 0 || nums[stk.at(-1)] > nums[i]) {
            stk.push(i);
        }
    }

    for (let i = n - 1; i >= 0; i--) {
        while (stk.length && nums[stk.at(-1)] <= nums[i]) {
            ans = Math.max(ans, i - stk.pop());
        }
        if (stk.length === 0) break;
    }

    return ans;
}
```

### Go

> 源码：[962 Maximum Width Ramp.go](./962%20Maximum%20Width%20Ramp.go)

```go
// @desc see:https://leetcode.com/problems/maximum-width-ramp/description/

func maxWidthRamp(nums []int) int {
	n := len(nums)
	stk := []int{}
	for i, v := range nums {
		if len(stk) == 0 || nums[stk[len(stk)-1]] > v {
			stk = append(stk, i)
		}
	}
	ans := 0
	for i := n - 1; i >= 0; i-- {
		for len(stk) > 0 && nums[stk[len(stk)-1]] <= nums[i] {
			ans = max(ans, i-stk[len(stk)-1])
			stk = stk[:len(stk)-1]
		}
		if len(stk) == 0 {
			break
		}
	}
	return ans
}
```

### Rust

> 源码：[962 Maximum Width Ramp.rs](./962%20Maximum%20Width%20Ramp.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-width-ramp/description/

impl Solution {
    pub fn max_width_ramp(nums: Vec<i32>) -> i32 {
        let mut stack = Vec::new();
        for (i, &num) in (0_u32..).zip(&nums) {
            if stack.last().is_none_or(|&(_, top)| num < top) {
                stack.push((i, num));
            }
        }

        let mut result = 0;
        let mut j = nums.len() as u32;
        let mut max = i32::MIN;

        for &num in nums.iter().rev() {
            j -= 1;

            if num > max {
                max = num;

                while let Some(&(i, top)) = stack.last() {
                    if top <= num {
                        stack.pop();
                        result = result.max(j - i);
                    } else {
                        break;
                    }
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #962](https://leetcode.cn/problems/maximum-width-ramp/description/) · [LeetCode #962](https://leetcode.com/problems/maximum-width-ramp/description/)。
