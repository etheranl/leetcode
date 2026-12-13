# [1309. 解码字母到整数映射 (Decrypt String from Alphabet to Integer Mapping)](https://leetcode.cn/problems/decrypt-string-from-alphabet-to-integer-mapping/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/decrypt-string-from-alphabet-to-integer-mapping/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decrypt-string-from-alphabet-to-integer-mapping/description/) | 源码：[JavaScript](./1309%20Decrypt%20String%20from%20Alphabet%20to%20Integer%20Mapping.js) · [Go](./1309%20Decrypt%20String%20from%20Alphabet%20to%20Integer%20Mapping.go) · [Rust](./1309%20Decrypt%20String%20from%20Alphabet%20to%20Integer%20Mapping.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>，它由数字（<code>'0'</code> - <code>'9'</code>）和&nbsp;<code>'#'</code>&nbsp;组成。我们希望按下述规则将&nbsp;<code>s</code>&nbsp;映射为一些小写英文字符：</p>

<ul>
	<li>字符（<code>'a'</code> - <code>'i'</code>）分别用（<code>'1'</code> -&nbsp;<code>'9'</code>）表示。</li>
	<li>字符（<code>'j'</code> - <code>'z'</code>）分别用（<code>'10#'</code>&nbsp;-&nbsp;<code>'26#'</code>）表示。&nbsp;</li>
</ul>

<p>返回映射之后形成的新字符串。</p>

<p>题目数据保证映射始终唯一。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "10#11#12"
<strong>输出：</strong>"jkab"
<strong>解释：</strong>"j" -&gt; "10#" , "k" -&gt; "11#" , "a" -&gt; "1" , "b" -&gt; "2".
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "1326#"
<strong>输出：</strong>"acz"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s[i]</code> 只包含数字（<code>'0'</code>-<code>'9'</code>）和&nbsp;<code>'#'</code>&nbsp;字符。</li>
	<li><code>s</code>&nbsp;是映射始终存在的有效字符串。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 映射规则有两种长度： $1$– $9$ 对应单个数字， $10$– $26$ 带 `#` 占三位。若一律按一位解读，遇到 `10#` 会被拆错。因此扫描时先看 $i+2$ 是否为 `#`：是则取两位数字，否则取一位，指针相应前进 $3$ 或 $1$。

我们直接模拟即可。

遍历字符串 $s$，对于当前遍历到的下标 $i$，如果 $i + 2 < n$ 且 $s[i + 2]$ 为 `#`，则将 $s[i]$ 和 $s[i + 1]$ 组成的字符串转换为整数，加上 `a` 的 ASCII 码值减去 1，然后转换为字符，添加到结果数组中，并将 $i$ 增加 3；否则，将 $s[i]$ 转换为整数，加上 `a` 的 ASCII 码值减去 1，然后转换为字符，添加到结果数组中，并将 $i$ 增加 1。

最后将结果数组转换为字符串返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The mapping has two widths: a single digit for $1$– $9$, and three characters with `#` for $10$– $26$. Reading every token as one digit splits `10#` incorrectly. At each index we look two steps ahead: a `#` consumes two digits, otherwise one digit, and the cursor advances by $3$ or $1$.

We can directly simulate the process.

Traverse the string $s$. For the current index $i$, if $i + 2 < n$ and $s[i + 2]$ is `#`, then convert the substring formed by $s[i]$ and $s[i + 1]$ to an integer, add the ASCII value of `a` minus 1, convert it to a character, add it to the result array, and increment $i$ by 3. Otherwise, convert $s[i]$ to an integer, add the ASCII value of `a` minus 1, convert it to a character, add it to the result array, and increment $i$ by 1.

Finally, convert the result array to a string and return it.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入编码字符串 s"]) --> A["指针 i = 0 从左向右扫描"]
    A --> B{"i + 2 没越界且 s[i+2] = #?"}
    B -->|"是"| C["取两位 s[i..i+1] 映射字母, i 跳 3 步"]
    B -->|"否"| D["取一位 s[i] 映射字母, i 进 1 步"]
    C --> E{"i 小于 len(s)?"}
    D --> E
    E -->|"是"| A
    E -->|"否"| Z(["拼接并返回解码串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1309 Decrypt String from Alphabet to Integer Mapping.js](./1309%20Decrypt%20String%20from%20Alphabet%20to%20Integer%20Mapping.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decrypt-string-from-alphabet-to-integer-mapping/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function freqAlphabets(s) {
    const ans = [];
    for(let i = 0, n = s.length; i < n;){
        if (i + 2 < n && s[i + 2] === '#') {
            ans.push(String.fromCharCode(96 + +s.slice(i, i + 2)));
            i += 3;
        } else {
            ans.push(String.fromCharCode(96 + +s[i]));
            i++;
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[1309 Decrypt String from Alphabet to Integer Mapping.go](./1309%20Decrypt%20String%20from%20Alphabet%20to%20Integer%20Mapping.go)

```go
// @desc see:https://leetcode.com/problems/decrypt-string-from-alphabet-to-integer-mapping/description/

func freqAlphabets(s string) string {
	var ans []byte
	for i, n := 0, len(s); i < n; {
		if i+2 < n && s[i+2] == '#' {
			num := (int(s[i])-'0')*10 + int(s[i+1]) - '0'
			ans = append(ans, byte(num+int('a')-1))
			i += 3
		} else {
			num := int(s[i]) - '0'
			ans = append(ans, byte(num+int('a')-1))
			i += 1
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[1309 Decrypt String from Alphabet to Integer Mapping.rs](./1309%20Decrypt%20String%20from%20Alphabet%20to%20Integer%20Mapping.rs)

```rust
// @desc see:https://leetcode.com/problems/decrypt-string-from-alphabet-to-integer-mapping/description/

impl Solution {
    pub fn freq_alphabets(s: String) -> String {
        let s = s.as_bytes();
        let mut ans = String::new();
        let mut i = 0;
        let n = s.len();
        while i < n {
            if i + 2 < n && s[i + 2] == b'#' {
                let num = (s[i] - b'0') * 10 + (s[i + 1] - b'0');
                ans.push((96 + num) as char);
                i += 3;
            } else {
                let num = s[i] - b'0';
                ans.push((96 + num) as char);
                i += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1309](https://leetcode.cn/problems/decrypt-string-from-alphabet-to-integer-mapping/description/) · [LeetCode #1309](https://leetcode.com/problems/decrypt-string-from-alphabet-to-integer-mapping/description/)。
