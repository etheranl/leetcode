# [1441. 用栈操作构建数组 (Build an Array With Stack Operations)](https://leetcode.cn/problems/build-an-array-with-stack-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/build-an-array-with-stack-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/build-an-array-with-stack-operations/description/) | 源码：[JavaScript](./1441%20Build%20an%20Array%20With%20Stack%20Operations.js) · [Go](./1441%20Build%20an%20Array%20With%20Stack%20Operations.go) · [Rust](./1441%20Build%20an%20Array%20With%20Stack%20Operations.rs)

## 题目描述

<p>给你一个数组 <code>target</code> 和一个整数 <code>n</code>。</p>

<p>给你一个空栈和两种操作：</p>

<ul>
	<li><code>"Push"</code>：将一个整数加到栈顶。</li>
	<li><code>"Pop"</code>：从栈顶删除一个整数。</li>
</ul>

<p>同时给定一个范围 <code>[1, n]</code> 中的整数流。</p>

<p>使用两个栈操作使栈中的数字（从底部到顶部）等于 <code>target</code>。你应该遵循以下规则：</p>

<ul>
	<li>如果整数流不为空，从流中选取下一个整数并将其推送到栈顶。</li>
	<li>如果栈不为空，弹出栈顶的整数。</li>
	<li>如果，在任何时刻，栈中的元素（从底部到顶部）等于 <code>target</code>，则不要从流中读取新的整数，也不要对栈进行更多操作。</li>
</ul>

<p>请返回遵循上述规则构建&nbsp;<code>target</code> 所用的操作序列。如果存在多个合法答案，返回 <strong>任一</strong> 即可。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>target = [1,3], n = 3
<strong>输出：</strong>["Push","Push","Pop","Push"]
<strong>解释：</strong>一开始栈为空。最后一个元素是栈顶。<strong>
</strong>从流中读取 1 并推入数组。s = [1]。
从流中读取 2 并推入数组。s = [1,2]。
从栈顶删除整数。s = [1]。
从流中读取 3 并推入数组。s = [1,3]。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>target = [1,2,3], n = 3
<strong>输出：</strong>["Push","Push","Push"]
<strong>解释：</strong>一开始栈为空。最后一个元素是栈顶。
从流中读取 1 并推入数组。s = [1]。
从流中读取 2 并推入数组。s = [1,2]。
从流中读取 3 并推入数组。s = [1,2,3]。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>target = [1,2], n = 4
<strong>输出：</strong>["Push","Push"]
<strong>解释：</strong>一开始栈为空。最后一个元素是栈顶。
从流中读取 1 并推入数组。s = [1]。
从流中读取 2 并推入数组。s = [1,2]。
由于栈（从底部到顶部）等于 target，我们停止栈操作。
从流中读取整数 3 的答案不被接受。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= target.length &lt;= 100</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= target[i] &lt;= n</code></li>
	<li><code>target</code> 严格递增</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 流是 $1,2,\ldots,n$， $\textit{target}$ 严格递增。对 $\textit{target}$ 中未出现的数必须 $\textit{Push}$ 再立刻 $\textit{Pop}$，出现的数只 $\textit{Push}$。
>
> 用指针 $\textit{cur}$ 表示下一个读入的数，对每个目标值 $x$，先把空隙填成 Push/Pop，再 Push $x$。 $n\le 100$，模拟即可。

我们定义一个变量 $\textit{cur}$ 表示当前待读取的数字，初始时 $\textit{cur} = 1$，用一个数组 $\textit{ans}$ 存储答案。

接下来，我们遍历数组 $\textit{target}$ 中的每个数字 $x$：

- 如果 $\textit{cur} < x$，我们将 $\textit{Push}$ 和 $\textit{Pop}$ 依次加入答案，直到 $\textit{cur} = x$；
- 然后我们将 $\textit{Push}$ 加入答案，表示读取数字 $x$；
- 接着，我们将 $\textit{cur}$ 加一，继续处理下一个数字。

遍历结束后，返回答案数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{target}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The stream is $1,2,\ldots,n$ and $\textit{target}$ is strictly increasing. Numbers missing from $\textit{target}$ need $\textit{Push}$ then $\textit{Pop}$; numbers in $\textit{target}$ need only $\textit{Push}$.
>
> A pointer $\textit{cur}$ is the next streamed value. For each target $x$, emit Push/Pop for the gap, then Push $x$. $n\le 100$.

We define a variable $\textit{cur}$ to represent the current number to be read, initially set to $\textit{cur} = 1$, and use an array $\textit{ans}$ to store the answer.

Next, we iterate through each number $x$ in the array $\textit{target}$:

- If $\textit{cur} < x$, we add $\textit{Push}$ and $\textit{Pop}$ to the answer alternately until $\textit{cur} = x$;
- Then we add $\textit{Push}$ to the answer, representing reading the number $x$;
- After that, we increment $\textit{cur}$ and continue to process the next number.

After the iteration, we return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{target}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入递增数组 target 与上限 n"]) --> A["初始化结果数组 ans 与当前流数字 cur = 1"]
    A --> B["遍历目标数组中的元素 x ∈ target"]
    B --> C{"cur 小于 x?"}
    C -->|"是"| D["向 ans 追加 'Push' 与 'Pop'，cur 加 1"]
    D --> C
    C -->|"否"| E["向 ans 追加 'Push'，cur 加 1"]
    E --> F{"target 是否全部构建完成?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回操作序列 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1441 Build an Array With Stack Operations.js](./1441%20Build%20an%20Array%20With%20Stack%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/build-an-array-with-stack-operations/description/
 */

/**
 * @param {number[]} target
 * @param {number} n
 * @return {string[]}
 */
function buildArray(target, n) {
    const ans = [];
    let cur = 1;
    for (const x of target){
        for(; cur < x; ++cur){
            ans.push('Push', 'Pop');
        }
        ans.push('Push');
        ++cur;
    }
    return ans;
}
```

### Go

> 源码：[1441 Build an Array With Stack Operations.go](./1441%20Build%20an%20Array%20With%20Stack%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/build-an-array-with-stack-operations/description/

func buildArray(target []int, n int) (ans []string) {
	cur := 1
	for _, x := range target {
		for ; cur < x; cur++ {
			ans = append(ans, "Push", "Pop")
		}
		ans = append(ans, "Push")
		cur++
	}
	return
}
```

### Rust

> 源码：[1441 Build an Array With Stack Operations.rs](./1441%20Build%20an%20Array%20With%20Stack%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/build-an-array-with-stack-operations/description/

impl Solution {
    pub fn build_array(target: Vec<i32>, n: i32) -> Vec<String> {
        let mut ans = Vec::new();
        let mut cur = 1;
        for &x in &target {
            while cur < x {
                ans.push("Push".to_string());
                ans.push("Pop".to_string());
                cur += 1;
            }
            ans.push("Push".to_string());
            cur += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1441](https://leetcode.cn/problems/build-an-array-with-stack-operations/description/) · [LeetCode #1441](https://leetcode.com/problems/build-an-array-with-stack-operations/description/)。
