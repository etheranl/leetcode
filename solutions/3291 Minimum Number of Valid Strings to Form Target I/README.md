# [3291. 形成目标字符串需要的最少字符串数 I (Minimum Number of Valid Strings to Form Target I)](https://leetcode.cn/problems/minimum-number-of-valid-strings-to-form-target-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字典树`、`线段树`、`数组`、`字符串`、`二分查找`、`动态规划`、`字符串匹配`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-valid-strings-to-form-target-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-i/description/) | 源码：[JavaScript](./3291%20Minimum%20Number%20of%20Valid%20Strings%20to%20Form%20Target%20I.js) · [Go](./3291%20Minimum%20Number%20of%20Valid%20Strings%20to%20Form%20Target%20I.go) · [Rust](./3291%20Minimum%20Number%20of%20Valid%20Strings%20to%20Form%20Target%20I.rs)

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
	<li><code>1 &lt;= words[i].length &lt;= 5 * 10<sup>3</sup></code></li>
	<li>输入确保 <code>sum(words[i].length) &lt;= 10<sup>5</sup></code>。</li>
	<li><code>words[i]</code> 只包含小写英文字母。</li>
	<li><code>1 &lt;= target.length &lt;= 5 * 10<sup>3</sup></code></li>
	<li><code>target</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：字典树 + 记忆化搜索

> **思考**
>
> 用 $\textit{words}$ 的前缀拼接 $\textit{target}$，求最少段数。 $|\textit{target}|\le 5\times 10^3$、词长总和 $10^5$，对每个位置枚举每个词会重复比较前缀。
>
> 字典树存下所有词，从 $i$ 沿 $\textit{target}$ 往下走，每走到一个存在的节点就可以切一刀并加上 $\textit{dfs}(j+1)$。记忆化后每起点沿树走至多 $O(n)$。

我们可以使用字典树存储所有有效字符串，然后使用记忆化搜索计算答案。

我们设计一个函数 $\textit{dfs}(i)$，表示从字符串 $\textit{target}$ 的第 $i$ 个字符开始，需要连接的最少字符串数量。那么答案就是 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的计算方式如下：

- 如果 $i \geq n$，表示字符串 $\textit{target}$ 已经遍历完了，返回 $0$；
- 否则，我们可以从字典树中找到以 $\textit{target}[i]$ 开头的有效字符串，然后递归计算 $\textit{dfs}(i + \textit{len}(w))$，其中 $w$ 是找到的有效字符串。我们取这些值中的最小值加 $1$ 作为 $\textit{dfs}(i)$ 的返回值。

为了避免重复计算，我们使用记忆化搜索。

时间复杂度 $O(n^2 + L)$，空间复杂度 $O(n + L)$。其中 $n$ 是字符串 $\textit{target}$ 的长度，而 $L$ 是所有有效字符串的总长度。

## Solution Explanation (English)

### Solution 1: Trie + Memoization

> **Thinking**
>
> Concatenate prefixes of $\textit{words}$ to form $\textit{target}$ with as few pieces as possible. $|\textit{target}|\le 5\times 10^3$ and total word length $10^5$; trying every word at every index repeats prefixes.
>
> Store every word in a trie. From $i$, walk $\textit{target}$ down the trie; each existing node is a cut, plus $\textit{dfs}(j+1)$. After memoization each start walks at most $O(n)$.

We can use a trie to store all valid strings and then use memoization to calculate the answer.

We design a function $\textit{dfs}(i)$, which represents the minimum number of strings needed to concatenate starting from the $i$-th character of the string $\textit{target}$. The answer is $\textit{dfs}(0)$.

The function $\textit{dfs}(i)$ is calculated as follows:

- If $i \geq n$, it means the string $\textit{target}$ has been completely traversed, so we return $0$;
- Otherwise, we can find valid strings in the trie that start with $\textit{target}[i]$, and then recursively calculate $\textit{dfs}(i + \textit{len}(w))$, where $w$ is the valid string found. We take the minimum of these values and add $1$ as the return value of $\textit{dfs}(i)$.

To avoid redundant calculations, we use memoization.

