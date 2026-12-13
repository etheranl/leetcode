# [3113. 边界元素是最大值的子数组数目 (Find the Number of Subarrays Where Boundary Elements Are Maximum)](https://leetcode.cn/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`二分查找`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/description/) | 源码：[JavaScript](./3113%20Find%20the%20Number%20of%20Subarrays%20Where%20Boundary%20Elements%20Are%20Maximum.js) · [Go](./3113%20Find%20the%20Number%20of%20Subarrays%20Where%20Boundary%20Elements%20Are%20Maximum.go) · [Rust](./3113%20Find%20the%20Number%20of%20Subarrays%20Where%20Boundary%20Elements%20Are%20Maximum.rs)

## 题目描述

<p>给你一个 <strong>正</strong>&nbsp;整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>请你求出&nbsp;<code>nums</code>&nbsp;中有多少个子数组，满足子数组中&nbsp;<strong>第一个</strong>&nbsp;和 <strong>最后一个</strong>&nbsp;元素都是这个子数组中的 <strong>最大</strong>&nbsp;值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,4,3,3,2]</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><strong>解释：</strong></p>

<p>总共有 6 个子数组满足第一个元素和最后一个元素都是子数组中的最大值：</p>

<ul>
	<li>子数组&nbsp;<code>[<u><em><strong>1</strong></em></u>,4,3,3,2]</code>&nbsp;，最大元素为 1 ，第一个和最后一个元素都是 1 。</li>
	<li>子数组&nbsp;<code>[1,<u><em><strong>4</strong></em></u>,3,3,2]</code>&nbsp;，最大元素为 4 ，第一个和最后一个元素都是 4 。</li>
	<li>子数组&nbsp;<code>[1,4,<u><em><strong>3</strong></em></u>,3,2]</code>&nbsp;，最大元素为 3 ，第一个和最后一个元素都是 3 。</li>
	<li>子数组&nbsp;<code>[1,4,3,<u><em><strong>3</strong></em></u>,2]</code>&nbsp;，最大元素为 3 ，第一个和最后一个元素都是 3 。</li>
	<li>子数组&nbsp;<code>[1,4,3,3,<u><em><strong>2</strong></em></u>]</code>&nbsp;，最大元素为 2 ，第一个和最后一个元素都是 2 。</li>
	<li>子数组&nbsp;<code>[1,4,<u><em><strong>3,3</strong></em></u>,2]</code>&nbsp;，最大元素为 3 ，第一个和最后一个元素都是 3 。</li>
</ul>

<p>所以我们返回 6 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,3,3]</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><strong>解释：</strong></p>

<p>总共有 6 个子数组满足第一个元素和最后一个元素都是子数组中的最大值：</p>

<ul>
	<li>子数组 <code>[<u><em><strong>3</strong></em></u>,3,3]</code>&nbsp;，最大元素为 3&nbsp;，第一个和最后一个元素都是 3&nbsp;。</li>
	<li>子数组 <code>[3,<u><em><strong>3</strong></em></u>,3]</code>&nbsp;，最大元素为 3&nbsp;，第一个和最后一个元素都是 3&nbsp;。</li>
	<li>子数组 <code>[3,3,<u><em><strong>3</strong></em></u>]</code>&nbsp;，最大元素为 3&nbsp;，第一个和最后一个元素都是 3&nbsp;。</li>
	<li>子数组 <code>[<u><em><strong>3,3</strong></em></u>,3]</code>&nbsp;，最大元素为 3&nbsp;，第一个和最后一个元素都是 3&nbsp;。</li>
	<li>子数组 <code>[3,<u><em><strong>3,3</strong></em></u>]</code>&nbsp;，最大元素为 3&nbsp;，第一个和最后一个元素都是 3&nbsp;。</li>
	<li>子数组 <code>[<u><em><strong>3,3,3</strong></em></u>]</code>&nbsp;，最大元素为 3&nbsp;，第一个和最后一个元素都是 3&nbsp;。</li>
</ul>

<p>所以我们返回 6 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code>&nbsp;中只有一个子数组&nbsp;<code>[<em><strong>1</strong></em>]</code>&nbsp;，最大元素为 1 ，第一个和最后一个元素都是 1 。</p>

<p>所以我们返回 1 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 合法子数组要求两端相等且为区间最大值。枚举两端再检查中间最大值，时间为 $O(n^2)$，在 $n$ 较大时偏慢。
>
> 以当前值 $x$ 为两端时，中间不能出现更大的数。从左扫描时，上一个更大元素会隔断所有以 $x$ 为右端的更长段。
>
> 维护单调递减栈，栈中记录值及其连续可延伸次数。弹出所有小于 $x$ 的段后，若栈顶等于 $x$ 则次数加一，否则新开一段。每次把栈顶次数加入答案，即统计了全部以 $x$ 为右边界的合法子数组。

我们考虑以数组 $\textit{nums}$ 中的每个元素 $x$ 作为子数组的边界元素且最大值的情况。

每个长度为 $1$ 的子数组都满足条件，而对于长度大于 $1$ 的子数组，子数组中的所有元素都不能大于边界元素 $x$，我们可以用单调栈来实现。

