# [3292. 形成目标字符串需要的最少字符串数 II (Minimum Number of Valid Strings to Form Target II)](https://leetcode.cn/problems/minimum-number-of-valid-strings-to-form-target-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`线段树`、`数组`、`字符串`、`二分查找`、`动态规划`、`字符串匹配`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-valid-strings-to-form-target-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-ii/description/) | 源码：[JavaScript](./3292%20Minimum%20Number%20of%20Valid%20Strings%20to%20Form%20Target%20II.js) · [Go](./3292%20Minimum%20Number%20of%20Valid%20Strings%20to%20Form%20Target%20II.go) · [Rust](./3292%20Minimum%20Number%20of%20Valid%20Strings%20to%20Form%20Target%20II.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code> 和一个字符串 <code>target</code>。</p>

<p>如果字符串 <code>x</code> 是 <code>words</code> 中<strong> 任意 </strong>字符串的 <span data-keyword="string-prefix">前缀</span>，则认为 <code>x</code> 是一个 <strong>有效</strong> 字符串。</p>

<p>现计划通过 <strong>连接 </strong>有效字符串形成 <code>target</code> ，请你计算并返回需要连接的 <strong>最少 </strong>字符串数量。如果无法通过这种方式形成 <code>target</code>，则返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["abc","aaaaa","bcdef"], target = "aabcdabc"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>target 字符串可以通过连接以下有效字符串形成：</p>

<ul>
	<li><code>words[1]</code> 的长度为 2 的前缀，即 <code>"aa"</code>。</li>
	<li><code>words[2]</code> 的长度为 3 的前缀，即 <code>"bcd"</code>。</li>
	<li><code>words[0]</code> 的长度为 3 的前缀，即 <code>"abc"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["abababab","ab"], target = "ababaababa"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>target 字符串可以通过连接以下有效字符串形成：</p>

<ul>
	<li><code>words[0]</code> 的长度为 5 的前缀，即 <code>"ababa"</code>。</li>
	<li><code>words[0]</code> 的长度为 5 的前缀，即 <code>"ababa"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["abcdef"], target = "xyz"</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 5 * 10<sup>4</sup></code></li>
	<li>输入确保 <code>sum(words[i].length) &lt;= 10<sup>5</sup></code>.</li>
	<li><code>words[i]</code> &nbsp;只包含小写英文字母。</li>
	<li><code>1 &lt;= target.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>target</code> &nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：字符串哈希 + 二分查找 + 贪心

> **思考**
>
> 题意与 I 相同，但 $|\textit{target}|$ 与词长达到 $5\times 10^4$，字典树加记忆化的 $O(n^2)$ 不再可行。从 $i$ 能匹配的最长前缀对长度具有单调性，可用哈希加二分在对数时间内求出。
>
> 按前缀长度分组存单词哈希。 $f(i)$ 二分最长 $L$ 使 $\textit{target}[i..i+L)$ 的哈希落在该长度集合中。得到每起点的最远覆盖后，问题化为「跳跃游戏」：维护当前能到的最远，到边界就再跳一次。

由于本题数据规模较大，使用“字典树 + 记忆化搜索”的方法将会超时，我们需要寻找一种更高效的解法。

考虑从字符串 $\textit{target}$ 的第 $i$ 个字符开始，最远能够匹配的字符串长度，假设为 $\textit{dist}$，那么对于任意 $j \in [i, i + \textit{dist}-1]$，我们都能够在 $\textit{words}$ 中找到一个字符串，使得 $\textit{target}[i..j]$ 是这个字符串的前缀。这存在着单调性，我们可以使用二分查找来确定 $\textit{dist}$。

具体地，我们首先预处理出 $\textit{words}$ 中所有字符串的每个前缀的哈希值，按照前缀长度分组存储在 $s$ 数组中。另外，将 $\textit{target}$ 的哈希值也预处理出来，存储在 $\textit{hashing}$ 中，便于我们查询任意 $\textit{target}[l..r]$ 的哈希值。

