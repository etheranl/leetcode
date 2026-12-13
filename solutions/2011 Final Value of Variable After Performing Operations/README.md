# [2011. 执行操作后的变量值 (Final Value of Variable After Performing Operations)](https://leetcode.cn/problems/final-value-of-variable-after-performing-operations/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/final-value-of-variable-after-performing-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/final-value-of-variable-after-performing-operations/description/) | 源码：[JavaScript](./2011%20Final%20Value%20of%20Variable%20After%20Performing%20Operations.js) · [Go](./2011%20Final%20Value%20of%20Variable%20After%20Performing%20Operations.go) · [Rust](./2011%20Final%20Value%20of%20Variable%20After%20Performing%20Operations.rs)

## 题目描述

<p>存在一种仅支持 4 种操作和 1 个变量 <code>X</code> 的编程语言：</p>

<ul>
	<li><code>++X</code> 和 <code>X++</code> 使变量 <code>X</code> 的值 <strong>加</strong> <code>1</code></li>
	<li><code>--X</code> 和 <code>X--</code> 使变量 <code>X</code> 的值 <strong>减</strong> <code>1</code></li>
</ul>

<p>最初，<code>X</code> 的值是 <code>0</code></p>

<p>给你一个字符串数组 <code>operations</code> ，这是由操作组成的一个列表，返回执行所有操作后，<em> </em><code>X</code> 的 <strong>最终值</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>operations = ["--X","X++","X++"]
<strong>输出：</strong>1
<strong>解释：</strong>操作按下述步骤执行：
最初，X = 0
--X：X 减 1 ，X =  0 - 1 = -1
X++：X 加 1 ，X = -1 + 1 =  0
X++：X 加 1 ，X =  0 + 1 =  1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>operations = ["++X","++X","X++"]
<strong>输出：</strong>3
<strong>解释：</strong>操作按下述步骤执行： 
最初，X = 0
++X：X 加 1 ，X = 0 + 1 = 1
++X：X 加 1 ，X = 1 + 1 = 2
X++：X 加 1 ，X = 2 + 1 = 3
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>operations = ["X++","++X","--X","X--"]
<strong>输出：</strong>0
<strong>解释：</strong>操作按下述步骤执行：
最初，X = 0
X++：X 加 1 ，X = 0 + 1 = 1
++X：X 加 1 ，X = 1 + 1 = 2
--X：X 减 1 ，X = 2 - 1 = 1
X--：X 减 1 ，X = 1 - 1 = 0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= operations.length &lt;= 100</code></li>
	<li><code>operations[i]</code> 将会是 <code>"++X"</code>、<code>"X++"</code>、<code>"--X"</code> 或 <code>"X--"</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 操作仅四种，且 $n \le 100$，顺序模拟即可。`++X` 与 `X++` 都使变量加一，`--X` 与 `X--` 都减一，真正起作用的是中间那个字符。
>
> 因此对每个串看 $s[1]$ 是否为 `'+'`，将 $+1$ 或 $-1$ 求和。

我们遍历数组 $\textit{operations}$，对于每个操作 $\textit{operations}[i]$，如果包含 `'+'`，那么答案加 $1$，否则答案减 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{operations}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> There are only four operations and $n \le 100$, so a linear scan suffices. Both increment forms add one and both decrement forms subtract one; the middle character decides the sign.
>
> Sum $+1$ or $-1$ according to whether $s[1]$ is `'+'`.

We traverse the array $\textit{operations}$. For each operation $\textit{operations}[i]$, if it contains `'+'`, we increment the answer by $1$, otherwise, we decrement the answer by $1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{operations}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入操作字符串数组 operations"]) --> A["初始化变量值 ans = 0"]
    A --> B["遍历每个操作串 op"]
    B --> C{"中间字符 op[1] == '+'?"}
    C -->|"是"| D["ans 加 1（对应 ++X 或 X++）"]
    C -->|"否"| E["ans 减 1（对应 --X 或 X--）"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回最终变量值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2011 Final Value of Variable After Performing Operations.js](./2011%20Final%20Value%20of%20Variable%20After%20Performing%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/final-value-of-variable-after-performing-operations/description/
 */

/**
 * @param {string[]} operations
 * @return {number}
 */
var finalValueAfterOperations = function (operations) {
    return operations.reduce((acc, op) => acc + (op[1] === '+' ? 1 : -1), 0);
};
```

### Go

> 源码：[2011 Final Value of Variable After Performing Operations.go](./2011%20Final%20Value%20of%20Variable%20After%20Performing%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/final-value-of-variable-after-performing-operations/description/

func finalValueAfterOperations(operations []string) (ans int) {
	for _, s := range operations {
		if s[1] == '+' {
			ans += 1
		} else {
			ans -= 1
		}
	}
	return
}
```

### Rust

> 源码：[2011 Final Value of Variable After Performing Operations.rs](./2011%20Final%20Value%20of%20Variable%20After%20Performing%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/final-value-of-variable-after-performing-operations/description/

impl Solution {
    pub fn final_value_after_operations(operations: Vec<String>) -> i32 {
        let mut ans = 0;
        for s in operations.iter() {
            ans += if s.as_bytes()[1] == b'+' { 1 } else { -1 };
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2011](https://leetcode.cn/problems/final-value-of-variable-after-performing-operations/description/) · [LeetCode #2011](https://leetcode.com/problems/final-value-of-variable-after-performing-operations/description/)。
