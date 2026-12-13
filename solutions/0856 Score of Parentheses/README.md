# [856. 括号的分数 (Score of Parentheses)](https://leetcode.cn/problems/score-of-parentheses/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/score-of-parentheses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/score-of-parentheses/description/) | 源码：[JavaScript](./856%20Score%20of%20Parentheses.js) · [Go](./856%20Score%20of%20Parentheses.go) · [Rust](./856%20Score%20of%20Parentheses.rs)

## 题目描述

<p>给定一个平衡括号字符串&nbsp;<code>S</code>，按下述规则计算该字符串的分数：</p>

<ul>
	<li><code>()</code> 得 1 分。</li>
	<li><code>AB</code> 得&nbsp;<code>A + B</code>&nbsp;分，其中 A 和 B 是平衡括号字符串。</li>
	<li><code>(A)</code> 得&nbsp;<code>2 * A</code>&nbsp;分，其中 A 是平衡括号字符串。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入： </strong>&quot;()&quot;
<strong>输出： </strong>1
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入： </strong>&quot;(())&quot;
<strong>输出： </strong>2
</pre>

<p><strong>示例&nbsp;3：</strong></p>

<pre><strong>输入： </strong>&quot;()()&quot;
<strong>输出： </strong>2
</pre>

<p><strong>示例&nbsp;4：</strong></p>

<pre><strong>输入： </strong>&quot;(()(()))&quot;
<strong>输出： </strong>6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>S</code>&nbsp;是平衡括号字符串，且只含有&nbsp;<code>(</code>&nbsp;和&nbsp;<code>)</code>&nbsp;。</li>
	<li><code>2 &lt;= S.length &lt;= 50</code></li>
</ol>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 分值按嵌套深度以 $2$ 为底累加：最内层 $()$ 为 $1$，每多一层翻倍。不必建树或用栈模拟完整求值。
>
> 扫描时用 $d$ 记录当前深度，遇到 $()$ 这一对时把 $1\ll d$ 加入答案。其余右括号只回退深度。

我们通过观察发现，`()` 是唯一贡献分数的结构，外括号只是为该结构添加了一些乘数。所以我们只需要关心 `()`。

我们用 $d$ 维护当前括号的深度，对于每个 `(`，我们将深度加一，对于每个 `)`，我们将深度减一。当我们遇到 `()` 时，我们将 $2^d$ 加到答案中。

我们举个实际的例子，以 `(()(()))` 为例，我们首先找到内部两个闭合括号 `()`，然后将分数加上对应的 $2^d$。实际上，我们是在计算 `(()) + ((()))` 的分数。

```bash
( ( ) ( ( ) ) )
  ^ ^   ^ ^

( ( ) ) + ( ( ( ) ) )
  ^ ^         ^ ^
```

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

括号相关类型题：

- [678. 有效的括号字符串](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0678.Valid%20Parenthesis%20String/README.md)
- [1021. 删除最外层的括号](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1021.Remove%20Outermost%20Parentheses/README.md)
- [1096. 花括号展开 II](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1096.Brace%20Expansion%20II/README.md)
- [1249. 移除无效的括号](https://github.com/doocs/leetcode/blob/main/solution/1200-1299/1249.Minimum%20Remove%20to%20Make%20Valid%20Parentheses/README.md)
- [1541. 平衡括号字符串的最少插入次数](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1541.Minimum%20Insertions%20to%20Balance%20a%20Parentheses%20String/README.md)
- [2116. 判断一个括号字符串是否有效](https://github.com/doocs/leetcode/blob/main/solution/2100-2199/2116.Check%20if%20a%20Parentheses%20String%20Can%20Be%20Valid/README.md)

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> The score doubles with nesting: an innermost $()$ is $1$. We need not build a tree or fully evaluate on a stack.
>
> Scan with depth $d$; when a $()$ pair closes, add $1\ll d$. Other closing parentheses only decrease depth.

By observing, we find that `()` is the only structure that contributes to the score, and the outer parentheses just add some multipliers to this structure. So, we only need to focus on `()`.

We use $d$ to maintain the current depth of parentheses. For each `(`, we increase the depth by one, and for each `)`, we decrease the depth by one. When we encounter `()`, we add $2^d$ to the answer.

Let's take `(()(()))` as an example. We first find the two closed parentheses `()` inside, and then add the corresponding $2^d$ to the score. In fact, we are calculating the score of `(()) + ((()))`.

```bash
( ( ) ( ( ) ) )
  ^ ^   ^ ^

( ( ) ) + ( ( ( ) ) )
  ^ ^         ^ ^
```

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

Related problems about parentheses:

- [678. Valid Parenthesis String](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0678.Valid%20Parenthesis%20String/README.md)
- [1021. Remove Outermost Parentheses](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1021.Remove%20Outermost%20Parentheses/README.md)
- [1096. Brace Expansion II](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1096.Brace%20Expansion%20II/README.md)
- [1249. Minimum Remove to Make Valid Parentheses](https://github.com/doocs/leetcode/blob/main/solution/1200-1299/1249.Minimum%20Remove%20to%20Make%20Valid%20Parentheses/README.md)
- [1541. Minimum Insertions to Balance a Parentheses String](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1541.Minimum%20Insertions%20to%20Balance%20a%20Parentheses%20String/README.md)
- [2116. Check if a Parentheses String Can Be Valid](https://github.com/doocs/leetcode/blob/main/solution/2100-2199/2116.Check%20if%20a%20Parentheses%20String%20Can%20Be%20Valid/README.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入平衡括号串 s，设 score = 0, depth = 0"]) --> A["遍历字符 s[i]"]
    A --> B{"s[i] == '('?"}
    B -->|"是"| C["深度 depth++"]
    B -->|"否"| D["深度 depth--"]
    D --> E{"前一个字符 s[i-1] == '('?"}
    E -->|"是"| F["累加内层贡献 score += 2^depth"]
    E -->|"否"| A
    C --> A
    F --> Z(["遍历结束，返回总分 score"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[856 Score of Parentheses.js](./856%20Score%20of%20Parentheses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/score-of-parentheses/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var scoreOfParentheses = function (s) {
    let score = 0,
        depth = 0;
    for (let i = 0; i < s.length; ++i) {
        if (s[i] === '(') {
            ++depth;
        } else {
            --depth;
            if (s[i - 1] === '(') {
                score += 1 << depth;
            }
        }
    }
    return score;
};
```

### Go

> 源码：[856 Score of Parentheses.go](./856%20Score%20of%20Parentheses.go)

```go
// @desc see:https://leetcode.com/problems/score-of-parentheses/description/

func scoreOfParentheses(s string) int {
	ans, d := 0, 0
	for i, c := range s {
		if c == '(' {
			d++
		} else {
			d--
			if s[i-1] == '(' {
				ans += 1 << d
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[856 Score of Parentheses.rs](./856%20Score%20of%20Parentheses.rs)

```rust
// @desc see:https://leetcode.com/problems/score-of-parentheses/description/

impl Solution {
    pub fn score_of_parentheses(s: String) -> i32 {
        let s = s.as_bytes();
        let mut ans = 0;
        let mut d = 0;
        for i in 0..s.len() {
            if s[i] == b'(' {
                d += 1;
            } else {
                d -= 1;
                if s[i - 1] == b'(' {
                    ans += 1 << d;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #856](https://leetcode.cn/problems/score-of-parentheses/description/) · [LeetCode #856](https://leetcode.com/problems/score-of-parentheses/description/)。
