# [3304. 找出第 K 个字符 I (Find the K-th Character in String Game I)](https://leetcode.cn/problems/find-the-k-th-character-in-string-game-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`递归`、`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-k-th-character-in-string-game-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-k-th-character-in-string-game-i/description/) | 源码：[JavaScript](./3304%20Find%20the%20K-th%20Character%20in%20String%20Game%20I.js) · [Go](./3304%20Find%20the%20K-th%20Character%20in%20String%20Game%20I.go) · [Rust](./3304%20Find%20the%20K-th%20Character%20in%20String%20Game%20I.rs)

## 题目描述

<p>Alice 和 Bob 正在玩一个游戏。最初，Alice 有一个字符串 <code>word = "a"</code>。</p>

<p>给定一个<strong>正整数</strong> <code>k</code>。</p>

<p>现在 Bob 会要求 Alice 执行以下操作<strong> 无限次 </strong>:</p>

<ul>
	<li>将 <code>word</code> 中的每个字符<strong> 更改 </strong>为英文字母表中的<strong> 下一个 </strong>字符来生成一个新字符串，并将其<strong> 追加 </strong>到原始的 <code>word</code>。</li>
</ul>

<p>例如，对 <code>"c"</code> 进行操作生成 <code>"cd"</code>，对 <code>"zb"</code> 进行操作生成 <code>"zbac"</code>。</p>

<p>在执行足够多的操作后， <code>word</code> 中 <strong>至少 </strong>存在 <code>k</code> 个字符，此时返回 <code>word</code> 中第 <code>k</code> 个字符的值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">k = 5</span></p>

<p><strong>输出：</strong><span class="example-io">"b"</span></p>

<p><strong>解释：</strong></p>

<p>最初，<code>word = "a"</code>。需要进行三次操作:</p>

<ul>
	<li>生成的字符串是 <code>"b"</code>，<code>word</code> 变为 <code>"ab"</code>。</li>
	<li>生成的字符串是 <code>"bc"</code>，<code>word</code> 变为 <code>"abbc"</code>。</li>
	<li>生成的字符串是 <code>"bccd"</code>，<code>word</code> 变为 <code>"abbcbccd"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">k = 10</span></p>

<p><strong>输出：</strong><span class="example-io">"c"</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 500</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每次操作把当前串每位字母后移一位再拼到末尾，长度翻倍。 $k \le 500$，直接模拟直到长度不小于 $k$ 即可。
>
> 不必真正维护字符串对象：用 $0..25$ 表示相对 $\texttt{a}$ 的偏移，复制时统一加一并对 $26$ 取模。
>
> 长度足够后取下标 $k-1$ 对应的字母。

我们可以使用一个数组 $\textit{word}$ 来存储每次操作后的字符串，当 $\textit{word}$ 的长度小于 $k$ 时，我们不断地对 $\textit{word}$ 进行操作。

最后返回 $\textit{word}[k - 1]$ 即可。

时间复杂度 $O(k)$，空间复杂度 $O(k)$。其中 $k$ 为输入参数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each operation appends a copy of the current word with every letter shifted by one, doubling the length. Since $k \le 500$, we can simulate until the length is at least $k$.
>
> Storing offsets in $0..25$ avoids building strings: the appended half is the old half plus one, modulo $26$.
>
> The answer is the letter at index $k-1$ once the array is long enough.

We can use an array $\textit{word}$ to store the string after each operation. When the length of $\textit{word}$ is less than $k$, we continuously perform operations on $\textit{word}$.

Finally, return $\textit{word}[k - 1]$.

The time complexity is $O(k)$, and the space complexity is $O(k)$, where $k$ is the input parameter.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 k"]) --> A["初始化偏移数组 word = [0]"]
    A --> B{"word 长度小于 k?"}
    B -->|"是"| C["将 word 每项映射为 (x + 1) mod 26 并追加到末尾"]
    C --> B
    B -->|"否"| Z(["取 word[k - 1] 加上 a 转为字符返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3304 Find the K-th Character in String Game I.js](./3304%20Find%20the%20K-th%20Character%20in%20String%20Game%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-k-th-character-in-string-game-i/description/
 */

/**
 * @param {number} k
 * @return {character}
 */
function kthCharacter(k) {
    const word = [
        0
    ];
    while(word.length < k){
        word.push(...word.map((x)=>(x + 1) % 26));
    }
    return String.fromCharCode(97 + word[k - 1]);
}
```

### Go

> 源码：[3304 Find the K-th Character in String Game I.go](./3304%20Find%20the%20K-th%20Character%20in%20String%20Game%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-the-k-th-character-in-string-game-i/description/

func kthCharacter(k int) byte {
	word := []int{0}
	for len(word) < k {
		m := len(word)
		for i := 0; i < m; i++ {
			word = append(word, (word[i]+1)%26)
		}
	}
	return 'a' + byte(word[k-1])
}
```

### Rust

> 源码：[3304 Find the K-th Character in String Game I.rs](./3304%20Find%20the%20K-th%20Character%20in%20String%20Game%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-k-th-character-in-string-game-i/description/

impl Solution {
    pub fn kth_character(k: i32) -> char {
        let mut word = vec![0];
        while word.len() < k as usize {
            let m = word.len();
            for i in 0..m {
                word.push((word[i] + 1) % 26);
            }
        }
        (b'a' + word[(k - 1) as usize] as u8) as char
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3304](https://leetcode.cn/problems/find-the-k-th-character-in-string-game-i/description/) · [LeetCode #3304](https://leetcode.com/problems/find-the-k-th-character-in-string-game-i/description/)。
