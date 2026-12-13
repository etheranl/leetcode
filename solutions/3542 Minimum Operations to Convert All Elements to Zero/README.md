# [3542. 将所有元素变为 0 的最少操作次数 (Minimum Operations to Convert All Elements to Zero)](https://leetcode.cn/problems/minimum-operations-to-convert-all-elements-to-zero/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`哈希表`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-convert-all-elements-to-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-convert-all-elements-to-zero/description/) | 源码：[JavaScript](./3542%20Minimum%20Operations%20to%20Convert%20All%20Elements%20to%20Zero.js) · [Go](./3542%20Minimum%20Operations%20to%20Convert%20All%20Elements%20to%20Zero.go) · [Rust](./3542%20Minimum%20Operations%20to%20Convert%20All%20Elements%20to%20Zero.rs)

## 题目描述

<p>给你一个大小为 <code>n</code> 的 <strong>非负</strong>&nbsp;整数数组 <code>nums</code>&nbsp;。你的任务是对该数组执行若干次（可能为 0 次）操作，使得&nbsp;<strong>所有&nbsp;</strong>元素都变为 0。</p>

<p>在一次操作中，你可以选择一个子数组 <code>[i, j]</code>（其中 <code>0 &lt;= i &lt;= j &lt; n</code>），将该子数组中所有&nbsp;<strong>最小的非负整数&nbsp;</strong>的设为 0。</p>

