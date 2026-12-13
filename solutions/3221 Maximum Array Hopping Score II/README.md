# [3221. 最大数组跳跃得分 II (Maximum Array Hopping Score II) 🔒](https://leetcode.cn/problems/maximum-array-hopping-score-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-array-hopping-score-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-array-hopping-score-ii/description/) | 源码：[JavaScript](./3221%20Maximum%20Array%20Hopping%20Score%20II.js) · [Go](./3221%20Maximum%20Array%20Hopping%20Score%20II.go) · [Rust](./3221%20Maximum%20Array%20Hopping%20Score%20II.rs)

## 题目描述

<p>给定一个数组&nbsp;<code>nums</code>，你必须从索引 0 开始跳跃，直到到达数组的最后一个元素，使得获取 <strong>最大</strong> 分数。</p>

<p>每一次 <strong>跳跃</strong> 中，你可以从下标&nbsp;<code>i</code>&nbsp;跳到一个&nbsp;<code>j &gt; i</code>&nbsp;的下标，并且可以得到&nbsp;<code>(j - i) * nums[j]</code>&nbsp;的分数。</p>

<p>返回你能够取得的最大分数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><b>输入：</b>nums = [1,5,8]</p>

<p><b>输出：</b>16</p>

<p><strong>解释：</strong></p>

<p>有两种可能的方法可以到达最后一个元素：</p>

<ul>
	<li><code>0 -&gt; 1 -&gt; 2</code> 得分为&nbsp;<code>(1 - 0) * 5 + (2 - 1) * 8 = 13</code>。</li>
	<li><code>0 -&gt; 2</code> 得分为&nbsp;<code>(2 - 0) * 8 =&nbsp;16</code>。</li>
</ul>

<p><strong>示例 2：</strong></p>

<p><b>输入：</b>nums = [4,5,2,8,9,1,3]</p>

<p><b>输出：</b>42</p>

<p><strong>解释：</strong></p>

<p>我们可以按&nbsp;<code>0 -&gt; 4 -&gt; 6</code>&nbsp;进行跳跃，得分为&nbsp;<code>(4 - 0) * 9 + (6 - 4) * 3 = 42</code>。</p>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 跳跃得分规则与「数组跳跃得分 I」相同，但本题规模更大，平方 DP 无法使用。最优仍是每次跳到后方下一个不小于当前值的位置。
>
> 单调递减栈扫出这条下标链，再从 $0$ 沿栈中下标累加 $\textit{nums}[j]\times(j-i)$。线性时间，无需记忆化。

我们观察发现，对于当前位置 $i$，我们应该跳到下一个值最大的位置 $j$，这样才能获得最大的分数。

因此，我们遍历数组 $\textit{nums}$，维护一个从栈底到栈顶单调递减的栈 $\textit{stk}$。对于当前遍历到的位置 $i$，如果栈顶元素对应的值小于等于 $\textit{nums}[i]$，我们就不断地弹出栈顶元素，直到栈为空或者栈顶元素对应的值大于 $\textit{nums}[i]$，然后将 $i$ 入栈。

然后，我们初始化答案 $\textit{ans}$ 和当前位置 $i = 0$，遍历栈中的元素，每次取出栈顶元素 $j$，更新答案 $\textit{ans} += \textit{nums}[j] \times (j - i)$，然后更新 $i = j$。

最后返回答案 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> The jump score is the same as Maximum Array Hopping Score I, but the limits rule out quadratic DP. The optimum is still to jump to the next value no smaller than the current one.
>
> A decreasing stack extracts that index chain; from $0$, add $\textit{nums}[j]\times(j-i)$ along the stack. The time is linear and needs no memoization.

We observe that for the current position $i$, we should jump to the next position $j$ with the maximum value to obtain the maximum score.

Therefore, we traverse the array $\textit{nums}$, maintaining a stack $\textit{stk}$ that is monotonically decreasing from the bottom to the top of the stack. For the current position $i$ being traversed, if the value corresponding to the top element of the stack is less than or equal to $\textit{nums}[i]$, we continuously pop the top element of the stack until the stack is empty or the value corresponding to the top element of the stack is greater than $\textit{nums}[i]$, and then push $i$ into the stack.

Next, we initialize the answer $\textit{ans}$ and the current position $i = 0$, traverse the elements in the stack, each time taking out the top element $j$, updating the answer $\textit{ans} += \textit{nums}[j] \times (j - i)$, and then updating $i = j$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化空单调递减栈 stk"]
    A --> B["从左遍历下标 i 与 nums[i]"]
    B --> C{"栈非空且 nums[栈顶] ≤ nums[i]?"}
    C -->|"是"| D["弹出栈顶下标"]
    D --> C
    C -->|"否"| E["下标 i 入栈 stk"]
    E --> F{"是否遍历完 nums?"}
    F -->|"否"| B
    F -->|"是"| Z(["沿栈下标累加 (j - i) × nums[j] 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3221 Maximum Array Hopping Score II.js](./3221%20Maximum%20Array%20Hopping%20Score%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-array-hopping-score-ii/description/
 */

function maxScore(nums) {
    const stk = [];
    for(let i = 0; i < nums.length; ++i){
        while(stk.length && nums[stk.at(-1)] <= nums[i]){
            stk.pop();
        }
        stk.push(i);
    }
    let ans = 0;
    let i = 0;
    for (const j of stk){
        ans += (j - i) * nums[j];
        i = j;
    }
    return ans;
}
```

### Go

> 源码：[3221 Maximum Array Hopping Score II.go](./3221%20Maximum%20Array%20Hopping%20Score%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-array-hopping-score-ii/description/

func maxScore(nums []int) (ans int64) {
	stk := []int{}
	for i, x := range nums {
		for len(stk) > 0 && nums[stk[len(stk)-1]] <= x {
			stk = stk[:len(stk)-1]
		}
		stk = append(stk, i)
	}
	i := 0
	for _, j := range stk {
		ans += int64((j - i) * nums[j])
		i = j
	}
	return
}
```

### Rust

> 源码：[3221 Maximum Array Hopping Score II.rs](./3221%20Maximum%20Array%20Hopping%20Score%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-array-hopping-score-ii/description/

impl Solution {
    pub fn max_score(nums: Vec<i32>) -> i64 {
        let mut stk: Vec<usize> = Vec::new();
        for (i, &x) in nums.iter().enumerate() {
            while let Some(&top) = stk.last() {
                if nums[top] <= x {
                    stk.pop();
                } else {
                    break;
                }
            }
            stk.push(i);
        }
        let mut ans = 0i64;
        let mut i = 0;
        for j in stk {
            ans += (j - i) as i64 * nums[j] as i64;
            i = j;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3221](https://leetcode.cn/problems/maximum-array-hopping-score-ii/description/) · [LeetCode #3221](https://leetcode.com/problems/maximum-array-hopping-score-ii/description/)。
