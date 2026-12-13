# [1096. 花括号展开 II (Brace Expansion II)](https://leetcode.cn/problems/brace-expansion-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`广度优先搜索`、`哈希表`、`字符串`、`回溯`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/brace-expansion-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/brace-expansion-ii/description/) | 源码：[JavaScript](./1096%20Brace%20Expansion%20II.js) · [Go](./1096%20Brace%20Expansion%20II.go) · [Rust](./1096%20Brace%20Expansion%20II.rs)

## 题目描述

<p>如果你熟悉 Shell 编程，那么一定了解过花括号展开，它可以用来生成任意字符串。</p>

<p>花括号展开的表达式可以看作一个由 <strong>花括号</strong>、<strong>逗号</strong> 和 <strong>小写英文字母</strong> 组成的字符串，定义下面几条语法规则：</p>

<ul>
	<li>如果只给出单一的元素&nbsp;<code>x</code>，那么表达式表示的字符串就只有&nbsp;<code>"x"</code>。<code>R(x) = {x}</code>
    <ul>
    	<li>例如，表达式 <code>"a"</code> 表示字符串 <code>"a"</code>。</li>
    	<li>而表达式 <code>"w"</code> 就表示字符串 <code>"w"</code>。</li>
    </ul>
    </li>
    <li>当两个或多个表达式并列，以逗号分隔，我们取这些表达式中元素的并集。<code>R({e_1,e_2,...}) = R(e_1)&nbsp;∪ R(e_2)&nbsp;∪ ...</code>
    <ul>
    	<li>例如，表达式 <code>"{a,b,c}"</code> 表示字符串&nbsp;<code>"a","b","c"</code>。</li>
    	<li>而表达式 <code>"{{a,b},{b,c}}"</code> 也可以表示字符串&nbsp;<code>"a","b","c"</code>。</li>
    </ul>
    </li>
    <li>要是两个或多个表达式相接，中间没有隔开时，我们从这些表达式中各取一个元素依次连接形成字符串。<code>R(e_1 + e_2) = {a + b for (a, b) in&nbsp;R(e_1)&nbsp;× R(e_2)}</code>
    <ul>
    	<li>例如，表达式 <code>"{a,b}{c,d}"</code> 表示字符串&nbsp;<code>"ac","ad","bc","bd"</code>。</li>
    </ul>
    </li>
    <li>表达式之间允许嵌套，单一元素与表达式的连接也是允许的。
    <ul>
    	<li>例如，表达式 <code>"a{b,c,d}"</code> 表示字符串&nbsp;<code>"ab","ac","ad"​​​​​​</code>。</li>
    	<li>例如，表达式 <code>"a{b,c}{d,e}f{g,h}"</code> 可以表示字符串&nbsp;<code>"abdfg", "abdfh", "abefg", "abefh", "acdfg", "acdfh", "acefg", "acefh"</code>。</li>
    </ul>
    </li>
</ul>

<p>给出表示基于给定语法规则的表达式&nbsp;<code>expression</code>，返回它所表示的所有字符串组成的有序列表。</p>

<p>假如你希望以「集合」的概念了解此题，也可以通过点击 “<strong>显示英文描述</strong>” 获取详情。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>expression = "{a,b}{c,{d,e}}"
<strong>输出：</strong>["ac","ad","ae","bc","bd","be"]</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>expression = "{{a,z},a{b,c},{ab,z}}"
<strong>输出：</strong>["a","ab","ac","z"]
<strong>解释：</strong>输出中 <strong>不应 </strong>出现重复的组合结果。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= expression.length &lt;= 60</code></li>
	<li><code>expression[i]</code> 由 <code>'{'</code>，<code>'}'</code>，<code>','</code>&nbsp;或小写英文字母组成</li>
	<li>给出的表达式&nbsp;<code>expression</code>&nbsp;用以表示一组基于题目描述中语法构造的字符串</li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 表达式含并、连接与多层花括号，求展开后的去重有序集合。表达式长 $\le 60$，可递归把最内层花括号展开后拼回再处理。
>
> 找到第一个 `}` 及其匹配的 `{`，前缀 $a$、选项 $b_i$、后缀 $c$ 拼成 $a+b_i+c$ 继续递归；不再含括号则加入集合。
>
> 集合去重后排序输出。

我们设计一个递归函数 $\textit{dfs}(\textit{exp})$，用于处理表达式 $\textit{exp}$，并将结果存入集合 $s$ 中。

对于表达式 $\textit{exp}$，我们首先找到第一个右花括号的位置 $j$，如果找不到，说明 $\textit{exp}$ 中没有右花括号，即 $\textit{exp}$ 为单一元素，直接将 $\textit{exp}$ 加入集合 $s$ 中即可。

否则，我们从位置 $j$ 开始往左找到第一个左花括号的位置 $i$，此时 $\textit{exp}[:i]$ 和 $\textit{exp}[j + 1:]$ 分别为 $\textit{exp}$ 的前缀和后缀，记为 $a$ 和 $c$。而 $\textit{exp}[i + 1: j]$ 为 $\textit{exp}$ 中花括号内的部分，即 $\textit{exp}$ 中的子表达式，我们将其按照逗号分割成多个字符串 $b_1, b_2, \cdots, b_k$，然后对每个 $b_i$，我们将 $a + b_i + c$ 拼接成新的表达式，递归调用 $\textit{dfs}$ 函数处理新的表达式，即 $\textit{dfs}(a + b_i + c)$。

最后，我们将集合 $s$ 中的元素按照字典序排序，即可得到答案。

