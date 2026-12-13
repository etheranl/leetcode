# [1807. 替换字符串中的括号内容 (Evaluate the Bracket Pairs of a String)](https://leetcode.cn/problems/evaluate-the-bracket-pairs-of-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/evaluate-the-bracket-pairs-of-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/evaluate-the-bracket-pairs-of-a-string/description/) | 源码：[JavaScript](./1807%20Evaluate%20the%20Bracket%20Pairs%20of%20a%20String.js) · [Go](./1807%20Evaluate%20the%20Bracket%20Pairs%20of%20a%20String.go) · [Rust](./1807%20Evaluate%20the%20Bracket%20Pairs%20of%20a%20String.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，它包含一些括号对，每个括号中包含一个 <strong>非空</strong>&nbsp;的键。</p>

<ul>
	<li>比方说，字符串&nbsp;<code>"(name)is(age)yearsold"</code>&nbsp;中，有&nbsp;<strong>两个</strong>&nbsp;括号对，分别包含键&nbsp;<code>"name"</code> 和&nbsp;<code>"age"</code>&nbsp;。</li>
</ul>

<p>你知道许多键对应的值，这些关系由二维字符串数组&nbsp;<code>knowledge</code>&nbsp;表示，其中&nbsp;<code>knowledge[i] = [key<sub>i</sub>, value<sub>i</sub>]</code>&nbsp;，表示键&nbsp;<code>key<sub>i</sub></code>&nbsp;对应的值为&nbsp;<code>value<sub>i</sub></code><sub>&nbsp;</sub>。</p>

<p>你需要替换 <strong>所有</strong>&nbsp;的括号对。当你替换一个括号对，且它包含的键为&nbsp;<code>key<sub>i</sub></code>&nbsp;时，你需要：</p>

<ul>
	<li>将&nbsp;<code>key<sub>i</sub></code>&nbsp;和括号用对应的值&nbsp;<code>value<sub>i</sub></code>&nbsp;替换。</li>
	<li>如果从 <code>knowledge</code>&nbsp;中无法得知某个键对应的值，你需要将&nbsp;<code>key<sub>i</sub></code>&nbsp;和括号用问号&nbsp;<code>"?"</code>&nbsp;替换（不需要引号）。</li>
</ul>

<p><code>knowledge</code>&nbsp;中每个键最多只会出现一次。<code>s</code>&nbsp;中不会有嵌套的括号。</p>

<p>请你返回替换 <strong>所有</strong>&nbsp;括号对后的结果字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "(name)is(age)yearsold", knowledge = [["name","bob"],["age","two"]]
<b>输出：</b>"bobistwoyearsold"
<strong>解释：</strong>
键 "name" 对应的值为 "bob" ，所以将 "(name)" 替换为 "bob" 。
键 "age" 对应的值为 "two" ，所以将 "(age)" 替换为 "two" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "hi(name)", knowledge = [["a","b"]]
<b>输出：</b>"hi?"
<b>解释：</b>由于不知道键 "name" 对应的值，所以用 "?" 替换 "(name)" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>s = "(a)(a)(a)aaa", knowledge = [["a","yes"]]
<b>输出：</b>"yesyesyesaaa"
<b>解释：</b>相同的键在 s 中可能会出现多次。
键 "a" 对应的值为 "yes" ，所以将所有的 "(a)" 替换为 "yes" 。
注意，不在括号里的 "a" 不需要被替换。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= knowledge.length &lt;= 10<sup>5</sup></code></li>
	<li><code>knowledge[i].length == 2</code></li>
	<li><code>1 &lt;= key<sub>i</sub>.length, value<sub>i</sub>.length &lt;= 10</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母和圆括号&nbsp;<code>'('</code>&nbsp;和&nbsp;<code>')'</code>&nbsp;。</li>
	<li><code>s</code>&nbsp;中每一个左圆括号&nbsp;<code>'('</code>&nbsp;都有对应的右圆括号&nbsp;<code>')'</code>&nbsp;。</li>
	<li><code>s</code>&nbsp;中每对括号内的键都不会为空。</li>
	<li><code>s</code>&nbsp;中不会有嵌套括号对。</li>
	<li><code>key<sub>i</sub></code>&nbsp;和&nbsp;<code>value<sub>i</sub></code>&nbsp;只包含小写英文字母。</li>
	<li><code>knowledge</code>&nbsp;中的&nbsp;<code>key<sub>i</sub></code>&nbsp;不会重复。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 模拟

> **思考**
>
> 括号对中的键需要替换为知识库中的值，缺失则改为 `'?'`。若对每个括号都线性扫描 $\textit{knowledge}$，在串长与词条数均达 $10^5$ 时会超时。
>
> 先把 $\textit{knowledge}$ 建成哈希表，再从左到右扫描 $s$：遇 `'('` 找到匹配的 `')'`，用键查询表并写入答案；其余字符原样追加。每个字符访问常数次，替换在期望 $O(1)$ 内完成。

我们先用哈希表 $d$ 记录 $\textit{knowledge}$ 中的键值对。

