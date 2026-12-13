# [1544. 整理字符串 (Make The String Great)](https://leetcode.cn/problems/make-the-string-great/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/make-the-string-great/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-the-string-great/description/) | 源码：[JavaScript](./1544%20Make%20The%20String%20Great.js) · [Go](./1544%20Make%20The%20String%20Great.go) · [Rust](./1544%20Make%20The%20String%20Great.rs)

## 题目描述

<p>给你一个由大小写英文字母组成的字符串 <code>s</code> 。</p>

<p>一个整理好的字符串中，两个相邻字符 <code>s[i]</code> 和 <code>s[i+1]</code>，其中 <code>0<= i <= s.length-2</code> ，要满足如下条件:</p>

<ul>
	<li>若 <code>s[i]</code> 是小写字符，则 <code>s[i+1]</code> 不可以是相同的大写字符。</li>
	<li>若 <code>s[i]</code> 是大写字符，则 <code>s[i+1]</code> 不可以是相同的小写字符。</li>
</ul>

<p>请你将字符串整理好，每次你都可以从字符串中选出满足上述条件的 <strong>两个相邻</strong> 字符并删除，直到字符串整理好为止。</p>

<p>请返回整理好的 <strong>字符串</strong> 。题目保证在给出的约束条件下，测试样例对应的答案是唯一的。</p>

<p><strong>注意：</strong>空字符串也属于整理好的字符串，尽管其中没有任何字符。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "leEeetcode"
<strong>输出：</strong>"leetcode"
<strong>解释：</strong>无论你第一次选的是 i = 1 还是 i = 2，都会使 "leEeetcode" 缩减为 "leetcode" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abBAcC"
<strong>输出：</strong>""
<strong>解释：</strong>存在多种不同情况，但所有的情况都会导致相同的结果。例如：
"abBAcC" --> "aAcC" --> "cC" --> ""
"abBAcC" --> "abBA" --> "aA" --> ""
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "s"
<strong>输出：</strong>"s"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 100</code></li>
	<li><code>s</code> 只包含小写和大写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：栈模拟

> **思考**
>
> 整理好的串不含相邻的大小写同一字母。反复从左扫描删除在 $n\le 100$ 时可行，但一次删除可能让更早的一对撞上，需要来回走。
>
> 栈保存当前已整理前缀：新字符若与栈顶相差 $32$（恰为一对大小写），则弹出栈顶，相当于删掉这一对；否则入栈。线性扫完即得结果。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A “great” string has no adjacent letters that differ only in case. Repeated left-to-right deletions work for $n\le 100$, but a deletion can create a new pair further left, forcing extra passes.
>
> A stack holds the cleaned prefix. If the new character differs from the top by $32$ (exactly a case pair), pop; otherwise push. One linear scan produces the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化空栈 stack"]
    A --> B["遍历字符 ch"]
    B --> C{"栈非空且栈顶与 ch 为大小写配对?"}
    C -->|"是"| D["弹出栈顶字符"]
    C -->|"否"| E["将 ch 压入栈中"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["拼接并返回 stack"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1544 Make The String Great.js](./1544%20Make%20The%20String%20Great.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-the-string-great/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var makeGood = function(s) {
  const stack = [];

  for (const char of s) {
    const lastChar = stack[stack.length - 1];
    if (lastChar && ((char.toLowerCase() === lastChar.toLowerCase()) && (char !== lastChar))) {
      stack.pop();
    } else {
      stack.push(char);
    }
  }

  return stack.join('');
};
```

### Go

> 源码：[1544 Make The String Great.go](./1544%20Make%20The%20String%20Great.go)

```go
// @desc see:https://leetcode.com/problems/make-the-string-great/description/

func makeGood(s string) string {
	stk := []rune{}
	for _, c := range s {
		if len(stk) == 0 || abs(int(stk[len(stk)-1]-c)) != 32 {
			stk = append(stk, c)
		} else {
			stk = stk[:len(stk)-1]
		}
	}
	return string(stk)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1544 Make The String Great.rs](./1544%20Make%20The%20String%20Great.rs)

```rust
// @desc see:https://leetcode.com/problems/make-the-string-great/description/

impl Solution {
    pub fn make_good(s: String) -> String {
        let mut s = s.into_bytes();
        let mut stack_length = 0_usize;
        let mut i = 0;

        while let Some(&c) = s.get(i) {
            if s.get(stack_length.wrapping_sub(1))
                .is_some_and(|&top| matches!(c.wrapping_sub(top), 32 | 224))
            {
                stack_length -= 1;
            } else {
                s[stack_length] = c;
                stack_length += 1;
            }

            i += 1;
        }

        s.truncate(stack_length);

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1544](https://leetcode.cn/problems/make-the-string-great/description/) · [LeetCode #1544](https://leetcode.com/problems/make-the-string-great/description/)。
