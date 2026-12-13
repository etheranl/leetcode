# [722. 删除注释 (Remove Comments)](https://leetcode.cn/problems/remove-comments/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-comments/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-comments/description/) | 源码：[JavaScript](./722%20Remove%20Comments.js) · [Go](./722%20Remove%20Comments.go) · [Rust](./722%20Remove%20Comments.rs)

## 题目描述

<p>给一个 C++ 程序，删除程序中的注释。这个程序<code>source</code>是一个数组，其中<code>source[i]</code>表示第&nbsp;<code>i</code>&nbsp;行源码。&nbsp;这表示每行源码由 <code>'\n'</code>&nbsp;分隔。</p>

<p>在 C++ 中有两种注释风格，行内注释和块注释。</p>

<ul>
	<li>字符串<code>//</code> 表示行注释，表示<code>//</code>和其右侧的其余字符应该被忽略。</li>
	<li>字符串<code>/*</code> 表示一个块注释，它表示直到下一个（非重叠）出现的<code>*/</code>之间的所有字符都应该被忽略。（阅读顺序为从左到右）非重叠是指，字符串<code>/*/</code>并没有结束块注释，因为注释的结尾与开头相重叠。</li>
</ul>

<p>第一个有效注释优先于其他注释。</p>

<ul>
	<li>如果字符串<code>//</code>出现在块注释中会被忽略。</li>
	<li>同样，如果字符串<code>/*</code>出现在行或块注释中也会被忽略。</li>
</ul>

<p>如果一行在删除注释之后变为空字符串，那么<strong>不要</strong>输出该行。即，答案列表中的每个字符串都是非空的。</p>

<p>样例中<strong>没有</strong>控制字符，单引号或双引号字符。</p>

<ul>
	<li>比如，<code>source = "string s = "/* Not a comment. */";"</code> 不会出现在测试样例里。</li>
</ul>

<p>此外，没有其他内容（如定义或宏）会干扰注释。</p>

