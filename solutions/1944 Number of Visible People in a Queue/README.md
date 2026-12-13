# [1944. 队列中可以看到的人数 (Number of Visible People in a Queue)](https://leetcode.cn/problems/number-of-visible-people-in-a-queue/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-visible-people-in-a-queue/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-visible-people-in-a-queue/description/) | 源码：[JavaScript](./1944%20Number%20of%20Visible%20People%20in%20a%20Queue.js) · [Go](./1944%20Number%20of%20Visible%20People%20in%20a%20Queue.go) · [Rust](./1944%20Number%20of%20Visible%20People%20in%20a%20Queue.rs)

## 题目描述

<p>有&nbsp;<code>n</code>&nbsp;个人排成一个队列，<strong>从左到右</strong>&nbsp;编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。给你以一个整数数组&nbsp;<code>heights</code>&nbsp;，每个整数 <strong>互不相同</strong>，<code>heights[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个人的高度。</p>

<p>一个人能 <strong>看到</strong> 他右边另一个人的条件是这两人之间的所有人都比他们两人 <strong>矮</strong>&nbsp;。更正式的，第&nbsp;<code>i</code>&nbsp;个人能看到第&nbsp;<code>j</code>&nbsp;个人的条件是&nbsp;<code>i &lt; j</code>&nbsp;且&nbsp;<code>min(heights[i], heights[j]) &gt; max(heights[i+1], heights[i+2], ..., heights[j-1])</code>&nbsp;。</p>

<p>请你返回一个长度为 <code>n</code>&nbsp;的数组<em>&nbsp;</em><code>answer</code><em>&nbsp;</em>，其中<em>&nbsp;</em><code>answer[i]</code><em>&nbsp;</em>是第&nbsp;<code>i</code>&nbsp;个人在他右侧队列中能&nbsp;<strong>看到</strong>&nbsp;的&nbsp;<strong>人数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/queue-plane.jpg" style="width: 600px; height: 247px;" /></p>

<pre>
<b>输入：</b>heights = [10,6,8,5,11,9]
<b>输出：</b>[3,1,2,1,1,0]
<strong>解释：</strong>
第 0 个人能看到编号为 1 ，2 和 4 的人。
第 1 个人能看到编号为 2 的人。
第 2 个人能看到编号为 3 和 4 的人。
第 3 个人能看到编号为 4 的人。
第 4 个人能看到编号为 5 的人。
第 5 个人谁也看不到因为他右边没人。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>heights = [5,1,2,3,10]
<b>输出：</b>[4,1,1,1,0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == heights.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= heights[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>heights</code>&nbsp;中所有数 <strong>互不相同</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> $i$ 能看到 $j$，当且仅当中间的人都更矮。对每个 $i$ 向右扫描最坏 $O(n^2)$。
>
> 从右向左看， $i$ 右侧可见者高度严格递增。单调栈自栈顶向栈底递增：弹出所有更矮者并计数，若栈仍非空再加一（被更高者挡住）。
>
> 每人至多入栈出栈一次，总时间线性。

我们观察发现，对于第 $i$ 个人来说，他能看到的人一定是按从左到右高度严格单调递增的。

因此，我们可以倒序遍历数组 $\textit{heights}$，用一个从栈顶到栈底单调递增的栈 $\textit{stk}$ 记录已经遍历过的人的高度。

对于第 $i$ 个人，如果栈不为空并且栈顶元素小于 $\textit{heights}[i]$，累加当前第 $i$ 个人能看到的人数，然后将栈顶元素出栈，直到栈为空或者栈顶元素大于等于 $\textit{heights}[i]$。如果此时栈不为空，说明栈顶元素大于等于 $\textit{heights}[i]$，那么第 $i$ 个人能看到的人数还要再加 $1$。

接下来，我们将 $\textit{heights}[i]$ 入栈，继续遍历下一个人。

遍历结束后，返回答案数组 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{heights}$ 的长度。

相似题目：

- [2282. 在一个网格中可以看到的人数](https://github.com/doocs/leetcode/blob/main/solution/2200-2299/2282.Number%20of%20People%20That%20Can%20Be%20Seen%20in%20a%20Grid/README.md)

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> Person $i$ sees $j$ iff everyone in between is shorter. A rightward scan per $i$ is $O(n^2)$.
>
> Visible heights to the right of $i$ are strictly increasing. A stack increasing from top to bottom pops every shorter person (each counts) and, if someone remains, adds one more blocked by a taller person.
>
> Each height enters and leaves the stack once.

We observe that for the $i$-th person, the people he can see must be strictly increasing in height from left to right.

Therefore, we can traverse the array $\textit{heights}$ in reverse order, using a stack $\textit{stk}$ that is monotonically increasing from top to bottom to record the heights of the people we have traversed.

For the $i$-th person, if the stack is not empty and the top element of the stack is less than $\textit{heights}[i]$, we increment the count of people the $i$-th person can see, then pop the top element of the stack, until the stack is empty or the top element of the stack is greater than or equal to $\textit{heights}[i]$. If the stack is not empty at this point, it means the top element of the stack is greater than or equal to $\textit{heights}[i]$, so we increment the count of people the $i$-th person can see by 1.

Next, we push $\textit{heights}[i]$ onto the stack and continue to the next person.

After traversing, we return the answer array $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{heights}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入身高数组 heights"]) --> A["初始化结果数组 ans 与单调递减栈 stk"]
    A --> B["从右向左倒序遍历 i = n-1..0"]
    B --> C{"栈非空且栈顶身高 小于 heights[i]?"}
    C -->|"是"| D["弹出矮者并令 ans[i] 加 1"]
    D --> C
    C -->|"否"| E["若栈仍非空则可见挡住者 ans[i] 加 1，将 heights[i] 入栈"]
    E --> F{"遍历完所有人?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1944 Number of Visible People in a Queue.js](./1944%20Number%20of%20Visible%20People%20in%20a%20Queue.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-visible-people-in-a-queue/description/
 */

/**
 * @param {number[]} heights
 * @return {number[]}
 */
function canSeePersonsCount(heights) {
    const n = heights.length;
    const ans = new Array(n).fill(0);
    const stk = [];
    for(let i = n - 1; ~i; --i){
        while(stk.length && stk.at(-1) < heights[i]){
            ++ans[i];
            stk.pop();
        }
        if (stk.length) {
            ++ans[i];
        }
        stk.push(heights[i]);
    }
    return ans;
}
```

### Go

> 源码：[1944 Number of Visible People in a Queue.go](./1944%20Number%20of%20Visible%20People%20in%20a%20Queue.go)

```go
// @desc see:https://leetcode.com/problems/number-of-visible-people-in-a-queue/description/

func canSeePersonsCount(heights []int) []int {
	n := len(heights)
	ans := make([]int, n)
	stk := []int{}
	for i := n - 1; i >= 0; i-- {
		for len(stk) > 0 && stk[len(stk)-1] < heights[i] {
			ans[i]++
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			ans[i]++
		}
		stk = append(stk, heights[i])
	}
	return ans
}
```

### Rust

> 源码：[1944 Number of Visible People in a Queue.rs](./1944%20Number%20of%20Visible%20People%20in%20a%20Queue.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-visible-people-in-a-queue/description/

impl Solution {
    pub fn can_see_persons_count(heights: Vec<i32>) -> Vec<i32> {
        let n = heights.len();
        let mut ans = vec![0; n];
        let mut stack = Vec::new();
        for i in (0..n).rev() {
            while !stack.is_empty() {
                ans[i] += 1;
                if heights[i] <= heights[*stack.last().unwrap()] {
                    break;
                }
                stack.pop();
            }
            stack.push(i);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1944](https://leetcode.cn/problems/number-of-visible-people-in-a-queue/description/) · [LeetCode #1944](https://leetcode.com/problems/number-of-visible-people-in-a-queue/description/)。
