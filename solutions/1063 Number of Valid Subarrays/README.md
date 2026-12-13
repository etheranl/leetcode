# [1063. 有效子数组的数目 (Number of Valid Subarrays) 🔒](https://leetcode.cn/problems/number-of-valid-subarrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-valid-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-valid-subarrays/description/) | 源码：[JavaScript](./1063%20Number%20of%20Valid%20Subarrays.js) · [Go](./1063%20Number%20of%20Valid%20Subarrays.go) · [Rust](./1063%20Number%20of%20Valid%20Subarrays.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>&nbsp;，返回满足下面条件的&nbsp;<em>非空、连续</em><strong>&nbsp;子数组</strong>的数目：</p>

<ul>
	<li><strong>子数组&nbsp;</strong>是数组的 <strong>连续</strong> 部分。</li>
	<li><em>子数组最左边的元素不大于子数组中的其他元素</em>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,4,2,5,3]
<strong>输出：</strong>11
<strong>解释：</strong>有 11 个有效子数组，分别是：[1],[4],[2],[5],[3],[1,4],[2,5],[1,4,2],[2,5,3],[1,4,2,5],[1,4,2,5,3] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,1]
<strong>输出：</strong>3
<strong>解释：</strong>有 3 个有效子数组，分别是：[3],[2],[1] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,2]
<strong>输出：</strong>6
<strong>解释：</strong>有 6 个有效子数组，分别为是：[2],[2],[2],[2,2],[2,2],[2,2,2] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 子数组合法当且仅当左端是最小值。对每个左端 $i$，右端可延伸到下一个更小元素之前。 $n\le 5\times 10^4$，应在线性时间内求出每个 $i$ 右侧第一个更小位置。
>
> 从右往左维护递增的下标栈，弹出所有不小于 $\textit{nums}[i]$ 的栈顶后，栈顶（或 $n$）即为边界，贡献为边界减 $i$。
>
> 先写入 $\textit{right}[i]$ 再求和，与定义一致。

题目实际上是求解每个位置 $i$ 的右边第一个小于 $\textit{nums}[i]$ 的位置 $j$，那么以 $i$ 为左端点的有效子数组的个数就是 $j - i$。

我们可以使用单调栈来求解右边第一个小于 $\textit{nums}[i]$ 的位置 $j$，具体做法是从右往左遍历数组，维护一个从栈顶到栈底严格单调递减的栈。如果栈不为空，并且栈顶元素大于等于 $\textit{nums}[i]$，那么就将栈顶元素出栈，直到栈为空或者栈顶元素小于 $\textit{nums}[i]$，此时栈顶元素就是右边第一个小于 $\textit{nums}[i]$ 的位置 $j$，如果栈为空，那么 $j = n$。

接下来，我们将 $i$ 入栈，继续遍历数组，直到遍历结束，最后我们就可以得到每个位置 $i$ 的右边第一个小于 $\textit{nums}[i]$ 的位置 $j$，从而得到以 $i$ 为左端点的有效子数组的个数 $j-i$，将所有的 $j-i$ 累加即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subarray is valid iff its left end is the minimum. For each $i$ the right end may extend up to the next strictly smaller value. $n\le 5\times 10^4$ needs a linear next-smaller scan.
>
> A decreasing index stack from the right pops every top that is not smaller than $\textit{nums}[i]$; the new top (or $n$) is the boundary and contributes that index minus $i$.
>
> Storing $\textit{right}[i]$ and summing matches the definition.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums"]) --> A["初始化 right[i] = n 与空单调递增栈 stk"]
    A --> B["从右向左遍历下标 i = n - 1 到 0"]
    B --> C{"栈非空且 nums[stk.top] ≥ nums[i]?"}
    C -->|"是"| D["弹出栈顶元素"]
    D --> C
    C -->|"否"| E["若栈非空记 right[i] = stk.top，再将 i 入栈"]
    E -->|"继续左移"| B
    B -->|"遍历结束"| Z(["累加所有 right[i] - i 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1063 Number of Valid Subarrays.js](./1063%20Number%20of%20Valid%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-valid-subarrays/description/
 */

function validSubarrays(nums) {
    const n = nums.length;
    const right = Array(n).fill(n);
    const stk = [];
    for(let i = n - 1; ~i; --i){
        while(stk.length && nums[stk.at(-1)] >= nums[i]){
            stk.pop();
        }
        if (stk.length) {
            right[i] = stk.at(-1);
        }
        stk.push(i);
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans += right[i] - i;
    }
    return ans;
}
```

### Go

> 源码：[1063 Number of Valid Subarrays.go](./1063%20Number%20of%20Valid%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/number-of-valid-subarrays/description/

func validSubarrays(nums []int) (ans int) {
	n := len(nums)
	right := make([]int, n)
	for i := range right {
		right[i] = n
	}
	stk := []int{}
	for i := n - 1; i >= 0; i-- {
		for len(stk) > 0 && nums[stk[len(stk)-1]] >= nums[i] {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			right[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	for i, j := range right {
		ans += j - i
	}
	return
}
```

### Rust

> 源码：[1063 Number of Valid Subarrays.rs](./1063%20Number%20of%20Valid%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-valid-subarrays/description/

impl Solution {
    pub fn valid_subarrays(nums: Vec<i32>) -> i32 {
        let mut stack = vec![];
        let mut res = 0;
        for x in nums {
            while let Some(&top) = stack.last() {
                if top > x {
                    stack.pop();
                } else {
                    break;
                }
            }
            stack.push(x);
            res += stack.len();
        }
        res as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1063](https://leetcode.cn/problems/number-of-valid-subarrays/description/) · [LeetCode #1063](https://leetcode.com/problems/number-of-valid-subarrays/description/)。