The time complexity is $O(n^2 + L)$, and the space complexity is $O(n + L)$, where $n$ is the length of the string $\textit{target}$, and $L$ is the total length of all valid strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words 与 target"]) --> A["将 words 全部插入 Trie 树"]
    A --> B["定义记忆化搜索 dfs(i) 求凑出 target[i..] 最少段数"]
    B --> C["从 i 沿 Trie 向下匹配 target[j]"]
    C --> D{"Trie 子节点存在?"}
    D -->|"是"| E["切分并更新 min(dfs(j + 1) + 1)"]
    E --> C
    D -->|"否"| F["缓存当前 i 的结果并跳出循环"]
    F --> Z(["返回 dfs(0)，不可达则返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3291 Minimum Number of Valid Strings to Form Target I.js](./3291%20Minimum%20Number%20of%20Valid%20Strings%20to%20Form%20Target%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-i/description/
 */

class Trie {
    children = Array(26).fill(null);
    insert(word) {
        let node = this;
        for (const c of word){
            const i = c.charCodeAt(0) - 'a'.charCodeAt(0);
            if (!node.children[i]) {
                node.children[i] = new Trie();
            }
            node = node.children[i];
        }
    }
}
/**
 * @param {string[]} words
 * @param {string} target
 * @return {number}
 */
function minValidStrings(words, target) {
    const n = target.length;
    const trie = new Trie();
    for (const w of words){
        trie.insert(w);
    }
    const inf = 1 << 30;
    const f = Array(n).fill(0);
    const dfs = (i)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i]) {
            return f[i];
        }
        f[i] = inf;
        let node = trie;
        for(let j = i; j < n; ++j){
            const k = target[j].charCodeAt(0) - 'a'.charCodeAt(0);
            if (!node?.children[k]) {
                break;
            }
            node = node.children[k];
            f[i] = Math.min(f[i], 1 + dfs(j + 1));
        }
        return f[i];
    };
    const ans = dfs(0);
    return ans < inf ? ans : -1;
}
```

### Go

> 源码：[3291 Minimum Number of Valid Strings to Form Target I.go](./3291%20Minimum%20Number%20of%20Valid%20Strings%20to%20Form%20Target%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-i/description/

type Trie struct {
	children [26]*Trie
}

func (t *Trie) insert(word string) {
	node := t
	for _, c := range word {
		idx := c - 'a'
		if node.children[idx] == nil {
			node.children[idx] = &Trie{}
		}
		node = node.children[idx]
	}
}

func minValidStrings(words []string, target string) int {
	n := len(target)
	trie := &Trie{}
	for _, w := range words {
		trie.insert(w)
	}
	const inf int = 1 << 30
	f := make([]int, n)
	var dfs func(int) int
	dfs = func(i int) int {
		if i >= n {
			return 0
		}
		if f[i] != 0 {
			return f[i]
		}
		node := trie
		f[i] = inf
		for j := i; j < n; j++ {
			k := int(target[j] - 'a')
			if node.children[k] == nil {
				break
			}
			f[i] = min(f[i], 1+dfs(j+1))
			node = node.children[k]
		}
		return f[i]
	}
	if ans := dfs(0); ans < inf {
		return ans
	}
	return -1
}
```

### Rust

> 源码：[3291 Minimum Number of Valid Strings to Form Target I.rs](./3291%20Minimum%20Number%20of%20Valid%20Strings%20to%20Form%20Target%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-i/description/

impl Solution {
    pub fn min_valid_strings(words: Vec<String>, target: String) -> i32 {
        #[derive(Default)]
        struct TrieNode {
            children: [usize; 26],
        }

        let mut trie = vec![TrieNode::default()];
        for w in words {
            let mut node = 0;
            for &b in w.as_bytes() {
                let idx = (b - b'a') as usize;
                if trie[node].children[idx] == 0 {
                    trie[node].children[idx] = trie.len();
                    trie.push(TrieNode::default());
                }
                node = trie[node].children[idx];
            }
        }

        let target = target.as_bytes();
        let n = target.len();
        const INF: i32 = 1 << 30;
        let mut f = vec![INF; n + 1];
        f[n] = 0;

        for i in (0..n).rev() {
            let mut node = 0;
            for j in i..n {
                let idx = (target[j] - b'a') as usize;
                let nxt = trie[node].children[idx];
                if nxt == 0 {
                    break;
                }
                node = nxt;
                f[i] = f[i].min(1 + f[j + 1]);
            }
        }

        if f[0] < INF { f[0] } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3291](https://leetcode.cn/problems/minimum-number-of-valid-strings-to-form-target-i/description/) · [LeetCode #3291](https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-i/description/)。
