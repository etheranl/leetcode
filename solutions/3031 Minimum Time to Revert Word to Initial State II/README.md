# [3031. 将单词恢复初始状态所需的最短时间 II (Minimum Time to Revert Word to Initial State II)](https://leetcode.cn/problems/minimum-time-to-revert-word-to-initial-state-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`字符串匹配`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-revert-word-to-initial-state-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-ii/description/) | 源码：[JavaScript](./3031%20Minimum%20Time%20to%20Revert%20Word%20to%20Initial%20State%20II.js) · [Go](./3031%20Minimum%20Time%20to%20Revert%20Word%20to%20Initial%20State%20II.go) · [Rust](./3031%20Minimum%20Time%20to%20Revert%20Word%20to%20Initial%20State%20II.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>word</code> 和一个整数 <code>k</code> 。</p>

<p>在每一秒，你必须执行以下操作：</p>

<ul>
	<li>移除 <code>word</code> 的前 <code>k</code> 个字符。</li>
	<li>在 <code>word</code> 的末尾添加 <code>k</code> 个任意字符。</li>
</ul>

<p><strong>注意 </strong>添加的字符不必和移除的字符相同。但是，必须在每一秒钟都执行 <strong>两种 </strong>操作。</p>

<p>返回将 <code>word</code> 恢复到其 <strong>初始 </strong>状态所需的 <strong>最短 </strong>时间（该时间必须大于零）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>word = "abacaba", k = 3
<strong>输出：</strong>2
<strong>解释：</strong>
第 1 秒，移除 word 的前缀 "aba"，并在末尾添加 "bac" 。因此，word 变为 "cababac"。
第 2 秒，移除 word 的前缀 "cab"，并在末尾添加 "aba" 。因此，word 变为 "abacaba" 并恢复到始状态。
可以证明，2 秒是 word 恢复到其初始状态所需的最短时间。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>word = "abacaba", k = 4
<strong>输出：</strong>1
<strong>解释：
</strong>第 1 秒，移除 word 的前缀 "abac"，并在末尾添加 "caba" 。因此，word 变为 "abacaba" 并恢复到初始状态。
可以证明，1 秒是 word 恢复到其初始状态所需的最短时间。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>word = "abcbabcd", k = 2
<strong>输出：</strong>4
<strong>解释：</strong>
每一秒，我们都移除 word 的前 2 个字符，并在 word 末尾添加相同的字符。
4 秒后，word 变为 "abcbabcd" 并恢复到初始状态。
可以证明，4 秒是 word 恢复到其初始状态所需的最短时间。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= word.length</code></li>
	<li><code>word</code>仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 字符串哈希

> **思考**
>
> 题意与 I 相同，但 $n \le 10^6$，逐次比较后缀与前缀会超时。
>
> I 的第二种做法已把每次比较降为哈希查询。本范围必须采用该做法。
>
> 预处理前缀哈希后，枚举 $k$ 的倍数并在 $O(1)$ 内比较 $\textit{word}[1..n-i]$ 与 $\textit{word}[i+1..n]$。

我们不妨假设，如果只操作一次，就能使得 $\textit{word}$ 恢复到初始状态，那么意味着 `word[k:]` 是 $\textit{word}$ 的前缀，即 `word[k:] == word[:n-k]`。

如果有多次操作，不妨设 $i$ 为操作次数，那么意味着 `word[k*i:]` 是 $\textit{word}$ 的前缀，即 `word[k*i:] == word[:n-k*i]`。

