# [394. 字符串解码 (Decode String)](https://leetcode.cn/problems/decode-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`递归`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/decode-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decode-string/description/) | 源码：[JavaScript](./394%20Decode%20String.js) · [Go](./394%20Decode%20String.go) · [Rust](./394%20Decode%20String.rs)

## 题目描述

<p>给定一个经过编码的字符串，返回它解码后的字符串。</p>

<p>编码规则为: <code>k[encoded_string]</code>，表示其中方括号内部的 <code>encoded_string</code> 正好重复 <code>k</code> 次。注意 <code>k</code> 保证为正整数。</p>

<p>你可以认为输入字符串总是有效的；输入字符串中没有额外的空格，且输入的方括号总是符合格式要求的。</p>

<p>此外，你可以认为原始数据不包含数字，所有的数字只表示重复的次数 <code>k</code> ，例如不会出现像&nbsp;<code>3a</code>&nbsp;或&nbsp;<code>2[4]</code>&nbsp;的输入。</p>

<p>测试用例保证输出的长度不会超过&nbsp;<code>10<sup>5</sup></code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "3[a]2[bc]"
<strong>输出：</strong>"aaabcbc"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "3[a2[c]]"
<strong>输出：</strong>"accaccacc"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "2[abc]3[cd]ef"
<strong>输出：</strong>"abcabccdcdcdef"
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>s = "abc3[cd]xyz"
<strong>输出：</strong>"abccdcdcdxyz"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 30</code></li>
	<li><meta charset="UTF-8" /><code>s</code>&nbsp;由小写英文字母、数字和方括号<meta charset="UTF-8" />&nbsp;<code>'[]'</code> 组成</li>
	<li><code>s</code>&nbsp;保证是一个&nbsp;<strong>有效</strong>&nbsp;的输入。</li>
	<li><code>s</code>&nbsp;中所有整数的取值范围为<meta charset="UTF-8" />&nbsp;<code>[1, 300]</code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 解码 $k[\textit{encoded}]$ 嵌套重复串。括号匹配可用递归，也可用栈同时记下倍数与外层已拼串。
>
> 数字累入 `num`，遇 `[` 把倍数与当前结果压栈并清空；遇 `]` 弹出外层，把当前段重复后接回；字母直接追加。栈保证由内向外展开。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Decode nested $k[\textit{encoded}]$ repeats. Recursion works; a stack can store the multiplier and the outer string together.
>
> Digits build `num`; `[` pushes the count and the current result; `]` pops and concatenates the repeated segment; letters append. The stack expands inside-out.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入编码字符串 s"]) --> A["初始化栈、current 与倍数 count，逐字符读取 ch"]
    A --> B{"判断字符 ch 类型?"}
    B -->|"数字"| C["累计倍数 count = count * 10 + ch"]
    B -->|"左括号 ["| D["将 [current, count] 压栈并重置两者"]
    B -->|"右括号 ]"| E["弹栈取出外层 [prev, k] 并拼接重复 k 次的 current"]
    B -->|"字母"| F["将 ch 追加到 current 末尾"]
    C --> A
    D --> A
    E --> A
    F --> A
    A --> Z(["遍历结束返回解码字符串 current"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[394 Decode String.js](./394%20Decode%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decode-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var decodeString = function (s) {
  const stack = [];
  let current = '', count = 0;
  for (const ch of s) {
    if (ch >= '0' && ch <= '9') count = count * 10 + Number(ch);
    else if (ch === '[') {
      stack.push([current, count]);
      current = '';
      count = 0;
    } else if (ch === ']') {
      const [prefix, times] = stack.pop();
      current = prefix + current.repeat(times);
    } else current += ch;
  }
  return current;
};
```

### Go

> 源码：[394 Decode String.go](./394%20Decode%20String.go)

```go
// @desc see:https://leetcode.com/problems/decode-string/description/

import (
	"strconv"
)

func decodeString(s string) string {
	stack, res := []string{}, ""
	for _, str := range s {
		if len(stack) == 0 || (len(stack) > 0 && str != ']') {
			stack = append(stack, string(str))
		} else {
			tmp := ""
			for stack[len(stack)-1] != "[" {
				tmp = stack[len(stack)-1] + tmp
				stack = stack[:len(stack)-1]
			}
			stack = stack[:len(stack)-1]
			index, repeat := 0, ""
			for index = len(stack) - 1; index >= 0; index-- {
				if stack[index] >= "0" && stack[index] <= "9" {
					repeat = stack[index] + repeat
				} else {
					break
				}
			}
			nums, _ := strconv.Atoi(repeat)
			copyTmp := tmp
			for i := 0; i < nums-1; i++ {
				tmp += copyTmp
			}
			for i := 0; i < len(repeat)-1; i++ {
				stack = stack[:len(stack)-1]
			}
			stack[index+1] = tmp
		}
	}
	for _, s := range stack {
		res += s
	}
	return res
}
```

### Rust

> 源码：[394 Decode String.rs](./394%20Decode%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/decode-string/description/

impl Solution {
    fn helper(iter: &mut impl Iterator<Item = u8>, result: &mut Vec<u8>) {
        while let Some(c) = iter.next() {
            match c {
                b'0'..=b'9' => {
                    let mut repeats = usize::from(c - b'0');

                    while let c @ b'0'..=b'9' = iter.next().unwrap() {
                        repeats = repeats * 10 + usize::from(c - b'0');
                    }

                    let saved_length = result.len();

                    Self::helper(iter, result);

                    let extra_space = (result.len() - saved_length) * (repeats - 1);

                    result.reserve(extra_space);

                    for i in 0..extra_space {
                        result.push(result[saved_length + i]);
                    }
                }
                b']' => break,
                _ => result.push(c),
            }
        }
    }

    pub fn decode_string(s: String) -> String {
        let mut result = Vec::new();

        Self::helper(&mut s.bytes(), &mut result);

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Go 题解实现参考自 [halfrost/LeetCode-Go](https://github.com/halfrost/LeetCode-Go)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #394](https://leetcode.cn/problems/decode-string/description/) · [LeetCode #394](https://leetcode.com/problems/decode-string/description/)。