时间复杂度 $O(3^{n/6})$，空间复杂度 $O(n 3^{n/7})$。其中 $n$ 为表达式 $\textit{expression}$ 的长度。最坏时间出现在 $\{\ldots\{a,b,c\},a,b\}$ 这种逐层套上三路并集的表达式上：每增加 $6$ 个字符，递归树就大约变成原来的 $3$ 倍，各层字符串长度之和为 $\Theta(3^{n/6})$。连续拼接的 $\{a,b,c\}$ 会生成 $\Theta(3^{n/7})$ 个长度为 $O(n)$ 的字符串，去重后的结果集占 $O(n 3^{n/7})$ 空间，排序它们的开销是 $O(n^2 3^{n/7})$，仍低于上面的时间上界。递归栈深度为 $O(n)$，栈上字符串共 $O(n^2)$。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> The expression mixes union, concatenation, and nested braces. Length $\le 60$ lets us expand the innermost brace, splice, and recurse.
>
> Find the first `}` and its matching `{`. Prefix $a$, each alternative $b_i$, and suffix $c$ become $a+b_i+c$. A brace-free string is inserted into a set.
>
> The set is sorted for the answer.

Define a recursive function $\textit{dfs}(\textit{exp})$ that expands $\textit{exp}$ and stores every word in a set $s$.

Find the index $j$ of the first `}`. If there is none, $\textit{exp}$ is already a single word, so insert it into $s$.

Otherwise search left from $j$ for the matching `{` at index $i$. The prefix $\textit{exp}[:i]$ and the suffix $\textit{exp}[j + 1:]$ are $a$ and $c$. Split the brace body $\textit{exp}[i + 1: j]$ on commas into $b_1, b_2, \cdots, b_k$, and recurse on $\textit{dfs}(a + b_i + c)$ for each $b_i$. The first `}` always closes a brace group with no nested braces, so splitting that body on commas is exact.

Sort $s$ in lexicographical order to obtain the answer.

The time complexity is $O(3^{n/6})$, and the space complexity is $O(n 3^{n/7})$, where $n$ is the length of $\textit{expression}$. The worst-case time comes from a nested three-way union such as $\{\ldots\{a,b,c\},a,b\}$: every extra $6$ characters multiplies the recursion tree by about $3$, and the total length of the strings processed is $\Theta(3^{n/6})$. Concatenating copies of $\{a,b,c\}$ produces $\Theta(3^{n/7})$ words of length $O(n)$. The deduplicated set occupies $O(n 3^{n/7})$ space, and sorting it costs $O(n^2 3^{n/7})$, which is within the time bound above. The recursion depth is $O(n)$, so the strings on the stack use $O(n^2)$ extra space.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入表达式 expression"]) --> A["调用 dfs(exp) 查找首个右括号 j"]
    A --> B{"找到右括号 j?"}
    B -->|"否"| C["将原子串 exp 加入去重集合 s"]
    B -->|"是"| D["向左匹配最近左括号 i，拆出前缀 a 与后缀 c"]
    D --> E["按逗号拆分选项 b，拼接 a + b + c 递归 dfs"]
    E --> A
    C --> F["递归全部结束后将集合 s 转为数组并升序排序"]
    F --> Z(["返回有序展开结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1096 Brace Expansion II.js](./1096%20Brace%20Expansion%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/brace-expansion-ii/description/
 */

/**
 * @param {string} expression
 * @return {string[]}
 */
function braceExpansionII(expression) {
    const dfs = (exp)=>{
        const j = exp.indexOf('}');
        if (j === -1) {
            s.add(exp);
            return;
        }
        const i = exp.lastIndexOf('{', j);
        const a = exp.substring(0, i);
        const c = exp.substring(j + 1);
        for (const b of exp.substring(i + 1, j).split(',')){
            dfs(a + b + c);
        }
    };
    const s = new Set();
    dfs(expression);
    return Array.from(s).sort();
}
```

### Go

> 源码：[1096 Brace Expansion II.go](./1096%20Brace%20Expansion%20II.go)

```go
// @desc see:https://leetcode.com/problems/brace-expansion-ii/description/

func braceExpansionII(expression string) []string {
	s := map[string]struct{}{}
	var dfs func(string)
	dfs = func(exp string) {
		j := strings.Index(exp, "}")
		if j == -1 {
			s[exp] = struct{}{}
			return
		}
		i := strings.LastIndex(exp[:j], "{")
		a, c := exp[:i], exp[j+1:]
		for _, b := range strings.Split(exp[i+1:j], ",") {
			dfs(a + b + c)
		}
	}
	dfs(expression)
	ans := make([]string, 0, len(s))
	for k := range s {
		ans = append(ans, k)
	}
	sort.Strings(ans)
	return ans
}
```

### Rust

> 源码：[1096 Brace Expansion II.rs](./1096%20Brace%20Expansion%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/brace-expansion-ii/description/

use std::collections::BTreeSet;

impl Solution {
    pub fn brace_expansion_ii(expression: String) -> Vec<String> {
        fn dfs(exp: String, s: &mut BTreeSet<String>) {
            let Some(j) = exp.find('}') else {
                s.insert(exp);
                return;
            };
            let i = exp[..j].rfind('{').unwrap();
            let a = &exp[..i];
            let c = &exp[j + 1..];
            for b in exp[i + 1..j].split(',') {
                dfs(format!("{}{}{}", a, b, c), s);
            }
        }
        let mut s = BTreeSet::new();
        dfs(expression, &mut s);
        s.into_iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1096](https://leetcode.cn/problems/brace-expansion-ii/description/) · [LeetCode #1096](https://leetcode.com/problems/brace-expansion-ii/description/)。
