# [4131. 解密消息 (Decrypt the Message)](https://leetcode.cn/problems/decrypt-the-message/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/decrypt-the-message/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decrypt-the-message/description/) | 源码：[JavaScript](./4131%20Decrypt%20the%20Message.js) · [Go](./4131%20Decrypt%20the%20Message.go) · [Rust](./4131%20Decrypt%20the%20Message.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，表示一条由一个或多个标记（token）组成的加密消息。</p>

<p>每个标记均由小写英文字母组成，后面紧跟一个 <code>'#'</code> 和一个表示其加密密钥的整数。标记之间用单个空格分隔。</p>

<p>要&nbsp;<strong>解密&nbsp;</strong>一个标记，将每个字母向 <strong>前&nbsp;</strong>移动其密钥所指定的位数。字母表是循环的，因此将 <code>'a'</code> 向前移动一位会得到 <code>'z'</code>。</p>

<p>返回&nbsp;<strong>解密后的消息&nbsp;</strong>，其中密钥已被移除，解密后的单词保持原有顺序，并用单个空格分隔。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abc#1"</span></p>

<p><strong>输出:</strong> <span class="example-io">"zab"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>标记 <code>"abc#1"</code> 的密钥为 1，因此每个字母都向前移动一位。</li>
	<li>字母 <code>'a'</code> 循环到 <code>'z'</code>，而 <code>'b'</code> 和 <code>'c'</code> 分别变成 <code>'a'</code> 和 <code>'b'</code>。</li>
	<li>因此，解密后的消息是 <code>"zab"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "az#2 bcd#27"</span></p>

<p><strong>输出:</strong> <span class="example-io">"yx abc"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>标记 <code>"az#2"</code> 的密钥为 2，因此其字母向前移动两位，变成 <code>"yx"</code>。</li>
	<li>标记 <code>"bcd#27"</code> 的密钥为 27，这等同于向前移动一位。其字母变成 <code>"abc"</code>。</li>
	<li>因此，解密后的消息是 <code>"yx abc"</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母、<code>'#'</code>、数字和空格组成。</li>
	<li>标记之间恰好由一个空格分隔，且不含前导或尾随空格。</li>
	<li>每个标记包含一个或多个小写英文字母，后面紧跟 <code>'#'</code> 以及一个在 <code>[1, 10<sup>9</sup>]</code> 范围内的整数（不含前导零）。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $s$ 的长度达到 $10^5$，密钥最大是 $10^9$。按密钥把每个字母逐位前移，单次就会超时。
>
> 字母表只有 $26$ 个字母，向前移动 $x$ 位与移动 $x \bmod 26$ 位相同，每个标记的开销就只跟字母个数有关。
>
> 标记由字母串、`#` 和密钥连在一起。按空格切开后，`#` 左边是密文，右边是密钥。字母 $c$ 解密为下标 $(c-\text{'a'}-x \bmod 26+26) \bmod 26$ 对应的小写字母。先加 $26$ 再取模，是为了让减法得到的下标保持非负。
>
> 各标记互不影响，按原顺序解密后用单个空格拼回即可。

我们按空格把 $s$ 拆成若干标记。每个标记中，`#` 左侧是小写字母组成的密文，右侧是密钥 $x$。字母表长度为 $26$，实际位移量是 $x \bmod 26$。

对密文中的每个字母 $c$，把它在字母表中的下标减去该位移量。下标可能为负，因此先加上 $26$，再对 $26$ 取模，得到解密后的字母。去掉密钥后，各单词仍按原来的顺序，用单个空格连接。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The length of $s$ reaches $10^5$, and a key can be as large as $10^9$. Shifting each letter one step at a time does not fit.
>
> The alphabet has only $26$ letters, so moving backward by $x$ is the same as moving by $x \bmod 26$. The cost of a token then depends only on how many letters it contains.
>
> A token is a run of letters, a `#`, and a key. After splitting on spaces, the text before `#` is the ciphertext and the integer after it is $x$. Letter $c$ decrypts to the lowercase letter at index $(c-\text{'a'}-x \bmod 26+26) \bmod 26$. Adding $26$ before the modulo keeps the index non-negative.
>
> Tokens do not affect one another. Decrypt them in order and join the words with a single space.

