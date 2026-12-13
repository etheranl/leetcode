# [946. 验证栈序列 (Validate Stack Sequences)](https://leetcode.cn/problems/validate-stack-sequences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/validate-stack-sequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/validate-stack-sequences/description/) | 源码：[JavaScript](./946%20Validate%20Stack%20Sequences.js) · [Go](./946%20Validate%20Stack%20Sequences.go) · [Rust](./946%20Validate%20Stack%20Sequences.rs)

## 题目描述

<p>给定&nbsp;<code>pushed</code>&nbsp;和&nbsp;<code>popped</code>&nbsp;两个序列，每个序列中的 <strong>值都不重复</strong>，只有当它们可能是在最初空栈上进行的推入 push 和弹出 pop 操作序列的结果时，返回 <code>true</code>；否则，返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>pushed = [1,2,3,4,5], popped = [4,5,3,2,1]
<strong>输出：</strong>true
<strong>解释：</strong>我们可以按以下顺序执行：
push(1), push(2), push(3), push(4), pop() -&gt; 4,
push(5), pop() -&gt; 5, pop() -&gt; 3, pop() -&gt; 2, pop() -&gt; 1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>pushed = [1,2,3,4,5], popped = [4,3,5,1,2]
<strong>输出：</strong>false
<strong>解释：</strong>1 不能在 2 之前弹出。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pushed.length &lt;= 1000</code></li>
	<li><code>0 &lt;= pushed[i] &lt;= 1000</code></li>
	<li><code>pushed</code> 的所有元素 <strong>互不相同</strong></li>
	<li><code>popped.length == pushed.length</code></li>
	<li><code>popped</code> 是 <code>pushed</code> 的一个排列</li>
</ul>

## 解题思路（中文）

### 方法一：栈模拟

> **思考**
>
> 判断 $\textit{popped}$ 是否为某次入栈顺序下的合法出栈。元素互不相同，按 $\textit{pushed}$ 入栈，栈顶与下一个应出元素相等就弹出。能弹出全部则序列合法。

我们遍历 $\textit{pushed}$ 数组，对于当前遍历到的元素 $x$，我们将其压入栈 $\textit{stk}$ 中，然后判断栈顶元素是否和 $\textit{popped}$ 数组中下一个要弹出的元素相等，如果相等，我们就将栈顶元素弹出并将 $\textit{popped}$ 数组中下一个要弹出的元素的索引 $i$ 加一。最后，如果要弹出的元素都能按照 $\textit{popped}$ 数组的顺序弹出，返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{pushed}$ 数组的长度。

## Solution Explanation (English)

### Solution 1: Stack Simulation

> **Thinking**
>
> Check whether $\textit{popped}$ is a valid pop sequence for $\textit{pushed}$. Values are unique, so push in given order and pop whenever the top matches the next needed pop. If every pop is consumed, the sequence is legal.

We iterate through the $\textit{pushed}$ array. For the current element $x$ being iterated, we push it into the stack $\textit{stk}$. Then, we check if the top element of the stack is equal to the next element to be popped in the $\textit{popped}$ array. If they are equal, we pop the top element from the stack and increment the index $i$ of the next element to be popped in the $\textit{popped}$ array. Finally, if all elements can be popped in the order specified by the $\textit{popped}$ array, return $\textit{true}$; otherwise, return $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{pushed}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 pushed 与 popped"]) --> A["初始化空栈 stk 与出栈指针 i=0"]
    A --> B["遍历 pushed 元素 x 并压入 stk"]
    B --> C{"stk 非空且栈顶 == popped[i]?"}
    C -->|"是"| D["弹出栈顶并将 i 加 1"]
    D --> C
    C -->|"否"| B
    B --> Z(["返回 i == popped.length"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[946 Validate Stack Sequences.js](./946%20Validate%20Stack%20Sequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/validate-stack-sequences/description/
 */

/**
 * @param {number[]} pushed
 * @param {number[]} popped
 * @return {boolean}
 */
var validateStackSequences = function (pushed, popped) {
    const stk = [];
    let i = 0;
    for (const x of pushed) {
        stk.push(x);
        while (stk.length && stk.at(-1) === popped[i]) {
            stk.pop();
            i++;
        }
    }
    return i === popped.length;
};
```

### Go

> 源码：[946 Validate Stack Sequences.go](./946%20Validate%20Stack%20Sequences.go)

```go
// @desc see:https://leetcode.com/problems/validate-stack-sequences/description/

func validateStackSequences(pushed []int, popped []int) bool {
	stk := []int{}
	i := 0
	for _, x := range pushed {
		stk = append(stk, x)
		for len(stk) > 0 && stk[len(stk)-1] == popped[i] {
			stk = stk[:len(stk)-1]
			i++
		}
	}
	return i == len(popped)
}
```

### Rust

> 源码：[946 Validate Stack Sequences.rs](./946%20Validate%20Stack%20Sequences.rs)

```rust
// @desc see:https://leetcode.com/problems/validate-stack-sequences/description/

impl Solution {
    pub fn validate_stack_sequences(pushed: Vec<i32>, popped: Vec<i32>) -> bool {
        let mut stk: Vec<i32> = Vec::new();
        let mut i = 0;
        for &x in &pushed {
            stk.push(x);
            while !stk.is_empty() && *stk.last().unwrap() == popped[i] {
                stk.pop();
                i += 1;
            }
        }
        i == popped.len()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #946](https://leetcode.cn/problems/validate-stack-sequences/description/) · [LeetCode #946](https://leetcode.com/problems/validate-stack-sequences/description/)。
