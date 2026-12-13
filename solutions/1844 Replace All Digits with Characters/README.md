# [1844. 将所有数字用字符替换 (Replace All Digits with Characters)](https://leetcode.cn/problems/replace-all-digits-with-characters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/replace-all-digits-with-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/replace-all-digits-with-characters/description/) | 源码：[JavaScript](./1844%20Replace%20All%20Digits%20with%20Characters.js) · [Go](./1844%20Replace%20All%20Digits%20with%20Characters.go) · [Rust](./1844%20Replace%20All%20Digits%20with%20Characters.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>s</code> ，它的 <strong>偶数</strong> 下标处为小写英文字母，<strong>奇数</strong> 下标处为数字。</p>

<p>定义一个函数 <code>shift(c, x)</code> ，其中 <code>c</code> 是一个字符且 <code>x</code> 是一个数字，函数返回字母表中 <code>c</code> 后面第 <code>x</code> 个字符。</p>

<ul>
	<li>比方说，<code>shift('a', 5) = 'f'</code> 和 <code>shift('x', 0) = 'x'</code> 。</li>
</ul>

<p>对于每个 <strong>奇数</strong> 下标 <code>i</code> ，你需要将数字 <code>s[i]</code> 用 <code>shift(s[i-1], s[i])</code> 替换。</p>

<p>请你替换所有数字以后，将字符串 <code>s</code> 返回。题目 <strong>保证</strong><em> </em><code>shift(s[i-1], s[i])</code> 不会超过 <code>'z'</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "a1c1e1"
<b>输出：</b>"abcdef"
<strong>解释：</strong>数字被替换结果如下：
- s[1] -&gt; shift('a',1) = 'b'
- s[3] -&gt; shift('c',1) = 'd'
- s[5] -&gt; shift('e',1) = 'f'</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "a1b2c3d4e"
<b>输出：</b>"abbdcfdhe"
<strong>解释：</strong>数字被替换结果如下：
- s[1] -&gt; shift('a',1) = 'b'
- s[3] -&gt; shift('b',2) = 'd'
- s[5] -&gt; shift('c',3) = 'f'
- s[7] -&gt; shift('d',4) = 'h'</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 只包含小写英文字母和数字。</li>
	<li>对所有 <strong>奇数</strong> 下标处的 <code>i</code> ，满足 <code>shift(s[i-1], s[i]) &lt;= 'z'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 奇数下标的数字表示把前一个字母后移的步数。规则局部且互不依赖。
>
> 按步长 $2$ 遍历奇数下标，用前一字符的编码加上该数字写回即可。

遍历字符串，对于奇数下标的字符，将其替换为前一个字符后移对应位数的字符。

最后返回替换后的字符串。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each odd-index digit shifts the previous letter. The replacements are independent.
>
> Walk odd indices with step $2$ and write $\textit{chr}(\textit{ord}(s[i-1])+\textit{digit})$.

Traverse the string, for characters at odd indices, replace them with the character that is a certain number of positions after the previous character.

Finally, return the replaced string.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["将字符串 s 转为字符数组 ans"]) --> A["按步长 2 遍历奇数下标 i"]
    A --> B["取前一位字符编码加上数字 ans[i]"]
    B --> C["将新字符写回 ans[i]"]
    C --> A
    A -->|"遍历结束"| Z(["拼接并返回结果字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1844 Replace All Digits with Characters.js](./1844%20Replace%20All%20Digits%20with%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/replace-all-digits-with-characters/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function replaceDigits(s) {
    const n = s.length;
    const ans = [
        ...s
    ];
    for(let i = 1; i < n; i += 2){
        ans[i] = String.fromCharCode(ans[i - 1].charCodeAt(0) + Number(ans[i]));
    }
    return ans.join('');
}
```

### Go

> 源码：[1844 Replace All Digits with Characters.go](./1844%20Replace%20All%20Digits%20with%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/replace-all-digits-with-characters/description/

func replaceDigits(s string) string {
	cs := []byte(s)
	for i := 1; i < len(s); i += 2 {
		cs[i] = cs[i-1] + cs[i] - '0'
	}
	return string(cs)
}
```

### Rust

> 源码：[1844 Replace All Digits with Characters.rs](./1844%20Replace%20All%20Digits%20with%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/replace-all-digits-with-characters/description/

impl Solution {
    pub fn replace_digits(s: String) -> String {
        let n = s.len();
        let mut ans = s.into_bytes();
        let mut i = 1;
        while i < n {
            ans[i] = ans[i - 1] + (ans[i] - b'0');
            i += 2;
        }
        ans.into_iter().map(char::from).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1844](https://leetcode.cn/problems/replace-all-digits-with-characters/description/) · [LeetCode #1844](https://leetcode.com/problems/replace-all-digits-with-characters/description/)。