接下来，我们设计一个函数 $f(i)$，表示从字符串 $\textit{target}$ 的第 $i$ 个字符开始，最远能够匹配的字符串长度。我们可以通过二分查找的方式确定 $f(i)$。

定义二分查找的左边界 $l = 0$，右边界 $r = \min(n - i, m)$，其中 $n$ 是字符串 $\textit{target}$ 的长度，而 $m$ 是 $\textit{words}$ 中字符串的最大长度。在二分查找的过程中，我们需要判断 $\textit{target}[i..i+\textit{mid}-1]$ 是否是 $s[\textit{mid}]$ 中的某个哈希值，如果是，则将左边界 $l$ 更新为 $\textit{mid}$，否则将右边界 $r$ 更新为 $\textit{mid}-1$。二分结束后，返回 $l$ 即可。

算出 $f(i)$ 后，问题就转化为了一个经典的贪心问题，我们从 $i = 0$ 开始，对于每个位置 $i$，最远可以移动到的位置为 $i + f(i)$，求最少需要多少次移动即可到达终点。

我们定义 $\textit{last}$ 表示上一次移动的位置，变量 $mx$ 表示当前位置能够移动到的最远位置，初始时 $\textit{last} = mx = 0$。我们从 $i = 0$ 开始遍历，如果 $i$ 等于 $\textit{last}$，说明我们需要再次移动，此时如果 $\textit{last} = mx$，说明我们无法再移动，返回 $-1$；否则，我们将 $\textit{last}$ 更新为 $mx$，并将答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(n \log n + L)$，空间复杂度 $O(n + L)$。其中 $n$ 是字符串 $\textit{target}$ 的长度，而 $L$ 是所有有效字符串的总长度。

## Solution Explanation (English)

### Solution 1: String Hashing + Binary Search + Greedy

> **Thinking**
>
> Same statement as I, but lengths reach $5\times 10^4$, so trie plus memoization in $O(n^2)$ is too slow. The longest prefix match from $i$ is monotone in the length, so hashing plus binary search finds it in logarithmic time.
>
> Group word hashes by prefix length. $f(i)$ binary-searches the largest $L$ whose $\textit{target}[i..i+L)$ hash sits in that bucket. Those farthest reaches become a jump game: keep the current farthest and jump when the pointer hits it.

Due to the large data scale of this problem, using the "Trie + Memoization" method will time out. We need to find a more efficient solution.

Consider starting from the $i$-th character of the string $\textit{target}$ and finding the maximum matching substring length, denoted as $\textit{dist}$. For any $j \in [i, i + \textit{dist} - 1]$, we can find a string in $\textit{words}$ such that $\textit{target}[i..j]$ is a prefix of this string. This has a monotonic property, so we can use binary search to determine $\textit{dist}$.

Specifically, we first preprocess the hash values of all prefixes of strings in $\textit{words}$ and store them in the array $s$ grouped by prefix length. Additionally, we preprocess the hash values of $\textit{target}$ and store them in $\textit{hashing}$ to facilitate querying the hash value of any $\textit{target}[l..r]$.

Next, we design a function $f(i)$ to represent the maximum matching substring length starting from the $i$-th character of the string $\textit{target}$. We can determine $f(i)$ using binary search.

Define the left boundary of the binary search as $l = 0$ and the right boundary as $r = \min(n - i, m)$, where $n$ is the length of the string $\textit{target}$ and $m$ is the maximum length of strings in $\textit{words}$. During the binary search, we need to check if $\textit{target}[i..i+\textit{mid}-1]$ is one of the hash values in $s[\textit{mid}]$. If it is, update the left boundary $l$ to $\textit{mid}$; otherwise, update the right boundary $r$ to $\textit{mid} - 1$. After the binary search, return $l$.

