# [591. 标签验证器 (Tag Validator)](https://leetcode.cn/problems/tag-validator/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/tag-validator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/tag-validator/description/) | 源码：[JavaScript](./591%20Tag%20Validator.js) · [Go](./591%20Tag%20Validator.go) · [Rust](./591%20Tag%20Validator.rs)

## 题目描述

<p>给定一个表示代码片段的字符串，你需要实现一个验证器来解析这段代码，并返回它是否合法。合法的代码片段需要遵守以下的所有规则：</p>

<ol>
	<li>代码必须被<strong>合法的闭合标签</strong>包围。否则，代码是无效的。</li>
	<li><strong>闭合标签</strong>（不一定合法）要严格符合格式：<code>&lt;TAG_NAME&gt;TAG_CONTENT&lt;/TAG_NAME&gt;</code>。其中，<code>&lt;TAG_NAME&gt;</code>是起始标签，<code>&lt;/TAG_NAME&gt;</code>是结束标签。起始和结束标签中的 TAG_NAME 应当相同。当且仅当&nbsp;TAG_NAME 和 TAG_CONTENT 都是合法的，闭合标签才是<strong>合法的</strong>。</li>
	<li><strong>合法的</strong>&nbsp;<code>TAG_NAME</code>&nbsp;仅含有<strong>大写字母</strong>，长度在范围 [1,9] 之间。否则，该&nbsp;<code>TAG_NAME</code>&nbsp;是<strong>不合法的</strong>。</li>
	<li><strong>合法的</strong>&nbsp;<code>TAG_CONTENT</code>&nbsp;可以包含其他<strong>合法的闭合标签</strong>，<strong>cdata</strong>&nbsp;（请参考规则7）和任意字符（注意参考规则1）<strong>除了</strong>不匹配的<code>&lt;</code>、不匹配的起始和结束标签、不匹配的或带有不合法 TAG_NAME 的闭合标签。否则，<code>TAG_CONTENT</code>&nbsp;是<strong>不合法的</strong>。</li>
	<li>一个起始标签，如果没有具有相同&nbsp;TAG_NAME 的结束标签与之匹配，是不合法的。反之亦然。不过，你也需要考虑标签嵌套的问题。</li>
	<li>一个<code>&lt;</code>，如果你找不到一个后续的<code>&gt;</code>与之匹配，是不合法的。并且当你找到一个<code>&lt;</code>或<code>&lt;/</code>时，所有直到下一个<code>&gt;</code>的前的字符，都应当被解析为&nbsp;TAG_NAME（不一定合法）。</li>
	<li>cdata 有如下格式：<code>&lt;![CDATA[CDATA_CONTENT]]&gt;</code>。<code>CDATA_CONTENT</code>&nbsp;的范围被定义成&nbsp;<code>&lt;![CDATA[</code>&nbsp;和<strong>后续的第一个</strong>&nbsp;<code>]]&gt;</code>之间的字符。</li>
	<li><code>CDATA_CONTENT</code>&nbsp;可以包含<strong>任意字符</strong>。cdata 的功能是阻止验证器解析<code>CDATA_CONTENT</code>，所以即使其中有一些字符可以被解析为标签（无论合法还是不合法），也应该将它们视为<strong>常规字符</strong>。</li>
</ol>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>code = "&lt;DIV&gt;This is the first line &lt;![CDATA[&lt;div&gt;]]&gt;&lt;/DIV&gt;"
<b>输出：</b>true
<b>解释：</b>
代码被闭合的标签包围：&lt;DIV&gt; 和 &lt;/DIV&gt;。
TAG_NAME 是合法的，TAG_CONTENT 只包含一些字母和 cdata。
尽管 CDATA_CONTENT 有一个非法 TAG_NAME 的未匹配开始标签，它可以被认为是普通文本，不被解析为一个标签。
所以 TAG_CONTENT 是合法的，并且代码是合法的。因此返回 true。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>code = "&lt;DIV&gt;&gt;&gt;  ![cdata[]] &lt;![CDATA[&lt;div&gt;]&gt;]]&gt;]]&gt;&gt;]&lt;/DIV&gt;"
<b>输出：</b>true
<strong>解释：</strong>
我们首先将代码分割为：start_tag|tag_content|end_tag。
start_tag -&gt; <b>"&lt;DIV&gt;"</b>
end_tag -&gt; <b>"&lt;/DIV&gt;"</b>
tag_content 也可以被分割为：text1|cdata|text2。
text1 -&gt; <b>"&gt;&gt;  ![cdata[]] "</b>
cdata -&gt; <b>"&lt;![CDATA[&lt;div&gt;]&gt;]]&gt;"</b>，其中 CDATA_CONTENT 是 <b>"&lt;div&gt;]&gt;"</b>
text2 -&gt; <b>"]]&gt;&gt;]"</b>
start_tag 不是 <b>"&lt;DIV&gt;&gt;&gt;"</b> 的原因是规则 6。
cdata 不是 <b>"&lt;![CDATA[&lt;div&gt;]&gt;]]&gt;]]&gt;"</b> 的原因是规则 7。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>code = "&lt;A&gt;  &lt;B&gt; &lt;/A&gt;   &lt;/B&gt;"
<b>输出：</b>false
<b>解释：</b>不平衡。如果 "&lt;A&gt;" 是闭合的，那么 "&lt;B&gt;" 一定没有匹配，反之亦然。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= code.length &lt;= 500</code></li>
	<li><code>code</code>&nbsp;只包含英文字母，数字，<code>'&lt;'</code>，<code>'&gt;'</code>，<code>'/'</code>，<code>'!'</code>，<code>'['</code>，<code>']'</code>，<code>'.'</code>&nbsp;和&nbsp;<code>' '</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：栈模拟