因此，我们可以枚举操作次数，利用字符串哈希来判断两个字符串是否相等。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The statement matches part I, but $n \le 10^6$, so comparing suffixes with prefixes naively times out.
>
> The hashed check from part I’s second method is now mandatory.
>
> After a prefix-hash table is built, we try multiples of $k$ and compare $\textit{word}[1..n-i]$ with $\textit{word}[i+1..n]$ in $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 word 与 k, 长度 n"]) --> A["计算 word 的 Z 函数数组 z[0..n-1]"]
    A --> B["从 i = k 开始按步长 k 枚举"]
    B --> C{"i 小于 n 且 z[i] = n - i?"}
    C -->|"是"| Z(["返回 i / k"])
    C -->|"否"| D{"i + k 小于 n?"}
    D -->|"是"| E["i 加上 k, 继续检查"]
    E --> C
    D -->|"否"| F(["返回 ceil(n / k)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3031 Minimum Time to Revert Word to Initial State II.js](./3031%20Minimum%20Time%20to%20Revert%20Word%20to%20Initial%20State%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-ii/description/
 */

/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var minimumTimeToInitialState = function(word, k) {
  const n = word.length;
  const z = new Int32Array(n);
  for (let i = 1, l = 0, r = 0; i < n; i++) {
    if (i <= r && z[i - l] < r - i + 1) {
      z[i] = z[i - l];
    } else {
      let zi = Math.max(0, r - i + 1);
      while (
        i + zi < n &&
        word.charCodeAt(zi) === word.charCodeAt(i + zi)
      ) {
        zi++;
      }
      z[i] = zi;
    }
    if (i + z[i] - 1 > r) {
      l = i;
      r = i + z[i] - 1;
    }
    if (i % k === 0 && z[i] >= n - i) {
      return i / k;
    }
  }
  return Math.ceil(n / k);
};
```

### Go

> 源码：[3031 Minimum Time to Revert Word to Initial State II.go](./3031%20Minimum%20Time%20to%20Revert%20Word%20to%20Initial%20State%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-ii/description/

type Hashing struct {
	p   []int64
	h   []int64
	mod int64
}

func NewHashing(word string, base int64, mod int64) *Hashing {
	n := len(word)
	p := make([]int64, n+1)
	h := make([]int64, n+1)
	p[0] = 1
	for i := 1; i <= n; i++ {
		p[i] = (p[i-1] * base) % mod
		h[i] = (h[i-1]*base + int64(word[i-1]-'a')) % mod
	}
	return &Hashing{p, h, mod}
}

func (hashing *Hashing) Query(l, r int) int64 {
	return (hashing.h[r] - hashing.h[l-1]*hashing.p[r-l+1]%hashing.mod + hashing.mod) % hashing.mod
}

func minimumTimeToInitialState(word string, k int) int {
	hashing := NewHashing(word, 13331, 998244353)
	n := len(word)
	for i := k; i < n; i += k {
		if hashing.Query(1, n-i) == hashing.Query(i+1, n) {
			return i / k
		}
	}
	return (n + k - 1) / k
}
```

### Rust

> 源码：[3031 Minimum Time to Revert Word to Initial State II.rs](./3031%20Minimum%20Time%20to%20Revert%20Word%20to%20Initial%20State%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-ii/description/

struct Hashing {
    p: Vec<i64>,
    h: Vec<i64>,
    md: i64,
}

impl Hashing {
    fn new(word: &[u8], base: i64, md: i64) -> Self {
        let n = word.len();
        let mut p = vec![0i64; n + 1];
        let mut h = vec![0i64; n + 1];
        p[0] = 1;
        for i in 1..=n {
            p[i] = (p[i - 1] * base) % md;
            h[i] = (h[i - 1] * base + (word[i - 1] - b'a') as i64) % md;
        }
        Self { p, h, md }
    }

    fn query(&self, l: usize, r: usize) -> i64 {
        (self.h[r] - self.h[l - 1] * self.p[r - l + 1] % self.md + self.md) % self.md
    }
}

impl Solution {
    pub fn minimum_time_to_initial_state(word: String, k: i32) -> i32 {
        let n = word.len();
        let k = k as usize;
        let hashing = Hashing::new(word.as_bytes(), 13331, 998_244_353);
        for i in (k..n).step_by(k) {
            if hashing.query(1, n - i) == hashing.query(i + 1, n) {
                return (i / k) as i32;
            }
        }
        ((n + k - 1) / k) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3031](https://leetcode.cn/problems/minimum-time-to-revert-word-to-initial-state-ii/description/) · [LeetCode #3031](https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-ii/description/)。
