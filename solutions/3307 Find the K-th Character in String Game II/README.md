# [3307. 找出第 K 个字符 II (Find the K-th Character in String Game II)](https://leetcode.cn/problems/find-the-k-th-character-in-string-game-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`递归`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-k-th-character-in-string-game-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-k-th-character-in-string-game-ii/description/) | 源码：[JavaScript](./3307%20Find%20the%20K-th%20Character%20in%20String%20Game%20II.js) · [Go](./3307%20Find%20the%20K-th%20Character%20in%20String%20Game%20II.go) · [Rust](./3307%20Find%20the%20K-th%20Character%20in%20String%20Game%20II.rs)

## 题目描述

<p>Alice 和 Bob 正在玩一个游戏。最初，Alice 有一个字符串 <code>word = "a"</code>。</p>

<p>给定一个<strong>正整数</strong> <code>k</code> 和一个整数数组 <code>operations</code>，其中 <code>operations[i]</code> 表示第 <code>i</code> 次操作的<strong>类型</strong>。</p>

<p>现在 Bob 将要求 Alice 按顺序执行<strong> 所有 </strong>操作：</p>

<ul>
	<li>如果 <code>operations[i] == 0</code>，将 <code>word</code> 的一份<strong> 副本追加 </strong>到它自身。</li>
	<li>如果 <code>operations[i] == 1</code>，将 <code>word</code> 中的每个字符<strong> 更改 </strong>为英文字母表中的<strong> 下一个 </strong>字符来生成一个新字符串，并将其<strong> 追加 </strong>到原始的 <code>word</code>。例如，对 <code>"c"</code> 进行操作生成 <code>"cd"</code>，对 <code>"zb"</code> 进行操作生成 <code>"zbac"</code>。</li>
</ul>

<p>在执行所有操作后，返回 <code>word</code> 中第 <code>k</code> 个字符的值。</p>

<p><strong>注意</strong>，在第二种类型的操作中，字符 <code>'z'</code> 可以变成 <code>'a'</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">k = 5, operations = [0,0,0]</span></p>

<p><strong>输出：</strong><span class="example-io">"a"</span></p>

<p><strong>解释：</strong></p>

<p>最初，<code>word == "a"</code>。Alice 按以下方式执行三次操作：</p>

<ul>
	<li>将 <code>"a"</code> 附加到 <code>"a"</code>，<code>word</code> 变为 <code>"aa"</code>。</li>
	<li>将 <code>"aa"</code> 附加到 <code>"aa"</code>，<code>word</code> 变为 <code>"aaaa"</code>。</li>
	<li>将 <code>"aaaa"</code> 附加到 <code>"aaaa"</code>，<code>word</code> 变为 <code>"aaaaaaaa"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">k = 10, operations = [0,1,0,1]</span></p>

<p><strong>输出：</strong><span class="example-io">"b"</span></p>

<p><strong>解释：</strong></p>

<p>最初，<code>word == "a"</code>。Alice 按以下方式执行四次操作：</p>

<ul>
	<li>将 <code>"a"</code> 附加到 <code>"a"</code>，<code>word</code> 变为 <code>"aa"</code>。</li>
	<li>将 <code>"bb"</code> 附加到 <code>"aa"</code>，<code>word</code> 变为 <code>"aabb"</code>。</li>
	<li>将 <code>"aabb"</code> 附加到 <code>"aabb"</code>，<code>word</code> 变为 <code>"aabbaabb"</code>。</li>
	<li>将 <code>"bbccbbcc"</code> 附加到 <code>"aabbaabb"</code>，<code>word</code> 变为 <code>"aabbaabbbbccbbcc"</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 10<sup>14</sup></code></li>
	<li><code>1 &lt;= operations.length &lt;= 100</code></li>
	<li><code>operations[i]</code> 可以是 0 或 1。</li>
	<li>输入保证在执行所有操作后，<code>word</code> 至少有 <code>k</code> 个字符。</li>
</ul>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> $k \le 10^{14}$，不能再像 I 那样构造字符串。每次操作使长度翻倍，第 $k$ 个字符由若干次「是否后移一位」决定。
>
> 先找到刚超过 $k$ 的长度 $n=2^i$，再沿操作逆序回溯：若 $k$ 落在后半段，则它来自前半对应位置，并按 $\textit{operations}[i-1]$ 决定是否累加 $1$，同时把 $k$ 映射回前半。
>
> 直到长度为 $1$，累加量对 $26$ 取模即得字母。回溯次数为 $O(\log k)$。

由于每次操作后，字符串的长度都会翻倍，因此，如果进行 $i$ 次操作，字符串的长度将会是 $2^i$。

我们可以模拟这个过程，找到第一个大于等于 $k$ 的字符串长度 $n$。

接下来，我们再往回推，分情况讨论：