After calculating $f(i)$, the problem becomes a classic greedy problem. Starting from $i = 0$, for each position $i$, the farthest position we can move to is $i + f(i)$. We need to find the minimum number of moves to reach the end.

We define $\textit{last}$ to represent the last moved position and $mx$ to represent the farthest position we can move to from the current position. Initially, $\textit{last} = mx = 0$. We traverse from $i = 0$. If $i$ equals $\textit{last}$, it means we need to move again. If $\textit{last} = mx$, it means we cannot move further, so we return $-1$. Otherwise, we update $\textit{last}$ to $mx$ and increment the answer by one.

After the traversal, return the answer.

The time complexity is $O(n \log n + L)$, and the space complexity is $O(n + L)$, where $n$ is the length of the string $\textit{target}$, and $L$ is the total length of all valid strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words 与 target"]) --> A["按长度存 words 哈希并预处理 target 哈希"]
    A --> B["对每个起点 i 二分最大匹配长度得 maxReach[i]"]
    B --> C["初始化 ans = 0、边界 cur = 0、最远 mx = 0，遍历 i 更新 mx"]
    C --> D{"i 到达当前边界 cur?"}
    D -->|"是"| E{"mx ≤ i?"}
    E -->|"是"| Z1(["无法继续推进，返回 -1"])
    E -->|"否"| F["ans 加 1，令 cur = mx 并继续遍历"]
    F --> C
    D -->|"否"| C
    C --> Z2(["到达末尾返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3292 Minimum Number of Valid Strings to Form Target II.js](./3292%20Minimum%20Number%20of%20Valid%20Strings%20to%20Form%20Target%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-ii/description/
 */

/**
 * @param {string[]} words
 * @param {string} target
 * @return {number}
 */
function minValidStrings(words, target) {
    class Hashing {
        p;
        h;
        mod;
        constructor(word, base, mod){
            const n = word.length;
            this.p = new Array(n + 1).fill(0n);
            this.h = new Array(n + 1).fill(0n);
            this.mod = mod;
            this.p[0] = 1n;
            for(let i = 1; i <= n; ++i){
                this.p[i] = this.p[i - 1] * base % mod;
                this.h[i] = (this.h[i - 1] * base + BigInt(word.charCodeAt(i - 1))) % mod;
            }
        }
        query(l, r) {
            const res = (this.h[r] - this.h[l - 1] * this.p[r - l + 1] % this.mod + this.mod) % this.mod;
            return res;
        }
    }
    const base = 13331n;
    const mod = 998244353n;
    const hashing = new Hashing(target, base, mod);
    const m = Math.max(0, ...words.map((w)=>w.length));
    const s = Array.from({
        length: m + 1
    }, ()=>new Set());
    for (const w of words){
        let h = 0n;
        for(let j = 0; j < w.length; ++j){
            h = (h * base + BigInt(w.charCodeAt(j))) % mod;
            s[j + 1].add(h);
        }
    }
    const n = target.length;
    let ans = 0;
    let last = 0;
    let mx = 0;
    const f = (i)=>{
        let l = 0;
        let r = Math.min(n - i, m);
        while(l < r){
            const mid = l + r + 1 >> 1;
            const sub = hashing.query(i + 1, i + mid);
            if (s[mid].has(sub)) {
                l = mid;
            } else {
                r = mid - 1;
            }
        }
        return l;
    };
    for(let i = 0; i < n; ++i){
        const dist = f(i);
        mx = Math.max(mx, i + dist);
        if (i === last) {
            if (i === mx) {
                return -1;
            }
            last = mx;
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[3292 Minimum Number of Valid Strings to Form Target II.go](./3292%20Minimum%20Number%20of%20Valid%20Strings%20to%20Form%20Target%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-ii/description/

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
		h[i] = (h[i-1]*base + int64(word[i-1])) % mod
	}
	return &Hashing{p, h, mod}
}

func (hashing *Hashing) Query(l, r int) int64 {
	return (hashing.h[r] - hashing.h[l-1]*hashing.p[r-l+1]%hashing.mod + hashing.mod) % hashing.mod
}

func minValidStrings(words []string, target string) (ans int) {
	base, mod := int64(13331), int64(998244353)
	hashing := NewHashing(target, base, mod)

	m, n := 0, len(target)
	for _, w := range words {
		m = max(m, len(w))
	}

	s := make([]map[int64]bool, m+1)

	f := func(i int) int {
		l, r := 0, int(math.Min(float64(n-i), float64(m)))
		for l < r {
			mid := (l + r + 1) >> 1
			sub := hashing.Query(i+1, i+mid)
			if s[mid][sub] {
				l = mid
			} else {
				r = mid - 1
			}
		}
		return l
	}

	for _, w := range words {
		h := int64(0)
		for j := 0; j < len(w); j++ {
			h = (h*base + int64(w[j])) % mod
			if s[j+1] == nil {
				s[j+1] = make(map[int64]bool)
			}
			s[j+1][h] = true
		}
	}

	var last, mx int

	for i := 0; i < n; i++ {
		dist := f(i)
		mx = max(mx, i+dist)
		if i == last {
			if i == mx {
				return -1
			}
			last = mx
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[3292 Minimum Number of Valid Strings to Form Target II.rs](./3292%20Minimum%20Number%20of%20Valid%20Strings%20to%20Form%20Target%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-ii/description/

use std::cmp::max;
use std::collections::HashSet;

struct Hashing {
    p: Vec<i64>,
    h: Vec<i64>,
    base: i64,
    modv: i64,
}

impl Hashing {
    fn new(word: &str, base: i64, modv: i64) -> Self {
        let n = word.len();
        let mut p = vec![0; n + 1];
        let mut h = vec![0; n + 1];
        let bytes = word.as_bytes();
        p[0] = 1;
        for i in 1..=n {
            p[i] = p[i - 1] * base % modv;
            h[i] = (h[i - 1] * base + bytes[i - 1] as i64) % modv;
        }
        Self { p, h, base, modv }
    }

    fn query(&self, l: usize, r: usize) -> i64 {
        let mut res = self.h[r] - self.h[l - 1] * self.p[r - l + 1] % self.modv;
        if res < 0 {
            res += self.modv;
        }
        res % self.modv
    }
}

impl Solution {
    pub fn min_valid_strings(words: Vec<String>, target: String) -> i32 {
        let base = 13331;
        let modv = 998_244_353;
        let hashing = Hashing::new(&target, base, modv);
        let m = words.iter().map(|w| w.len()).max().unwrap_or(0);
        let mut s: Vec<HashSet<i64>> = vec![HashSet::new(); m + 1];

        for w in &words {
            let mut h = 0i64;
            for (j, &b) in w.as_bytes().iter().enumerate() {
                h = (h * base + b as i64) % modv;
                s[j + 1].insert(h);
            }
        }

        let n = target.len();
        let bytes = target.as_bytes();
        let mut ans = 0;
        let mut last = 0;
        let mut mx = 0;

        let f = |i: usize, n: usize, m: usize, s: &Vec<HashSet<i64>>, hashing: &Hashing| -> usize {
            let mut l = 0;
            let mut r = std::cmp::min(n - i, m);
            while l < r {
                let mid = (l + r + 1) >> 1;
                let sub = hashing.query(i + 1, i + mid);
                if s[mid].contains(&sub) {
                    l = mid;
                } else {
                    r = mid - 1;
                }
            }
            l
        };

        for i in 0..n {
            let dist = f(i, n, m, &s, &hashing);
            mx = max(mx, i + dist);
            if i == last {
                if i == mx {
                    return -1;
                }
                last = mx;
                ans += 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3292](https://leetcode.cn/problems/minimum-number-of-valid-strings-to-form-target-ii/description/) · [LeetCode #3292](https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-ii/description/)。
