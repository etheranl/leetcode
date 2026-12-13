# [3163. 压缩字符串 III (String Compression III)](https://leetcode.cn/problems/string-compression-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/string-compression-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/string-compression-iii/description/) | 源码：[JavaScript](./3163%20String%20Compression%20III.js) · [Go](./3163%20String%20Compression%20III.go) · [Rust](./3163%20String%20Compression%20III.rs)

## 题目描述

<p>给你一个字符串 <code>word</code>，请你使用以下算法进行压缩：</p>

<ul>
	<li>从空字符串 <code>comp</code> 开始。当 <code>word</code> <strong>不为空</strong> 时，执行以下操作：
    <ul>
    	<li>移除 <code>word</code> 的最长单字符前缀，该前缀由单一字符 <code>c</code> 重复多次组成，且该前缀长度 <strong>最多 </strong>为 9 。</li>
    	<li>将前缀的长度和字符 <code>c</code> 追加到 <code>comp</code> 。</li>
    </ul>
    </li>
</ul>

<p>返回字符串 <code>comp</code> 。</p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "abcde"</span></p>

<p><strong>输出：</strong><span class="example-io">"1a1b1c1d1e"</span></p>

<p><strong>解释：</strong></p>

<p>初始时，<code>comp = ""</code> 。进行 5 次操作，每次操作分别选择 <code>"a"</code>、<code>"b"</code>、<code>"c"</code>、<code>"d"</code> 和 <code>"e"</code> 作为前缀。</p>

<p>对每个前缀，将 <code>"1"</code> 和对应的字符追加到 <code>comp</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "aaaaaaaaaaaaaabb"</span></p>

<p><strong>输出：</strong><span class="example-io">"9a5a2b"</span></p>

<p><strong>解释：</strong></p>

<p>初始时，<code>comp = ""</code>。进行 3 次操作，每次操作分别选择 <code>"aaaaaaaaa"</code>、<code>"aaaaa"</code> 和 <code>"bb"</code> 作为前缀。</p>

<ul>
	<li>对于前缀 <code>"aaaaaaaaa"</code>，将 <code>"9"</code> 和 <code>"a"</code> 追加到 <code>comp</code>。</li>
	<li>对于前缀 <code>"aaaaa"</code>，将 <code>"5"</code> 和 <code>"a"</code> 追加到 <code>comp</code>。</li>
	<li>对于前缀 <code>"bb"</code>，将 <code>"2"</code> 和 <code>"b"</code> 追加到 <code>comp</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>word</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 压缩规则是把连续相同字符写成次数（至多 $9$）加字符。手写下标容易在跨 $9$ 时出错。
>
> `groupby` 已按字符分段，每段长度再按 $9$ 切开即可。
>
> 对每段 $k$ 反复取 $x=\min(9,k)$ 追加 `str(x)+c`。一遍线性拼接。

我们可以利用双指针，统计每个字符的连续出现次数。假如当前字符 $c$ 连续出现了 $k$ 次，然后我们将 $k$ 划分成若干个 $x$，每个 $x$ 最大为 $9$，然后将 $x$ 和 $c$ 拼接起来，将每个 $x$ 和 $c$ 拼接起来到结果中。

最后返回结果即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Compression writes a count (at most $9$) plus the character for each run. Manual indices often mishandle splits at $9$.
>
> `groupby` already yields runs; each run is then cut into chunks of size at most $9$.
>
> For a run of length $k$ append `str(x)+c` with $x=\min(9,k)$ until $k$ is exhausted.

We can use two pointers to count the consecutive occurrences of each character. Suppose the current character $c$ appears consecutively $k$ times, then we divide $k$ into several $x$, each $x$ is at most $9$, then we concatenate $x$ and $c$, and append each $x$ and $c$ to the result.

Finally, return the result.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word"]) --> A["初始化双指针 i = 0 与结果列表"]
    A --> B["右移 j 统计连续相同字符长度 k"]
    B --> C{"k 大于 0?"}
    C -->|"是"| D["取 x = min(k, 9) 追加 x + word[i]"]
    D --> E["令 k -= x"]
    E --> C
    C -->|"否"| F["令 i = j 继续下一段"]
    F --> Z(["拼接结果返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3163 String Compression III.js](./3163%20String%20Compression%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/string-compression-iii/description/
 */

/**
 * @param {string} word
 * @return {string}
 */
var compressedString = function (word) {
    const ans = [];
    const n = word.length;
    for (let i = 0; i < n;) {
        let j = i + 1;
        while (j < n && word[j] === word[i]) {
            ++j;
        }
        let k = j - i;
        while (k) {
            const x = Math.min(k, 9);
            ans.push(x + word[i]);
            k -= x;
        }
        i = j;
    }
    return ans.join('');
};
```

### Go

> 源码：[3163 String Compression III.go](./3163%20String%20Compression%20III.go)

```go
// @desc see:https://leetcode.com/problems/string-compression-iii/description/

func compressedString(word string) string {
	ans := []byte{}
	n := len(word)
	for i := 0; i < n; {
		j := i + 1
		for j < n && word[j] == word[i] {
			j++
		}
		k := j - i
		for k > 0 {
			x := min(9, k)
			ans = append(ans, byte('0'+x))
			ans = append(ans, word[i])
			k -= x
		}
		i = j
	}
	return string(ans)
}
```

### Rust

> 源码：[3163 String Compression III.rs](./3163%20String%20Compression%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/string-compression-iii/description/

impl Solution {
    pub fn compressed_string(word: String) -> String {
        let mut result = String::new();
        let mut iter = word.bytes();

        'outer: while let Some(mut first) = iter.next() {
            let mut count = b'1';

            loop {
                if let Some(c) = iter.next() {
                    if c == first {
                        if count < b'8' {
                            count += 1;
                        } else {
                            result.extend(['9', char::from(first)]);

                            break;
                        }
                    } else {
                        result.extend([char::from(count), char::from(first)]);
                        first = c;
                        count = b'1';
                    }
                } else {
                    result.extend([char::from(count), char::from(first)]);

                    break 'outer;
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3163](https://leetcode.cn/problems/string-compression-iii/description/) · [LeetCode #3163](https://leetcode.com/problems/string-compression-iii/description/)。