<p>我们保证每一个块注释最终都会被闭合， 所以在行或块注释之外的<code>/*</code>总是开始新的注释。</p>

<p>最后，隐式换行符<strong>可以</strong>通过块注释删除。 有关详细信息，请参阅下面的示例。</p>

<p>从源代码中删除注释后，需要以相同的格式返回源代码。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> source = ["/*Test program */", "int main()", "{ ", "  // variable declaration ", "int a, b, c;", "/* This is a test", "   multiline  ", "   comment for ", "   testing */", "a = b + c;", "}"]
<strong>输出:</strong> ["int main()","{ ","  ","int a, b, c;","a = b + c;","}"]
<strong>解释:</strong> 示例代码可以编排成这样:
/*Test program */
int main()
{ 
  // variable declaration 
int a, b, c;
/* This is a test
   multiline  
   comment for 
   testing */
a = b + c;
}
第 1 行和第 6-9 行的字符串 /* 表示块注释。第 4 行的字符串 // 表示行注释。
编排后: 
int main()
{ 
  
int a, b, c;
a = b + c;
}</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> source = ["a/*comment", "line", "more_comment*/b"]
<strong>输出:</strong> ["ab"]
<strong>解释:</strong> 原始的 source 字符串是 "a/*comment<strong>\n</strong>line<strong>\n</strong>more_comment*/b", 其中我们用粗体显示了换行符。删除注释后，隐含的换行符被删除，留下字符串 "ab" 用换行符分隔成数组时就是 ["ab"].
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= source.length &lt;= 100</code></li>
	<li><code>0 &lt;= source[i].length &lt;= 80</code></li>
	<li><code>source[i]</code>&nbsp;由可打印的 <strong>ASCII</strong> 字符组成。</li>
	<li>每个块注释都会被闭合。</li>
	<li>给定的源码中不会有单引号、双引号或其他控制字符。</li>
</ul>
<span style="display:block"><span style="height:0px"><span style="position:absolute"><span style="top:0px"><span style="left:-9999px"><span style="opacity:0"><span style="overflow:hidden">&nbsp;</span></span></span></span></span></span>​​​​​​</span>

## 解题思路（中文）

### 方法一：分情况讨论

> **思考**
>
> 要从源码中去掉行注释与块注释，并保留跨行块注释之外的有效字符。源码总长有限，一次扫描即可，难点在状态：是否正处在块注释中，以及行注释会吃掉本行剩余部分。
>
> 块注释可以跨行，因此状态必须带到下一行；行注释只作用于当前行。两种注释都以两字符记号开头，扫描时要优先识别 `/*`、`*/`、`//`，避免把记号拆开当普通字符。
>
> 用 $\textit{blockComment}$ 与缓冲 $t$：块内只寻找结束符；块外遇 `//` 结束本行，遇 `/*` 进入块，否则收入 $t$。一行结束且不在块内、缓冲非空时才形成答案的一行，这样跨行拼接也自然成立。

我们用一个变量 来表示当前是否处于块注释中，初始时 $\textit{blockComment}$ 为 `false`；用一个变量 $t$ 来存储当前行的有效字符。

接下来，遍历每一行，分情况讨论：

如果当前处于块注释中，那么如果当前字符和下一个字符是 `'*/'`，说明块注释结束，我们将 $\textit{blockComment}$ 置为 `false`，并且跳过这两个字符；否则，我们继续保持块注释状态，不做任何操作；

如果当前不处于块注释中，那么如果当前字符和下一个字符是 `'/*'`，说明块注释开始，我们将 $\textit{blockComment}$ 置为 `true`，并且跳过这两个字符；如果当前字符和下一个字符是 `'//'`，那么说明行注释开始，我们直接退出当前行的遍历；否则，说明当前字符是有效字符，我们将其加入 $t$ 中；

遍历完当前行后，如果 $\textit{blockComment}$ 为 `false`，并且 $t$ 不为空，说明当前行是有效行，我们将其加入答案数组中，并且清空 $t$。继续遍历下一行。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 是源代码的总长度。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> Strip line and block comments while keeping live characters, including those joined across a block. Length is modest; the issue is state: whether we are inside a block, and that `//` consumes the rest of the line.
>
> Blocks span lines, so the flag must carry over. Both comment forms start with two characters, so the scanner must recognize `/*`, `*/`, and `//` before treating a character as source.
>
> Keep $\textit{blockComment}$ and a buffer $t$. Inside a block, only look for the closer; outside, `//` ends the line, `/*` enters a block, else append. Flush $t$ only when the line ends outside a block and $t$ is non-empty, which also joins split lines.

We use a variable $\textit{blockComment}$ to indicate whether we are currently in a block comment. Initially, $\textit{blockComment}$ is `false`. We use a variable $t$ to store the valid characters of the current line.

Next, we traverse each line and discuss the following cases:

If we are currently in a block comment, and the current character and the next character are `'*/'`, it means the block comment ends. We set $\textit{blockComment}$ to `false` and skip these two characters. Otherwise, we continue in the block comment state without doing anything.

If we are not currently in a block comment, and the current character and the next character are `'/*'`, it means a block comment starts. We set $\textit{blockComment}$ to `true` and skip these two characters. If the current character and the next character are `'//'`, it means a line comment starts, and we exit the current line traversal. Otherwise, the current character is a valid character, and we add it to $t$.

After traversing the current line, if $\textit{blockComment}$ is `false` and $t$ is not empty, it means the current line is valid. We add it to the answer array and clear $t$. Continue to traverse the next line.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the total length of the source code.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入源码行数组 source"]) --> A["初始化 blockComment = false 与行缓冲 t"]
    A --> B["逐字符扫描当前行"]
    B --> C{"处于块注释内?"}
    C -->|"是"| D["遇到 */ 则退出块注释并跳过两字符"]
    C -->|"否"| E["遇 // 结束本行，遇 /* 进块注释，否则写入 t"]
    D --> F["行尾且不在块注释内时输出非空缓冲 t"]
    E --> F
    F --> Z(["返回处理后的代码行"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[722 Remove Comments.js](./722%20Remove%20Comments.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-comments/description/
 */

/**
 * @param {string[]} source
 * @return {string[]}
 */
function removeComments(source) {
    const ans = [];
    const t = [];
    let blockComment = false;
    for (const s of source){
        const m = s.length;
        for(let i = 0; i < m; ++i){
            if (blockComment) {
                if (i + 1 < m && s.slice(i, i + 2) === '*/') {
                    blockComment = false;
                    ++i;
                }
            } else {
                if (i + 1 < m && s.slice(i, i + 2) === '/*') {
                    blockComment = true;
                    ++i;
                } else if (i + 1 < m && s.slice(i, i + 2) === '//') {
                    break;
                } else {
                    t.push(s[i]);
                }
            }
        }
        if (!blockComment && t.length) {
            ans.push(t.join(''));
            t.length = 0;
        }
    }
    return ans;
}
```

### Go

> 源码：[722 Remove Comments.go](./722%20Remove%20Comments.go)

```go
// @desc see:https://leetcode.com/problems/remove-comments/description/

func removeComments(source []string) (ans []string) {
	t := []byte{}
	blockComment := false
	for _, s := range source {
		m := len(s)
		for i := 0; i < m; i++ {
			if blockComment {
				if i+1 < m && s[i] == '*' && s[i+1] == '/' {
					blockComment = false
					i++
				}
			} else {
				if i+1 < m && s[i] == '/' && s[i+1] == '*' {
					blockComment = true
					i++
				} else if i+1 < m && s[i] == '/' && s[i+1] == '/' {
					break
				} else {
					t = append(t, s[i])
				}
			}
		}
		if !blockComment && len(t) > 0 {
			ans = append(ans, string(t))
			t = []byte{}
		}
	}
	return
}
```

### Rust

> 源码：[722 Remove Comments.rs](./722%20Remove%20Comments.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-comments/description/

impl Solution {
    pub fn remove_comments(source: Vec<String>) -> Vec<String> {
        let mut ans: Vec<String> = Vec::new();
        let mut t: Vec<String> = Vec::new();
        let mut blockComment = false;

        for s in &source {
            let m = s.len();
            let mut i = 0;
            while i < m {
                if blockComment {
                    if i + 1 < m && &s[i..i + 2] == "*/" {
                        blockComment = false;
                        i += 2;
                    } else {
                        i += 1;
                    }
                } else {
                    if i + 1 < m && &s[i..i + 2] == "/*" {
                        blockComment = true;
                        i += 2;
                    } else if i + 1 < m && &s[i..i + 2] == "//" {
                        break;
                    } else {
                        t.push(s.chars().nth(i).unwrap().to_string());
                        i += 1;
                    }
                }
            }
            if !blockComment && !t.is_empty() {
                ans.push(t.join(""));
                t.clear();
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #722](https://leetcode.cn/problems/remove-comments/description/) · [LeetCode #722](https://leetcode.com/problems/remove-comments/description/)。