> **思考**
>
> 标签要正确嵌套，CDATA 原样跳过，且整段必须是一个闭合的标签树。正则难以处理嵌套与 CDATA。
>
> 用栈存尚未闭合的标签名。遇到 `<![CDATA[` 找到配对 `]]>` 并跳过；遇到结束标签则必须与栈顶相同；开始标签名需为 $1$ 到 $9$ 个大写字母。栈一旦在中途空掉说明有额外文本。结束时栈应为空。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Tags must nest, CDATA is opaque, and the whole string must be one closed tree. Regular expressions struggle with nesting and CDATA.
>
> A stack holds open tag names. `<![CDATA[` skips through `]]>`; a closing tag must match the top; an opening name is one to nine uppercase letters. An empty stack in the middle means extra text. The stack must be empty at the end.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 XML 标签串 code"]) --> A["初始化标签栈 stack 与索引 i = 0"]
    A --> B{"i 大于 0 且 stack 为空?"}
    B -->|"是"| C(["存在顶层外文本, 返回 false"])
    B -->|"否"| D{"当前位置为何种结构?"}
    D -->|"CDATA 块"| E["校验非空栈并跳至闭合标记后"]
    D -->|"闭合标签"| F["校验标签名等于栈顶并弹栈"]
    D -->|"开始标签"| G["校验 1..9 位大写字母后入栈"]
    E --> A
    F --> A
    G --> A
    A --> Z(["扫描结束且栈空返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[591 Tag Validator.js](./591%20Tag%20Validator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/tag-validator/description/
 */

/**
 * @param {string} code
 * @return {boolean}
 */
var isValid = function (code) {
  const stack = [];
  let i = 0;
  while (i < code.length) {
    if (i > 0 && !stack.length) return false;
    if (code.startsWith('<![CDATA[', i)) {
      const end = code.indexOf(']]>', i + 9);
      if (end < 0 || !stack.length) return false;
      i = end + 3;
    } else if (code.startsWith('</', i)) {
      const end = code.indexOf('>', i + 2);
      if (end < 0 || !stack.length || stack.pop() !== code.slice(i + 2, end)) return false;
      i = end + 1;
    } else if (code[i] === '<') {
      const end = code.indexOf('>', i + 1);
      if (end < 0 || !/^[A-Z]{1,9}$/.test(code.slice(i + 1, end))) return false;
      stack.push(code.slice(i + 1, end));
      i = end + 1;
    } else {
      if (!stack.length) return false;
      i++;
    }
  }
  return !stack.length;
};
```

### Go

> 源码：[591 Tag Validator.go](./591%20Tag%20Validator.go)

```go
// @desc see:https://leetcode.com/problems/tag-validator/description/

func isValid(code string) bool {
	var stk []string
	for i := 0; i < len(code); i++ {
		if i > 0 && len(stk) == 0 {
			return false
		}
		if strings.HasPrefix(code[i:], "<![CDATA[") {
			n := strings.Index(code[i+9:], "]]>")
			if n == -1 {
				return false
			}
			i += n + 11
		} else if strings.HasPrefix(code[i:], "</") {
			if len(stk) == 0 {
				return false
			}
			j := i + 2
			n := strings.IndexByte(code[j:], '>')
			if n == -1 {
				return false
			}
			t := code[j : j+n]
			last := stk[len(stk)-1]
			stk = stk[:len(stk)-1]
			if !check(t) || last != t {
				return false
			}
			i += n + 2
		} else if strings.HasPrefix(code[i:], "<") {
			j := i + 1
			n := strings.IndexByte(code[j:], '>')
			if n == -1 {
				return false
			}
			t := code[j : j+n]
			if !check(t) {
				return false
			}
			stk = append(stk, t)
			i += n + 1
		}
	}
	return len(stk) == 0
}

func check(tag string) bool {
	n := len(tag)
	if n < 1 || n > 9 {
		return false
	}
	for _, c := range tag {
		if c < 'A' || c > 'Z' {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[591 Tag Validator.rs](./591%20Tag%20Validator.rs)

```rust
// @desc see:https://leetcode.com/problems/tag-validator/description/

impl Solution {
    pub fn is_valid(code: String) -> bool {
        fn check(tag: &str) -> bool {
            let n = tag.len();
            n >= 1 && n <= 9 && tag.as_bytes().iter().all(|b| b.is_ascii_uppercase())
        }

        let mut stk = Vec::new();
        let mut i = 0;
        while i < code.len() {
            if i > 0 && stk.is_empty() {
                return false;
            }
            if code[i..].starts_with("<![CDATA[") {
                match code[i + 9..].find("]]>") {
                    Some(n) => {
                        i += n + 11;
                    }
                    None => {
                        return false;
                    }
                };
            } else if code[i..].starts_with("</") {
                let j = i + 2;
                match code[j..].find('>') {
                    Some(n) => {
                        let t = &code[j..j + n];
                        if !check(t) || stk.is_empty() || stk.pop().unwrap() != t {
                            return false;
                        }
                        i += n + 2;
                    }
                    None => {
                        return false;
                    }
                };
            } else if code[i..].starts_with("<") {
                let j = i + 1;
                match code[j..].find('>') {
                    Some(n) => {
                        let t = &code[j..j + n];
                        if !check(t) {
                            return false;
                        }
                        stk.push(t);
                    }
                    None => {
                        return false;
                    }
                };
            }
            i += 1;
        }
        stk.is_empty()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #591](https://leetcode.cn/problems/tag-validator/description/) · [LeetCode #591](https://leetcode.com/problems/tag-validator/description/)。