<p>返回使整个数组变为 0 所需的<strong>最少</strong>操作次数。</p>
一个&nbsp;<strong>子数组&nbsp;</strong>是数组中的一段连续元素。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [0,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>选择子数组 <code>[1,1]</code>（即 <code>[2]</code>），其中最小的非负整数是 2。将所有 2 设为 0，结果为 <code>[0,0]</code>。</li>
	<li>因此，所需的最少操作次数为 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [3,1,2,1]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>选择子数组 <code>[1,3]</code>（即 <code>[1,2,1]</code>），最小非负整数是 1。将所有 1 设为 0，结果为 <code>[3,0,2,0]</code>。</li>
	<li>选择子数组 <code>[2,2]</code>（即 <code>[2]</code>），将 2 设为 0，结果为 <code>[3,0,0,0]</code>。</li>
	<li>选择子数组 <code>[0,0]</code>（即 <code>[3]</code>），将 3 设为 0，结果为 <code>[0,0,0,0]</code>。</li>
	<li>因此，最少操作次数为 3。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,1,2,1,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>选择子数组 <code>[0,5]</code>（即 <code>[1,2,1,2,1,2]</code>），最小非负整数是 1。将所有 1 设为 0，结果为 <code>[0,2,0,2,0,2]</code>。</li>
	<li>选择子数组 <code>[1,1]</code>（即 <code>[2]</code>），将 2 设为 0，结果为 <code>[0,0,0,2,0,2]</code>。</li>
	<li>选择子数组 <code>[3,3]</code>（即 <code>[2]</code>），将 2 设为 0，结果为 <code>[0,0,0,0,0,2]</code>。</li>
	<li>选择子数组 <code>[5,5]</code>（即 <code>[2]</code>），将 2 设为 0，结果为 <code>[0,0,0,0,0,0]</code>。</li>
	<li>因此，最少操作次数为 4。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 操作总是把当前最小的正值整段清零；被更小值隔开的相同值不能一次消除。若对每个值扫描所在段，容易落到平方级。
>
> 维护单调递增栈：遇到更小的 $x$ 时，弹出的每个栈顶对应一次独立操作；相同值可并入栈顶而不增答案。扫完后栈中剩余元素各计一次。

根据题意，我们应该把数字中最小的数先变成 $0$，再把次小的数变成 $0$，依此类推。在这里过程中，如果两个数之间有更小的数隔开，那么它们需要额外的一次操作才能变成 $0$。

我们可以维护一个从栈底到栈顶单调递增的栈 $\textit{stk}$，遍历数组 $\textit{nums}$ 中的每个数 $x$：

- 当栈顶元素大于 $x$ 时，说明 $x$ 将栈顶元素隔开了，我们需要把栈顶元素弹出，并将答案加 $1$，直到栈顶元素不大于 $x$ 为止。
- 如果 $x$ 不为 $0$，且栈为空或者栈顶元素不等于 $x$，则将 $x$ 入栈。

遍历结束后，栈中剩余的元素都需要额外的一次操作才能变成 $0$，因此我们将答案加上栈的大小即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> An operation zeroes a whole run of the current minimum. Equal values split by a smaller one need separate operations. Scanning every value’s segments can become quadratic.
>
> Keep a strictly increasing stack. A new smaller $x$ pops each larger top as one operation; a duplicate of the top merges without increasing the answer. Leftover stack entries each cost one more operation.

According to the problem description, we should first convert the smallest numbers to $0$, then the second smallest numbers to $0$, and so on. During this process, if two numbers are separated by smaller numbers, they require an additional operation to become $0$.

We can maintain a monotonically increasing stack $\textit{stk}$ from bottom to top, and traverse each number $x$ in the array $\textit{nums}$:

- When the top element of the stack is greater than $x$, it means $x$ separates the top element. We need to pop the top element and increment the answer by $1$, continuing until the top element is not greater than $x$.
- If $x$ is not $0$, and the stack is empty or the top element is not equal to $x$, then push $x$ onto the stack.

After traversal, the remaining elements in the stack all require an additional operation to become $0$, so we add the size of the stack to the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化单调递增栈 stk 与操作数 ans = 0"]
    A --> B["遍历元素 x 并与栈顶比较"]
    B --> C{"栈非空且栈顶大于 x?"}
    C -->|"是"| D["弹出栈顶元素并令 ans 加 1"]
    D --> C
    C -->|"否"| E{"x ≠ 0 且不等于栈顶?"}
    E -->|"是"| F["将 x 压入单调栈"]
    E -->|"否"| G["忽略重复值或 0"]
    F --> Z(["循环结束累加栈长返回 ans"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3542 Minimum Operations to Convert All Elements to Zero.js](./3542%20Minimum%20Operations%20to%20Convert%20All%20Elements%20to%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-convert-all-elements-to-zero/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    const stk = [];
    let ans = 0;
    for (const x of nums){
        while(stk.length > 0 && stk[stk.length - 1] > x){
            ans++;
            stk.pop();
        }
        if (x !== 0 && (stk.length === 0 || stk[stk.length - 1] !== x)) {
            stk.push(x);
        }
    }
    ans += stk.length;
    return ans;
}
```

### Go

> 源码：[3542 Minimum Operations to Convert All Elements to Zero.go](./3542%20Minimum%20Operations%20to%20Convert%20All%20Elements%20to%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-convert-all-elements-to-zero/description/

func minOperations(nums []int) int {
	stk := []int{}
	ans := 0
	for _, x := range nums {
		for len(stk) > 0 && stk[len(stk)-1] > x {
			ans++
			stk = stk[:len(stk)-1]
		}
		if x != 0 && (len(stk) == 0 || stk[len(stk)-1] != x) {
			stk = append(stk, x)
		}
	}
	ans += len(stk)
	return ans
}
```

### Rust

> 源码：[3542 Minimum Operations to Convert All Elements to Zero.rs](./3542%20Minimum%20Operations%20to%20Convert%20All%20Elements%20to%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-convert-all-elements-to-zero/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut stk = Vec::new();
        let mut ans = 0;
        for &x in nums.iter() {
            while let Some(&last) = stk.last() {
                if last > x {
                    ans += 1;
                    stk.pop();
                } else {
                    break;
                }
            }
            if x != 0 && (stk.is_empty() || *stk.last().unwrap() != x) {
                stk.push(x);
            }
        }
        ans += stk.len() as i32;
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3542](https://leetcode.cn/problems/minimum-operations-to-convert-all-elements-to-zero/description/) · [LeetCode #3542](https://leetcode.com/problems/minimum-operations-to-convert-all-elements-to-zero/description/)。