然后遍历字符串 $s$，如果当前字符是左括号 `'('`，则从当前位置开始向后遍历，直到遇到右括号 `')'`，此时括号内的字符串即为键，我们在哈希表 $d$ 中查找该键对应的值，如果找到了，则将该值替换到括号内，否则替换为 `'?'`。

时间复杂度 $O(n + m)$，空间复杂度 $O(L)$。其中 $n$ 和 $m$ 分别为字符串 $s$ 和列表 $\textit{knowledge}$ 的长度，而 $L$ 为 $\textit{knowledge}$ 中所有字符串的长度之和。

## Solution Explanation (English)

### Solution 1: Hash Table + Simulation

> **Thinking**
>
> Each parenthesized key must be replaced by its knowledge value, or `'?'` if missing. Scanning $\textit{knowledge}$ for every pair is too slow when both the string and the dictionary can reach $10^5$ entries.
>
> Build a hash map from $\textit{knowledge}$, then scan $s$ from left to right. On `'('`, locate the matching `')'`, look up the key, and append the replacement; other characters are copied as is. Every character is visited a constant number of times.

First, we use a hash table $d$ to record the key-value pairs in $\textit{knowledge}$.

Then we traverse the string $s$. If the current character is an open parenthesis `'('`, we start traversing from the current position until we encounter a close parenthesis `')'`. At this point, the string within the parentheses is the key. We look for the corresponding value of this key in the hash table $d$. If found, we replace the value within the parentheses with it, otherwise, we replace it with `'?'`.

The time complexity is $O(n + m)$, and the space complexity is $O(L)$, where $n$ and $m$ are the lengths of the string $s$ and the list $\textit{knowledge}$ respectively, and $L$ is the sum of the lengths of all strings in $\textit{knowledge}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与键值对 knowledge"]) --> A["将 knowledge 存入哈希表 map"]
    A --> B["初始化下标 i = 0 与结果列表 ans"]
    B --> C{"s[i] == '('?"}
    C -->|"是"| D["找右括号 j，查 map[s[i+1..j]] 缺失填 '?'，i 跳至 j+1"]
    C -->|"否"| E["直接将 s[i] 追加到 ans，i 加 1"]
    D --> F{"i 小于 s.length?"}
    E --> F
    F -->|"是"| C
    F -->|"否"| Z(["拼接 ans 为字符串并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1807 Evaluate the Bracket Pairs of a String.js](./1807%20Evaluate%20the%20Bracket%20Pairs%20of%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/evaluate-the-bracket-pairs-of-a-string/description/
 */

/**
 * @param {string} s
 * @param {string[][]} knowledge
 * @return {string}
 */
function evaluate(s, knowledge) {
    const n = s.length;
    const map = new Map();
    for (const [k, v] of knowledge){
        map.set(k, v);
    }
    const ans = [];
    let i = 0;
    while(i < n){
        if (s[i] === '(') {
            const j = s.indexOf(')', i + 1);
            ans.push(map.get(s.slice(i + 1, j)) ?? '?');
            i = j;
        } else {
            ans.push(s[i]);
        }
        i++;
    }
    return ans.join('');
}
```

### Go

> 源码：[1807 Evaluate the Bracket Pairs of a String.go](./1807%20Evaluate%20the%20Bracket%20Pairs%20of%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/evaluate-the-bracket-pairs-of-a-string/description/

func evaluate(s string, knowledge [][]string) string {
	d := map[string]string{}
	for _, v := range knowledge {
		d[v[0]] = v[1]
	}
	var ans strings.Builder
	for i := 0; i < len(s); i++ {
		if s[i] == '(' {
			j := i + 1
			for s[j] != ')' {
				j++
			}
			if v, ok := d[s[i+1:j]]; ok {
				ans.WriteString(v)
			} else {
				ans.WriteByte('?')
			}
			i = j
		} else {
			ans.WriteByte(s[i])
		}
	}
	return ans.String()
}
```

### Rust

> 源码：[1807 Evaluate the Bracket Pairs of a String.rs](./1807%20Evaluate%20the%20Bracket%20Pairs%20of%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/evaluate-the-bracket-pairs-of-a-string/description/

use std::collections::HashMap;

impl Solution {
    pub fn evaluate(s: String, knowledge: Vec<Vec<String>>) -> String {
        let mut d = HashMap::new();
        for e in &knowledge {
            d.insert(e[0].as_str(), e[1].as_str());
        }
        let mut ans = String::new();
        let n = s.len();
        let mut i = 0;
        while i < n {
            if s.as_bytes()[i] == b'(' {
                let mut j = i + 1;
                while s.as_bytes()[j] != b')' {
                    j += 1;
                }
                ans.push_str(d.get(&s[i + 1..j]).copied().unwrap_or("?"));
                i = j;
            } else {
                ans.push(s.as_bytes()[i] as char);
            }
            i += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1807](https://leetcode.cn/problems/evaluate-the-bracket-pairs-of-a-string/description/) · [LeetCode #1807](https://leetcode.com/problems/evaluate-the-bracket-pairs-of-a-string/description/)。
