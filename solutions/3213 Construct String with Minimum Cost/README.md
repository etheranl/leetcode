# [3213. 最小代价构造字符串 (Construct String with Minimum Cost)](https://leetcode.cn/problems/construct-string-with-minimum-cost/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`动态规划`、`后缀数组`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-string-with-minimum-cost/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-string-with-minimum-cost/description/) | 源码：[JavaScript](./3213%20Construct%20String%20with%20Minimum%20Cost.js) · [Go](./3213%20Construct%20String%20with%20Minimum%20Cost.go) · [Rust](./3213%20Construct%20String%20with%20Minimum%20Cost.rs)

## 题目描述

<p>给你一个字符串 <code>target</code>、一个字符串数组 <code>words</code> 以及一个整数数组 <code>costs</code>，这两个数组长度相同。</p>

<p>设想一个空字符串 <code>s</code>。</p>

<p>你可以执行以下操作任意次数（包括&nbsp;<strong>零&nbsp;</strong>次）：</p>

<ul>
	<li>选择一个在范围&nbsp; <code>[0, words.length - 1]</code> 的索引 <code>i</code>。</li>
	<li>将 <code>words[i]</code> 追加到 <code>s</code>。</li>
	<li>该操作的成本是 <code>costs[i]</code>。</li>
</ul>