我们维护一个从栈底到栈顶单调递减的栈，单调栈的每个元素是一个二元组 $[x, \textit{cnt}]$，表示元素 $x$ 且以 $x$ 为边界元素且最大值的子数组的个数为 $\textit{cnt}$。

我们从左到右遍历数组 $\textit{nums}$，对于每个元素 $x$，我们不断地将栈顶元素弹出，直到栈为空或者栈顶元素的第一个元素大于等于 $x$。如果栈为空，或者栈顶元素的第一个元素大于 $x$，说明当前遇到第一个边界元素为 $x$ 且最大值的子数组，该子数组的长度为 $1$，所以我们将 $[x, 1]$ 入栈。如果栈顶元素的第一个元素等于 $x$，说明当前遇到的边界元素为 $x$ 且最大值的子数组，我们将栈顶元素的第二个元素加 $1$。然后，我们将栈顶元素的第二个元素加到答案中。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> A valid subarray has equal endpoints that are also the maximum. Checking the middle maximum for every pair is $O(n^2)$ and too slow for large $n$.
>
> When both ends equal $x$, nothing larger may appear in between. The previous strictly greater value cuts every longer candidate ending at the current $x$.
>
> Keep a decreasing stack of values and how many times they can extend. After popping smaller runs, either increment the top when it equals $x$ or start a new run. Adding the top count at each step enumerates every valid subarray ending here.

We consider each element $x$ in the array $\textit{nums}$ as the boundary element and the maximum value of the subarray.

Each subarray of length $1$ meets the condition, and for subarrays with length greater than $1$, all elements in the subarray cannot be greater than the boundary element $x$. We can implement this with a monotonic stack.

We maintain a stack that decreases monotonically from the bottom to the top. Each element in the monotonic stack is a pair $[x, \textit{cnt}]$, representing the element $x$ and the count $\textit{cnt}$ of subarrays with $x$ as the boundary element and the maximum value.

We traverse the array $\textit{nums}$ from left to right. For each element $x$, we continuously pop the top element of the stack until the stack is empty or the first element of the top element of the stack is greater than or equal to $x$. If the stack is empty, or the first element of the top element of the stack is greater than $x$, it means that we have encountered the first subarray with $x$ as the boundary element and the maximum value, and the length of this subarray is $1$, so we push $[x, 1]$ into the stack. If the first element of the top element of the stack is equal to $x$, it means that we have encountered a subarray with $x$ as the boundary element and the maximum value, and we add $1$ to the second element of the top element of the stack. Then, we add the second element of the top element of the stack to the answer.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化单调递减栈 stk 存 [值, 次数]"]
    A --> B["遍历 x 并弹出栈顶严格小于 x 的元素"]
    B --> C{"栈空或栈顶值大于 x?"}
    C -->|"是"| D["压入新段 [x, 1]"]
    C -->|"否"| E["栈顶值等于 x, 栈顶次数加 1"]
    D --> F["将栈顶次数累加到 ans"]
    E --> F
    F --> Z(["返回合法子数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3113 Find the Number of Subarrays Where Boundary Elements Are Maximum.js](./3113%20Find%20the%20Number%20of%20Subarrays%20Where%20Boundary%20Elements%20Are%20Maximum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function numberOfSubarrays(nums) {
    const stk = [];
    let ans = 0;
    for (const x of nums){
        while(stk.length > 0 && stk.at(-1)[0] < x){
            stk.pop();
        }
        if (stk.length === 0 || stk.at(-1)[0] > x) {
            stk.push([
                x,
                1
            ]);
        } else {
            stk.at(-1)[1]++;
        }
        ans += stk.at(-1)[1];
    }
    return ans;
}
```

### Go

> 源码：[3113 Find the Number of Subarrays Where Boundary Elements Are Maximum.go](./3113%20Find%20the%20Number%20of%20Subarrays%20Where%20Boundary%20Elements%20Are%20Maximum.go)

```go
// @desc see:https://leetcode.com/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/description/

func numberOfSubarrays(nums []int) (ans int64) {
	stk := [][2]int{}
	for _, x := range nums {
		for len(stk) > 0 && stk[len(stk)-1][0] < x {
			stk = stk[:len(stk)-1]
		}
		if len(stk) == 0 || stk[len(stk)-1][0] > x {
			stk = append(stk, [2]int{x, 1})
		} else {
			stk[len(stk)-1][1]++
		}
		ans += int64(stk[len(stk)-1][1])
	}
	return
}
```

### Rust

> 源码：[3113 Find the Number of Subarrays Where Boundary Elements Are Maximum.rs](./3113%20Find%20the%20Number%20of%20Subarrays%20Where%20Boundary%20Elements%20Are%20Maximum.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/description/

impl Solution {
    pub fn number_of_subarrays(nums: Vec<i32>) -> i64 {
        let mut stk: Vec<(i32, i64)> = Vec::new();
        let mut ans = 0i64;
        for x in nums {
            while let Some(&(top, _)) = stk.last() {
                if top < x {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(last) = stk.last_mut().filter(|(top, _)| *top == x) {
                last.1 += 1;
            } else {
                stk.push((x, 1));
            }
            ans += stk.last().unwrap().1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3113](https://leetcode.cn/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/description/) · [LeetCode #3113](https://leetcode.com/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/description/)。