Split $s$ into tokens on spaces. In each token, the letters before `#` are the ciphertext and the integer after `#` is the key $x$. The alphabet has length $26$, so the shift is $x \bmod 26$.

For each letter $c$, subtract that shift from its alphabetic index. The index may be negative, so add $26$ before reducing modulo $26$. Drop the keys, keep the original order, and join the words with a single space.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入加密消息字符串 s"]) --> A["按空格切分字符串得到若干密文标记"]
    A --> B["在 # 处分割出密文串与密钥数字 x"]
    B --> C["计算有效前移量 shift = x mod 26"]
    C --> D["逐字符计算 (c - 97 - shift + 26) mod 26 还原明文"]
    D --> E["将各解密单词用空格拼接"]
    E --> Z(["返回解密后完整消息"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4131 Decrypt the Message.js](./4131%20Decrypt%20the%20Message.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decrypt-the-message/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function decryptMessage(s) {
    return s.split(/\s+/).map((w)=>{
        const i = w.indexOf('#');
        const x = Number(w.slice(i + 1)) % 26;
        return Array.from(w.slice(0, i), (c)=>String.fromCharCode('a'.charCodeAt(0) + (c.charCodeAt(0) - 97 - x + 26) % 26)).join('');
    }).join(' ');
}
```

### Go

> 源码：[4131 Decrypt the Message.go](./4131%20Decrypt%20the%20Message.go)

```go
// @desc see:https://leetcode.com/problems/decrypt-the-message/description/

func decryptMessage(s string) string {
	words := strings.Fields(s)
	ans := make([]string, 0, len(words))
	for _, w := range words {
		i := strings.IndexByte(w, '#')
		x, _ := strconv.Atoi(w[i+1:])
		x %= 26
		t := make([]byte, i)
		for j := 0; j < i; j++ {
			t[j] = byte('a' + (int(w[j]-'a')-x+26)%26)
		}
		ans = append(ans, string(t))
	}
	return strings.Join(ans, " ")
}
```

### Rust

> 源码：[4131 Decrypt the Message.rs](./4131%20Decrypt%20the%20Message.rs)

```rust
// @desc see:https://leetcode.com/problems/decrypt-the-message/description/

use std::cell::Cell;

impl Solution {
    pub fn decrypt_message(s: String) -> String {
        let mut s = s.into_bytes();
        let mut word_start = 0;
        let mut written = 0;

        loop {
            let word_end = word_start + s[word_start..].iter().position(|&c| c == b'#').unwrap();
            let key_start = word_end + 1;

            let key_end = s[key_start..]
                .iter()
                .position(|&c| c == b' ')
                .map_or(s.len(), |i| key_start + i);

            let mut key = 0;

            for &c in &s[key_start..key_end] {
                key = key * 10 + u32::from(c - b'0');
            }

            let key = (key % 26) as u8;

            if written != 0 {
                s[written] = b' ';
                written += 1;
            }

            let cells = Cell::from_mut(&mut *s).as_slice_of_cells();

            cells[written..]
                .iter()
                .zip(&cells[word_start..word_end])
                .for_each(|(target, source)| {
                    let mut candidate = source.get() - key;

                    if candidate < b'a' {
                        candidate += 26;
                    }

                    target.set(candidate);
                });

            written += word_end - word_start;

            if key_end == s.len() {
                break;
            }

            word_start = key_end + 1;
        }

        s.truncate(written);

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4131](https://leetcode.cn/problems/decrypt-the-message/description/) · [LeetCode #4131](https://leetcode.com/problems/decrypt-the-message/description/)。