- 如果 $k \gt n / 2$，说明 $k$ 在后半部分，如果此时 $\textit{operations}[i - 1] = 1$，说明 $k$ 所在的字符是由前半部分的字符加上 $1$ 得到的，我们加上 $1$。然后我们更新 $k$ 为 $k - n / 2$。
- 如果 $k \le n / 2$，说明 $k$ 在前半部分，不会受到 $\textit{operations}[i - 1]$ 的影响。
- 接下来，我们更新 $n$ 为 $n / 2$，继续往前推，直到 $n = 1$。

最后，我们将得到的数字对 $26$ 取模，加上 `'a'` 的 ASCII 码，即可得到答案。

时间复杂度 $O(\log k)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Recurrence

> **Thinking**
>
> With $k \le 10^{14}$ we cannot build the string as in part I. Each operation doubles the length, so the $k$-th character is determined by a chain of “shift or not” decisions.
>
> Find the first length $n=2^i$ that is at least $k$, then walk the operations backward. If $k$ lies in the second half, it comes from the matching first-half index and we add $1$ when $\textit{operations}[i-1]=1$, then map $k$ back to the first half.
>
> When the length becomes $1$, the accumulated shift modulo $26$ is the letter. The walk takes $O(\log k)$ steps.

Since the length of the string doubles after each operation, if we perform $i$ operations, the length of the string will be $2^i$.

We can simulate this process to find the first string length $n$ that is greater than or equal to $k$.

Next, we backtrack and discuss the following cases:

- If $k \gt n / 2$, it means $k$ is in the second half. If $\textit{operations}[i - 1] = 1$, it means the character at position $k$ is obtained by adding $1$ to the character in the first half. We add $1$ to it. Then we update $k$ to $k - n / 2$.
- If $k \le n / 2$, it means $k$ is in the first half and is not affected by $\textit{operations}[i - 1]$.
- Next, we update $n$ to $n / 2$ and continue backtracking until $n = 1$.

Finally, we take the resulting number modulo $26$ and add the ASCII code of `'a'` to get the answer.

The time complexity is $O(\log k)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 k 与 operations"]) --> A["倍增长度 n = 2^i 直到 n ≥ k，记录步数 i"]
    A --> B["初始化字母总偏移 d = 0"]
    B --> C{"n 大于 1?"}
    C -->|"是"| D{"k 大于 n / 2 落在后半段?"}
    D -->|"是"| E["k -= n / 2，d 累加 operations[i - 1]"]
    D -->|"否"| F["n 减半，i 减 1"]
    E --> F
    F --> C
    C -->|"否"| Z(["返回字符 a 后移 (d mod 26) 位的结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3307 Find the K-th Character in String Game II.js](./3307%20Find%20the%20K-th%20Character%20in%20String%20Game%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-k-th-character-in-string-game-ii/description/
 */

/**
 * @param {number} k
 * @param {number[]} operations
 * @return {character}
 */
function kthCharacter(k, operations) {
    let n = 1;
    let i = 0;
    while(n < k){
        n *= 2;
        i++;
    }
    let d = 0;
    while(n > 1){
        if (k > n / 2) {
            k -= n / 2;
            d += operations[i - 1];
        }
        n /= 2;
        i--;
    }
    return String.fromCharCode('a'.charCodeAt(0) + d % 26);
}
```

### Go

> 源码：[3307 Find the K-th Character in String Game II.go](./3307%20Find%20the%20K-th%20Character%20in%20String%20Game%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-the-k-th-character-in-string-game-ii/description/

func kthCharacter(k int64, operations []int) byte {
	n := int64(1)
	i := 0
	for n < k {
		n *= 2
		i++
	}
	d := 0
	for n > 1 {
		if k > n/2 {
			k -= n / 2
			d += operations[i-1]
		}
		n /= 2
		i--
	}
	return byte('a' + (d % 26))
}
```

### Rust

> 源码：[3307 Find the K-th Character in String Game II.rs](./3307%20Find%20the%20K-th%20Character%20in%20String%20Game%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-k-th-character-in-string-game-ii/description/

impl Solution {
    pub fn kth_character(mut k: i64, operations: Vec<i32>) -> char {
        let mut n = 1i64;
        let mut i = 0;
        while n < k {
            n *= 2;
            i += 1;
        }
        let mut d = 0;
        while n > 1 {
            if k > n / 2 {
                k -= n / 2;
                d += operations[i - 1] as i64;
            }
            n /= 2;
            i -= 1;
        }
        ((b'a' + (d % 26) as u8) as char)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3307](https://leetcode.cn/problems/find-the-k-th-character-in-string-game-ii/description/) · [LeetCode #3307](https://leetcode.com/problems/find-the-k-th-character-in-string-game-ii/description/)。
