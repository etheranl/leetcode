# [1047. 删除字符串中的所有相邻重复项 (Remove All Adjacent Duplicates In String)](https://leetcode.cn/problems/remove-all-adjacent-duplicates-in-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-all-adjacent-duplicates-in-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/description/) | 源码：[JavaScript](./1047%20Remove%20All%20Adjacent%20Duplicates%20In%20String.js) · [Go](./1047%20Remove%20All%20Adjacent%20Duplicates%20In%20String.go) · [Rust](./1047%20Remove%20All%20Adjacent%20Duplicates%20In%20String.rs)

## 题目描述

<p>给出由小写字母组成的字符串&nbsp;<code>s</code>，<strong>重复项删除操作&nbsp;</strong>会选择两个相邻且相同的字母，并删除它们。</p>

<p>在 <code>s</code> 上反复执行重复项删除操作，直到无法继续删除。</p>

<p>在完成所有重复项删除操作后返回最终的字符串。答案保证唯一。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>"abbaca"
<strong>输出：</strong>"ca"
<strong>解释：</strong>
例如，在 "abbaca" 中，我们可以删除 "bb" 由于两字母相邻且相同，这是此时唯一可以执行删除操作的重复项。之后我们得到字符串 "aaca"，其中又只有 "aa" 可以执行重复项删除操作，所以最后的字符串为 "ca"。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "azxxzy"
<b>输出：</b>"ay"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 反复扫描删除相邻相等对， $n\le 10^5$ 时可能多次重扫。一次删除后新的相邻对应立即可见，适合用栈维护「当前压缩结果」。
>
> 读入字符若与栈顶相同则弹出（消掉这一对），否则入栈。
>
> 扫完后栈中剩余字符即为消除完毕的串。

遍历字符串 `s` 中的每个字符 `c`，若栈为空或者栈顶值不等于字符 `c`，将 `c` 入栈，否则栈顶元素出栈。

最后返回栈中元素所组成的字符串。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Repeatedly deleting adjacent equal pairs may rescan a string of length $10^5$. After a deletion the new adjacency is local, so a stack can keep the compressed prefix.
>
> A character equal to the top is popped; otherwise it is pushed.
>
> The stack at the end is the fully reduced string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化字符栈 stk"]
    A --> B["顺序遍历每个字符 c"]
    B --> C{"栈非空且栈顶等于 c?"}
    C -->|"是"| D["弹出栈顶元素消除相邻重复"]
    C -->|"否"| E["将 c 压入栈顶"]
    D --> B
    E --> B
    B -->|"遍历完成"| Z(["拼接栈中字符并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1047 Remove All Adjacent Duplicates In String.js](./1047%20Remove%20All%20Adjacent%20Duplicates%20In%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var removeDuplicates = function (s) {
    const stk = [];
    for (const c of s) {
        if (stk.length && stk[stk.length - 1] == c) {
            stk.pop();
        } else {
            stk.push(c);
        }
    }
    return stk.join('');
};
```

### Go

> 源码：[1047 Remove All Adjacent Duplicates In String.go](./1047%20Remove%20All%20Adjacent%20Duplicates%20In%20String.go)

```go
// @desc see:https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/description/

func removeDuplicates(s string) string {
	stk := []rune{}
	for _, c := range s {
		if len(stk) > 0 && stk[len(stk)-1] == c {
			stk = stk[:len(stk)-1]
		} else {
			stk = append(stk, c)
		}
	}
	return string(stk)
}
```

### Rust

> 源码：[1047 Remove All Adjacent Duplicates In String.rs](./1047%20Remove%20All%20Adjacent%20Duplicates%20In%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/description/

impl Solution {
    pub fn remove_duplicates(s: String) -> String {
        let mut stack = Vec::new();
        for c in s.chars() {
            if !stack.is_empty() && *stack.last().unwrap() == c {
                stack.pop();
            } else {
                stack.push(c);
            }
        }
        stack.into_iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1047](https://leetcode.cn/problems/remove-all-adjacent-duplicates-in-string/description/) · [LeetCode #1047](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/description/)。
