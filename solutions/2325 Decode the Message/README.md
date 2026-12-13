# [2325. 解密消息 (Decode the Message)](https://leetcode.cn/problems/decode-the-message/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/decode-the-message/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decode-the-message/description/) | 源码：[JavaScript](./2325%20Decode%20the%20Message.js) · [Go](./2325%20Decode%20the%20Message.go) · [Rust](./2325%20Decode%20the%20Message.rs)

## 题目描述

<p>给你字符串 <code>key</code> 和 <code>message</code> ，分别表示一个加密密钥和一段加密消息。解密 <code>message</code> 的步骤如下：</p>

<ol>
	<li>使用 <code>key</code> 中 26 个英文小写字母第一次出现的顺序作为替换表中的字母 <strong>顺序</strong> 。</li>
	<li>将替换表与普通英文字母表对齐，形成对照表。</li>
	<li>按照对照表 <strong>替换</strong> <code>message</code> 中的每个字母。</li>
	<li>空格 <code>' '</code> 保持不变。</li>
</ol>

<ul>
	<li>例如，<code>key = "<em><strong>hap</strong></em>p<em><strong>y</strong></em> <em><strong>bo</strong></em>y"</code>（实际的加密密钥会包含字母表中每个字母 <strong>至少一次</strong>），据此，可以得到部分对照表（<code>'h' -&gt; 'a'</code>、<code>'a' -&gt; 'b'</code>、<code>'p' -&gt; 'c'</code>、<code>'y' -&gt; 'd'</code>、<code>'b' -&gt; 'e'</code>、<code>'o' -&gt; 'f'</code>）。</li>
</ul>

<p>返回解密后的消息。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1new4.jpg" style="width: 752px; height: 150px;" /></p>

<pre>
<strong>输入：</strong>key = "the quick brown fox jumps over the lazy dog", message = "vkbs bs t suepuv"
<strong>输出：</strong>"this is a secret"
<strong>解释：</strong>对照表如上图所示。
提取 "<em><strong>the</strong></em> <em><strong>quick</strong></em> <em><strong>brown</strong></em> <em><strong>f</strong></em>o<em><strong>x</strong></em> <em><strong>j</strong></em>u<em><strong>mps</strong></em> o<em><strong>v</strong></em>er the <em><strong>lazy</strong></em> <em><strong>d</strong></em>o<em><strong>g</strong></em>" 中每个字母的首次出现可以得到替换表。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2new.jpg" style="width: 754px; height: 150px;" /></p>

<pre>
<strong>输入：</strong>key = "eljuxhpwnyrdgtqkviszcfmabo", message = "zwx hnfx lqantp mnoeius ycgk vcnjrdb"
<strong>输出：</strong>"the five boxing wizards jump quickly"
<strong>解释：</strong>对照表如上图所示。
提取 "<em><strong>eljuxhpwnyrdgtqkviszcfmabo</strong></em>" 中每个字母的首次出现可以得到替换表。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>26 &lt;= key.length &lt;= 2000</code></li>
	<li><code>key</code> 由小写英文字母及 <code>' '</code> 组成</li>
	<li><code>key</code> 包含英文字母表中每个字符（<code>'a'</code> 到 <code>'z'</code>）<strong>至少一次</strong></li>
	<li><code>1 &lt;= message.length &lt;= 2000</code></li>
	<li><code>message</code> 由小写英文字母和 <code>' '</code> 组成</li>
</ul>

## 解题思路（中文）

### 方法一：数组或哈希表

> **思考**
>
> 密钥按首次出现的字母依次对应 $a,b,c,\ldots$。 $\textit{key}$ 与 $\textit{message}$ 均不超过 $2000$，建表后替换即可。
>
> 用哈希表记下每个字母第一次出现时分到的明文，空格保持空格。遍历 $\textit{message}$ 按表写出译文，避免对每个字符重新扫描密钥。

我们可以使用数组或哈希表 $d$ 存储对照表，然后遍历 $\textit{message}$ 中的每个字符，将其替换为对应的字符即可。

时间复杂度 $O(m + n)$，空间复杂度 $O(C)$。其中 $m$ 和 $n$ 分别为 $\textit{key}$ 和 $\textit{message}$ 的长度；而 $C$ 为字符集大小。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The key maps letters, in order of first appearance, to $a,b,c,\ldots$. Both strings are at most $2000$ long, so a substitution table is enough.
>
> Record the plaintext assigned at each letter’s first occurrence; keep spaces. Decode $\textit{message}$ by table lookup instead of rescanning the key.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入密钥 key 与密文 message"]) --> A["初始化映射表 d, 空格映射到空格"]
    A --> B["遍历 key 中字符 c"]
    B --> C{"c 非空格且未在 d 中?"}
    C -->|"是"| D["将 c 映射到下一顺位小写字母"]
    D --> B
    C -->|"否"| B
    B -->|"映射建完"| E["遍历 message 按表 d 逐字符替换"]
    E --> Z(["拼接返回解密字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2325 Decode the Message.js](./2325%20Decode%20the%20Message.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decode-the-message/description/
 */

/**
 * @param {string} key
 * @param {string} message
 * @return {string}
 */
function decodeMessage(key, message) {
    const d = new Map();
    for (const c of key){
        if (c === ' ' || d.has(c)) {
            continue;
        }
        d.set(c, String.fromCharCode('a'.charCodeAt(0) + d.size));
    }
    d.set(' ', ' ');
    return [
        ...message
    ].map((v)=>d.get(v)).join('');
}
```

### Go

> 源码：[2325 Decode the Message.go](./2325%20Decode%20the%20Message.go)

```go
// @desc see:https://leetcode.com/problems/decode-the-message/description/

func decodeMessage(key string, message string) string {
	d := [128]byte{}
	d[' '] = ' '
	for i, j := 0, 0; i < len(key); i++ {
		if d[key[i]] == 0 {
			d[key[i]] = byte('a' + j)
			j++
		}
	}
	ans := []byte(message)
	for i, c := range ans {
		ans[i] = d[c]
	}
	return string(ans)
}
```

### Rust

> 源码：[2325 Decode the Message.rs](./2325%20Decode%20the%20Message.rs)

```rust
// @desc see:https://leetcode.com/problems/decode-the-message/description/

use std::collections::HashMap;
impl Solution {
    pub fn decode_message(key: String, message: String) -> String {
        let mut d = HashMap::new();
        for c in key.as_bytes() {
            if *c == b' ' || d.contains_key(c) {
                continue;
            }
            d.insert(c, char::from((97 + d.len()) as u8));
        }
        message
            .as_bytes()
            .iter()
            .map(|c| d.get(c).unwrap_or(&' '))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2325](https://leetcode.cn/problems/decode-the-message/description/) · [LeetCode #2325](https://leetcode.com/problems/decode-the-message/description/)。
