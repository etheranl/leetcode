# [22. 括号生成 (Generate Parentheses)](https://leetcode.cn/problems/generate-parentheses/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`回溯`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/generate-parentheses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/generate-parentheses/description/) | 源码：[JavaScript](./22%20Generate%20Parentheses.js) · [Go](./22%20Generate%20Parentheses.go) · [Rust](./22%20Generate%20Parentheses.rs)

## 题目描述

<p>数字 <code>n</code>&nbsp;代表生成括号的对数，请你设计一个函数，用于能够生成所有可能的并且 <strong>有效的 </strong>括号组合。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>["((()))","(()())","(())()","()(())","()()()"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>["()"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 8</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 剪枝

> **思考**
>
> 合法括号串的长度固定为 $2n$。若先枚举所有由左、右括号组成的串再筛出合法者，方案数为 $2^{2n}$。 $n \le 8$ 时可以接受，但绝大多数前缀已经不可能构成合法序列。
>
> 一旦某前缀中右括号多于左括号，或某一侧的个数超过 $n$，则无论后续如何补全都无法得到合法串。因此只需维护已放入的左、右括号个数 $l$、 $r$，并始终保证 $l \ge r$ 且二者均不超过 $n$；当 $l = r = n$ 时收入答案。
>
> 为此我们用 DFS 依次尝试追加左括号或右括号，以上述不等式剪枝。搜索空间远小于全枚举，额外空间仅为当前串的 $O(n)$。

题目中 $n$ 的范围为 $[1, 8]$，因此我们直接通过“暴力搜索 + 剪枝”的方式通过本题。

我们设计一个函数 $\textit{dfs}(l, r, t)$，其中 $l$ 和 $r$ 分别表示左括号和右括号的数量，而 $t$ 表示当前的括号序列。那么我们可以得到如下的递归结构：

- 如果 $l \gt n$ 或者 $r \gt n$ 或者 $l \lt r$，那么当前括号组合 $t$ 不合法，直接返回；
- 如果 $l = n$ 且 $r = n$，那么当前括号组合 $t$ 合法，将其加入答案数组 `ans` 中，直接返回；
- 我们可以选择添加一个左括号，递归执行 `dfs(l + 1, r, t + "(")`；
- 我们也可以选择添加一个右括号，递归执行 `dfs(l, r + 1, t + ")")`。

时间复杂度 $O(n 2^{2n})$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: DFS + Pruning

> **Thinking**
>
> The first idea is to enumerate every string of length $2n$ and keep the valid ones. $n \le 8$ gives $2^{16}$ candidates, so it would pass, but most prefixes are already illegal.
>
> The bottleneck is generate-then-check: once a prefix has more `)` than `(`, or either count exceeds $n$, no suffix can save it.
>
> A valid prefix only needs the two counts $l$ and $r$: keep $l \ge r$ and neither above $n$. When $l=r=n$, record the string.
>
> DFS therefore tries appending `(` or `)` and prunes on those three inequalities. The search tree is much smaller than full enumeration; extra space is just the current string, $O(n)$.

The range of $n$ in the problem is $[1, 8]$, so we can directly solve this problem through "brute force search + pruning".

We design a function $\textit{dfs}(l, r, t)$, where $l$ and $r$ represent the number of left and right brackets respectively, and $t$ represents the current bracket sequence. Then we can get the following recursive structure:

- If $l \gt n$ or $r \gt n$ or $l \lt r$, then the current bracket combination $t$ is invalid, return directly;
- If $l = n$ and $r = n$, then the current bracket combination $t$ is valid, add it to the answer array `ans`, and return directly;
- We can choose to add a left bracket, and recursively execute `dfs(l + 1, r, t + "(")`;
- We can also choose to add a right bracket, and recursively execute `dfs(l, r + 1, t + ")")`.

The time complexity is $O(n 2^{2n})$, and the space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入对数 n"]) --> A["调用回溯 dfs('', l=0, r=0)"]
    A --> B{"当前串长度等于 2n?"}
    B -->|"是"| C["将当前串存入结果并返回"]
    B -->|"否"| D{"左括号数 l 小于 n?"}
    D -->|"是"| E["追加 '(' 后递归 (l+1, r)"]
    D -->|"否"| F{"右括号数 r 小于 l?"}
    E --> F
    F -->|"是"| G["追加 ')' 后递归 (l, r+1)"]
    F -->|"否"| Z(["回溯结束返回全部合法串"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[22 Generate Parentheses.js](./22%20Generate%20Parentheses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/generate-parentheses/description/
 */

/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function (n) {
  const result = [];
  const build = (cur, open, close) => {
    if (cur.length === 2 * n) {
      result.push(cur);
      return;
    }
    if (open < n) build(cur + '(', open + 1, close);
    if (close < open) build(cur + ')', open, close + 1);
  };
  build('', 0, 0);
  return result;
};
```

### Go

> 源码：[22 Generate Parentheses.go](./22%20Generate%20Parentheses.go)

```go
// @desc see:https://leetcode.com/problems/generate-parentheses/description/

func generateParenthesis(n int) (ans []string) {
	var dfs func(int, int, string)
	dfs = func(l, r int, t string) {
		if l > n || r > n || l < r {
			return
		}
		if l == n && r == n {
			ans = append(ans, t)
			return
		}
		dfs(l+1, r, t+"(")
		dfs(l, r+1, t+")")
	}
	dfs(0, 0, "")
	return ans
}
```

### Rust

> 源码：[22 Generate Parentheses.rs](./22%20Generate%20Parentheses.rs)

```rust
// @desc see:https://leetcode.com/problems/generate-parentheses/description/

impl Solution {
    pub fn generate_parenthesis(n: i32) -> Vec<String> {
        let mut ans = Vec::new();

        fn dfs(ans: &mut Vec<String>, l: i32, r: i32, t: String, n: i32) {
            if l > n || r > n || l < r {
                return;
            }
            if l == n && r == n {
                ans.push(t);
                return;
            }
            dfs(ans, l + 1, r, format!("{}(", t), n);
            dfs(ans, l, r + 1, format!("{})", t), n);
        }

        dfs(&mut ans, 0, 0, String::new(), n);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #22](https://leetcode.cn/problems/generate-parentheses/description/) · [LeetCode #22](https://leetcode.com/problems/generate-parentheses/description/)。
