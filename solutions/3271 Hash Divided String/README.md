# [3271. 哈希分割字符串 (Hash Divided String)](https://leetcode.cn/problems/hash-divided-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/hash-divided-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/hash-divided-string/description/) | 源码：[JavaScript](./3271%20Hash%20Divided%20String.js) · [Go](./3271%20Hash%20Divided%20String.go) · [Rust](./3271%20Hash%20Divided%20String.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的字符串 <code>s</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，<code>n</code>&nbsp;是 <code>k</code>&nbsp;的 <strong>倍数</strong>&nbsp;。你的任务是将字符串 <code>s</code>&nbsp;哈希为一个长度为 <code>n / k</code>&nbsp;的新字符串&nbsp;<code>result</code>&nbsp;。</p>

<p>首先，将&nbsp;<code>s</code>&nbsp;分割成&nbsp;<code>n / k</code>&nbsp;个&nbsp;<strong><span data-keyword="substring-nonempty">子字符串</span></strong>&nbsp;，每个子字符串的长度都为&nbsp;<code>k</code>&nbsp;。然后，将&nbsp;<code>result</code>&nbsp;初始化为一个 <strong>空</strong>&nbsp;字符串。</p>

<p>我们依次从前往后处理每一个 <strong>子字符串</strong>&nbsp;：</p>

<ul>
	<li>一个字符的 <strong>哈希值</strong>&nbsp;是它在 <strong>字母表</strong>&nbsp;中的下标（也就是&nbsp;<code>'a' →<!-- notionvc: d3f8e4c2-23cd-41ad-a14b-101dfe4c5aba --> 0</code>&nbsp;，<code>'b' →<!-- notionvc: d3f8e4c2-23cd-41ad-a14b-101dfe4c5aba --> 1</code>&nbsp;，... ，<code>'z' →<!-- notionvc: d3f8e4c2-23cd-41ad-a14b-101dfe4c5aba --> 25</code>）。</li>
	<li>将子字符串中字母的 <strong>哈希值</strong>&nbsp;求和。</li>
	<li>将和对 26 取余，将结果记为&nbsp;<code>hashedChar</code>&nbsp;。</li>
	<li>找到小写字母表中 <code>hashedChar</code>&nbsp;对应的字符。</li>
	<li>将该字符添加到&nbsp;<code>result</code>&nbsp;的末尾。</li>
</ul>

<p>返回&nbsp;<code>result</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "abcd", k = 2</span></p>

<p><span class="example-io"><b>输出：</b>"bf"</span></p>

<p><b>解释：</b></p>

<p>第一个字符串为&nbsp;<code>"ab"</code>&nbsp;，<code>0 + 1 = 1</code>&nbsp;，<code>1 % 26 = 1</code>&nbsp;，<code>result[0] = 'b'</code>&nbsp;。</p>

<p>第二个字符串为： <code>"cd"</code>&nbsp;，<code>2 + 3 = 5</code>&nbsp;，<code>5 % 26 = 5</code>&nbsp;，<code>result[1] = 'f'</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "mxz", k = 3</span></p>

<p><span class="example-io"><b>输出：</b>"i"</span></p>

<p><b>解释：</b></p>

<p>唯一的子字符串为&nbsp;<code>"mxz"</code>&nbsp;，<code>12 + 23 + 25 = 60</code>&nbsp;，<code>60 % 26 = 8</code>&nbsp;，<code>result[0] = 'i'</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 100</code></li>
	<li><code>k &lt;= s.length &lt;= 1000</code></li>
	<li><code>s.length</code>&nbsp;能被 <code>k</code>&nbsp;整除。</li>
	<li><code>s</code> 只含有小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 把 $s$ 每 $k$ 个字符映射成一个字母： $\sum (s_j-\texttt{a}) \bmod 26$。 $n\le 1000$ 且 $n$ 能被 $k$ 整除，按块模拟即可。
>
> 步长 $k$ 切开，块内累加码点再取模，转回字符。线性一遍。

我们可以按照题目描述的步骤模拟即可。

遍历字符串 $s$，每次取 $k$ 个字符，计算它们的哈希值之和，记为 $t$，然后对 $t$ 取模 $26$，找到对应的字符，将其添加到结果字符串的末尾。

最后返回结果字符串即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each block of $k$ characters becomes one letter: $\sum (s_j-\texttt{a}) \bmod 26$. $n\le 1000$ and $k$ divides $n$, so a direct block scan is enough.
>
> Step by $k$, sum codes in the block, reduce modulo $26$, and convert back. One linear pass.

We can simulate the process according to the steps described in the problem.

Traverse the string $s$, and each time take $k$ characters, calculate the sum of their hash values, denoted as $t$. Then, take $t$ modulo $26$ to find the corresponding character and add it to the end of the result string.

Finally, return the result string.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与步长 k"]) --> A["初始化结果列表 ans，步长 k 推进下标 i"]
    A --> B["累加当前块 s[i..i+k-1] 各字符相对 'a' 偏移之和 t"]
    B --> C["计算 t % 26 并转换回对应小写字母存入 ans"]
    C --> D{"i + k 小于 n?"}
    D -->|"是"| A
    D -->|"否"| Z(["拼接 ans 为字符串并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3271 Hash Divided String.js](./3271%20Hash%20Divided%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/hash-divided-string/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function stringHash(s, k) {
    const ans = [];
    const n = s.length;
    for(let i = 0; i < n; i += k){
        let t = 0;
        for(let j = i; j < i + k; j++){
            t += s.charCodeAt(j) - 97;
        }
        const hashedChar = t % 26;
        ans.push(String.fromCharCode(97 + hashedChar));
    }
    return ans.join('');
}
```

### Go

> 源码：[3271 Hash Divided String.go](./3271%20Hash%20Divided%20String.go)

```go
// @desc see:https://leetcode.com/problems/hash-divided-string/description/

func stringHash(s string, k int) string {
	n := len(s)
	ans := make([]byte, 0, n/k)

	for i := 0; i < n; i += k {
		t := 0
		for j := i; j < i+k; j++ {
			t += int(s[j] - 'a')
		}
		hashedChar := t % 26
		ans = append(ans, 'a'+byte(hashedChar))
	}

	return string(ans)
}
```

### Rust

> 源码：[3271 Hash Divided String.rs](./3271%20Hash%20Divided%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/hash-divided-string/description/

impl Solution {
    pub fn string_hash(s: String, k: i32) -> String {
        let mut s = s.into_bytes();
        let mut restart = k;
        let mut sum = b'a';

        s.retain_mut(|target| {
            sum += *target - b'a';

            if sum > b'z' {
                sum -= 26;
            }

            restart -= 1;

            if restart == 0 {
                *target = sum;
                restart = k;
                sum = b'a';

                true
            } else {
                false
            }
        });

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3271](https://leetcode.cn/problems/hash-divided-string/description/) · [LeetCode #3271](https://leetcode.com/problems/hash-divided-string/description/)。