<p>返回使 <code>s</code> 等于 <code>target</code> 的 <strong>最小</strong> 成本。如果不可能，返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">target = "abcdef", words = ["abdef","abc","d","def","ef"], costs = [100,1,1,10,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择索引 1 并以成本 1 将 <code>"abc"</code> 追加到 <code>s</code>，得到 <code>s = "abc"</code>。</li>
	<li>选择索引 2 并以成本 1 将 <code>"d"</code> 追加到 <code>s</code>，得到 <code>s = "abcd"</code>。</li>
	<li>选择索引 4 并以成本 5 将 <code>"ef"</code> 追加到 <code>s</code>，得到 <code>s = "abcdef"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">target = "aaaa", words = ["z","zz","zzz"], costs = [1,10,100]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>无法使 <code>s</code> 等于 <code>target</code>，因此返回 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= target.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= words.length == costs.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= target.length</code></li>
	<li>所有 <code>words[i].length</code> 的总和小于或等于 <code>5 * 10<sup>4</sup></code></li>
	<li><code>target</code> 和 <code>words[i]</code> 仅由小写英文字母组成。</li>
	<li><code>1 &lt;= costs[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：字符串哈希 + 动态规划 + 枚举长度

> **思考**
>
> 用 $\textit{words}$ 拼接 $\textit{target}$ 使代价最小， $n$ 与词长总和均为 $5\times 10^4$。朴素 DP 对每个位置枚举每个单词做串匹配，时间过大。
>
> 不同词长种类至多为 $O(\sqrt{L})$。以字符串哈希把单词映到最小代价，再对 $f[i]=$ 拼出前 $i$ 个字符的最小代价，只枚举出现过的长度 $j$，用 $O(1)$ 哈希判断 $\textit{target}[i-j+1..i]$ 是否在表中。转移次数降为 $O(n \sqrt{L})$。

我们定义 $f[i]$ 表示构造 $\textit{target}$ 前 $i$ 个字符的最小代价，初始时 $f[0] = 0$，其余值均为无穷大。答案为 $f[n]$，其中 $n$ 是 $\textit{target}$ 的长度。

对于当前 $f[i]$，考虑枚举单词的长度 $j$，如果 $j \leq i$，那么我们可以考虑从 $i - j + 1$ 到 $i$ 这段区间的哈希值，如果这个哈希值对应的单词存在，那么我们可以转移从 $f[i - j]$ 转移到 $f[i]$。状态转移方程如下：

$$
f[i] = \min(f[i], f[i - j] + \textit{cost}[k])
$$

其中 $\textit{cost}[k]$ 表示长度为 $j$ 的单词且哈希值与 $\textit{target}[i - j + 1, i]$ 相同的单词的最小代价。

时间复杂度 $O(n \sqrt{L})$，空间复杂度 $O(n)$。其中 $n$ 是 $\textit{target}$ 的长度，而 $L$ 是数组 $\textit{words}$ 中所有单词的长度之和。

## Solution Explanation (English)

### Solution 1: String Hashing + Dynamic Programming + Enumerating Length

> **Thinking**
>
> We concatenate $\textit{words}$ to form $\textit{target}$ at minimum cost; $n$ and the total word length are both $5\times 10^4$. A DP that tries every word at every position is too heavy.
>
> There are only $O(\sqrt{L})$ distinct word lengths. Hash each word to its minimum cost, let $f[i]$ be the cheapest way to build the first $i$ characters, and try only those lengths $j$, testing $\textit{target}[i-j+1..i]$ in $O(1)$ via the prefix hash. Transfers become $O(n \sqrt{L})$.

We define $f[i]$ as the minimum cost to construct the first $i$ characters of $\textit{target}$, with the initial condition $f[0] = 0$ and all other values set to infinity. The answer is $f[n]$, where $n$ is the length of $\textit{target}$.

For the current $f[i]$, consider enumerating the length $j$ of the word. If $j \leq i$, then we can consider the hash value of the segment from $i - j + 1$ to $i$. If this hash value corresponds to an existing word, then we can transition from $f[i - j]$ to $f[i]$. The state transition equation is as follows:

$$
f[i] = \min(f[i], f[i - j] + \textit{cost}[k])
$$

where $\textit{cost}[k]$ represents the minimum cost of a word of length $j$ whose hash value matches $\textit{target}[i - j + 1, i]$.

The time complexity is $O(n \sqrt{L})$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{target}$, and $L$ is the sum of the lengths of all words in the array $\textit{words}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 target, words, costs"]) --> A["哈希映射 words 各串最小代价并收集词长集合"]
    A --> B["预处理 target 前缀哈希, 初始化 DP f[0]=0"]
    B --> C["枚举前缀长度 i = 1..n"]
    C --> D["枚举已出现过的单词长度 j ≤ i"]
    D --> E["O(1) 计算 target[i-j..i) 哈希并查最小代价"]
    E --> F["转移 f[i] = min(f[i], f[i-j] + cost)"]
    F --> Z(["返回 f[n] (不可达则 -1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3213 Construct String with Minimum Cost.js](./3213%20Construct%20String%20with%20Minimum%20Cost.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-string-with-minimum-cost/description/
 */

class Hashing {
    p;
    h;
    mod;
    constructor(word, base, mod){
        const n = word.length;
        this.mod = BigInt(mod);
        const b = BigInt(base);
        this.p = new Array(n + 1);
        this.h = new Array(n + 1);
        this.p[0] = 1n;
        this.h[0] = 0n;
        for(let i = 1; i <= n; i++){
            this.p[i] = this.p[i - 1] * b % this.mod;
            this.h[i] = (this.h[i - 1] * b + BigInt(word.charCodeAt(i - 1))) % this.mod;
        }
    }
    query(l, r) {
        const res = (this.h[r] - this.h[l - 1] * this.p[r - l + 1] % this.mod + this.mod) % this.mod;
        return Number(res);
    }
}
/**
 * @param {string} target
 * @param {string[]} words
 * @param {number[]} costs
 * @return {number}
 */
function minimumCost(target, words, costs) {
    const base = 13331;
    const mod = 998244353;
    const inf = 1e9;
    const n = target.length;
    const hashing = new Hashing(target, base, mod);
    const f = new Array(n + 1).fill(inf);
    f[0] = 0;
    const ss = Array.from(new Set(words.map((w)=>w.length))).sort((a, b)=>a - b);
    const d = new Map();
    for(let i = 0; i < words.length; i++){
        let x = 0n;
        const b = BigInt(base);
        const m = BigInt(mod);
        const word = words[i];
        for(let j = 0; j < word.length; j++){
            x = (x * b + BigInt(word.charCodeAt(j))) % m;
        }
        const hashVal = Number(x);
        d.set(hashVal, Math.min(d.get(hashVal) ?? inf, costs[i]));
    }
    for(let i = 1; i <= n; i++){
        for (const j of ss){
            if (j > i) break;
            const x = hashing.query(i - j + 1, i);
            if (d.has(x)) {
                f[i] = Math.min(f[i], f[i - j] + d.get(x));
            }
        }
    }
    return f[n] >= inf ? -1 : f[n];
}
```

### Go

> 源码：[3213 Construct String with Minimum Cost.go](./3213%20Construct%20String%20with%20Minimum%20Cost.go)

```go
// @desc see:https://leetcode.com/problems/construct-string-with-minimum-cost/description/

type Hashing struct {
	p   []int64
	h   []int64
	mod int64
}

func NewHashing(word string, base, mod int64) *Hashing {
	n := len(word)
	p := make([]int64, n+1)
	h := make([]int64, n+1)
	p[0] = 1
	for i := 1; i <= n; i++ {
		p[i] = p[i-1] * base % mod
		h[i] = (h[i-1]*base + int64(word[i-1])) % mod
	}
	return &Hashing{p, h, mod}
}

func (hs *Hashing) query(l, r int) int64 {
	return (hs.h[r] - hs.h[l-1]*hs.p[r-l+1]%hs.mod + hs.mod) % hs.mod
}

func minimumCost(target string, words []string, costs []int) int {
	const base = 13331
	const mod = 998244353
	const inf = math.MaxInt32 / 2

	n := len(target)
	hashing := NewHashing(target, base, mod)

	f := make([]int, n+1)
	for i := range f {
		f[i] = inf
	}
	f[0] = 0

	ss := make(map[int]struct{})
	for _, w := range words {
		ss[len(w)] = struct{}{}
	}
	lengths := make([]int, 0, len(ss))
	for length := range ss {
		lengths = append(lengths, length)
	}
	sort.Ints(lengths)

	d := make(map[int64]int)
	for i, w := range words {
		var x int64
		for _, c := range w {
			x = (x*base + int64(c)) % mod
		}
		if existingCost, exists := d[x]; exists {
			if costs[i] < existingCost {
				d[x] = costs[i]
			}
		} else {
			d[x] = costs[i]
		}
	}

	for i := 1; i <= n; i++ {
		for _, j := range lengths {
			if j > i {
				break
			}
			x := hashing.query(i-j+1, i)
			if cost, ok := d[x]; ok {
				f[i] = min(f[i], f[i-j]+cost)
			}
		}
	}

	if f[n] >= inf {
		return -1
	}
	return f[n]
}
```

### Rust

> 源码：[3213 Construct String with Minimum Cost.rs](./3213%20Construct%20String%20with%20Minimum%20Cost.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-string-with-minimum-cost/description/

use std::cmp::min;
use std::collections::{BTreeSet, HashMap};

struct Hashing {
    p: Vec<i64>,
    h: Vec<i64>,
    mod_val: i64,
}

impl Hashing {
    fn new(word: &str, base: i64, mod_val: i64) -> Self {
        let n = word.len();
        let mut p = vec![0; n + 1];
        let mut h = vec![0; n + 1];
        p[0] = 1;
        let chars: Vec<u8> = word.bytes().collect();
        for i in 1..=n {
            p[i] = p[i - 1] * base % mod_val;
            h[i] = (h[i - 1] * base + chars[i - 1] as i64) % mod_val;
        }
        Hashing { p, h, mod_val }
    }

    fn query(&self, l: usize, r: usize) -> i64 {
        (self.h[r] - self.h[l - 1] * self.p[r - l + 1] % self.mod_val + self.mod_val) % self.mod_val
    }
}

impl Solution {
    pub fn minimum_cost(target: String, words: Vec<String>, costs: Vec<i32>) -> i32 {
        let base = 13331i64;
        let mod_val = 998244353i64;
        let inf = i32::MAX / 2;
        let n = target.len();
        let hashing = Hashing::new(&target, base, mod_val);

        let mut f = vec![inf; n + 1];
        f[0] = 0;

        let mut ss = BTreeSet::new();
        for w in &words {
            ss.insert(w.len());
        }

        let mut d = HashMap::new();
        for i in 0..words.len() {
            let mut x = 0i64;
            for c in words[i].bytes() {
                x = (x * base + c as i64) % mod_val;
            }
            let entry = d.entry(x).or_insert(inf);
            *entry = min(*entry, costs[i]);
        }

        for i in 1..=n {
            for &j in &ss {
                if j > i {
                    break;
                }
                let x = hashing.query(i - j + 1, i);
                if let Some(&cost) = d.get(&x) {
                    f[i] = min(f[i], f[i - j] + cost);
                }
            }
        }

        if f[n] >= inf {
            -1
        } else {
            f[n]
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3213](https://leetcode.cn/problems/construct-string-with-minimum-cost/description/) · [LeetCode #3213](https://leetcode.com/problems/construct-string-with-minimum-cost/description/)。
