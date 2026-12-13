# [1957. 删除字符使字符串变好 (Delete Characters to Make Fancy String)](https://leetcode.cn/problems/delete-characters-to-make-fancy-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-characters-to-make-fancy-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-characters-to-make-fancy-string/description/) | 源码：[JavaScript](./1957%20Delete%20Characters%20to%20Make%20Fancy%20String.js) · [Go](./1957%20Delete%20Characters%20to%20Make%20Fancy%20String.go) · [Rust](./1957%20Delete%20Characters%20to%20Make%20Fancy%20String.rs)

## 题目描述

<p>一个字符串如果没有 <strong>三个连续</strong>&nbsp;相同字符，那么它就是一个 <strong>好字符串</strong>&nbsp;。</p>

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，请你从 <code>s</code>&nbsp;删除&nbsp;<strong>最少</strong>&nbsp;的字符，使它变成一个 <strong>好字符串</strong> 。</p>

<p>请你返回删除后的字符串。题目数据保证答案总是 <strong>唯一的 </strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "le<strong>e</strong>etcode"
<b>输出：</b>"leetcode"
<strong>解释：</strong>
从第一组 'e' 里面删除一个 'e' ，得到 "leetcode" 。
没有连续三个相同字符，所以返回 "leetcode" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "<strong>a</strong>aab<strong>aa</strong>aa"
<b>输出：</b>"aabaa"
<strong>解释：</strong>
从第一组 'a' 里面删除一个 'a' ，得到 "aabaaaa" 。
从第二组 'a' 里面删除两个 'a' ，得到 "aabaa" 。
没有连续三个相同字符，所以返回 "aabaa" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>s = "aab"
<b>输出：</b>"aab"
<b>解释：</b>没有连续三个相同字符，所以返回 "aab" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> fancy 串不含连续三个相同字符，删除次数应尽可能少，等价于从左到右保留能留下的字符。
>
> 扫到 $s[i]$ 时，若它与前两个已保留字符不全相同则追加。这样每次只删必须删的那个，得到最长 fancy 串。

我们可以遍历字符串 $s$，并使用一个数组 $\textit{ans}$ 记录当前的答案。对于每一个字符 $s[i]$，如果 $i \lt 2$ 或者 $s[i]$ 与 $s[i - 1]$ 不等，或者 $s[i]$ 与 $s[i - 2]$ 不等，我们就将 $s[i]$ 添加到 $\textit{ans}$ 中。

最后，我们将 $\textit{ans}$ 中的字符连接起来，就得到了答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A fancy string has no three identical letters in a row. Deleting as few as possible means keeping a character whenever it is still legal.
>
> Append $s[i]$ unless it equals the previous two kept characters. That deletes only what must go and yields a longest fancy string.

We can iterate through the string $s$ and use an array $\textit{ans}$ to record the current answer. For each character $s[i]$, if $i < 2$ or $s[i]$ is not equal to $s[i - 1]$, or $s[i]$ is not equal to $s[i - 2]$, we add $s[i]$ to $\textit{ans}$.

Finally, we concatenate the characters in $\textit{ans}$ to get the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化结果字符数组 ans"]
    A --> B["从左到右遍历每个字符 s[i]"]
    B --> C{"ans 长度 ≥ 2 且 s[i] 等于末尾两字符?"}
    C -->|"是"| D["跳过 s[i] 以避免三连相同"]
    C -->|"否"| E["将 s[i] 追加至 ans"]
    D --> F{"遍历结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["拼接 ans 返回变好字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1957 Delete Characters to Make Fancy String.js](./1957%20Delete%20Characters%20to%20Make%20Fancy%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-characters-to-make-fancy-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var makeFancyString = function (s) {
    const ans = [];
    for (let i = 0; i < s.length; ++i) {
        if (s[i] !== s[i - 1] || s[i] !== s[i - 2]) {
            ans.push(s[i]);
        }
    }
    return ans.join('');
};
```

### Go

> 源码：[1957 Delete Characters to Make Fancy String.go](./1957%20Delete%20Characters%20to%20Make%20Fancy%20String.go)

```go
// @desc see:https://leetcode.com/problems/delete-characters-to-make-fancy-string/description/

func makeFancyString(s string) string {
	ans := []byte{}
	for i, ch := range s {
		if c := byte(ch); i < 2 || c != s[i-1] || c != s[i-2] {
			ans = append(ans, c)
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[1957 Delete Characters to Make Fancy String.rs](./1957%20Delete%20Characters%20to%20Make%20Fancy%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-characters-to-make-fancy-string/description/

impl Solution {
    pub fn make_fancy_string(s: String) -> String {
        let mut s = s.into_bytes();
        let slice = s.as_mut_slice();
        let mut writer = 0;
        let mut i = 0;
        let mut prev = 0;
        let mut count = 0_u8;

        while let Some(&c) = slice.get(i) {
            i += 1;

            if c == prev {
                if count < 2 {
                    count += 1;
                } else {
                    continue;
                }
            } else {
                prev = c;
                count = 1;
            }

            slice[writer] = c;
            writer += 1;
        }

        s.truncate(writer);

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1957](https://leetcode.cn/problems/delete-characters-to-make-fancy-string/description/) · [LeetCode #1957](https://leetcode.com/problems/delete-characters-to-make-fancy-string/description/)。
