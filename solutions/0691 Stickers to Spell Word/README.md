# [691. 贴纸拼词 (Stickers to Spell Word)](https://leetcode.cn/problems/stickers-to-spell-word/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`记忆化`、`数组`、`哈希表`、`字符串`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/stickers-to-spell-word/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stickers-to-spell-word/description/) | 源码：[JavaScript](./691%20Stickers%20to%20Spell%20Word.js) · [Go](./691%20Stickers%20to%20Spell%20Word.go) · [Rust](./691%20Stickers%20to%20Spell%20Word.rs)

## 题目描述

<p>我们有 <code>n</code> 种不同的贴纸。每个贴纸上都有一个小写的英文单词。</p>

<p>您想要拼写出给定的字符串 <code>target</code>&nbsp;，方法是从收集的贴纸中切割单个字母并重新排列它们。如果你愿意，你可以多次使用每个贴纸，每个贴纸的数量是无限的。</p>

<p>返回你需要拼出 <code>target</code>&nbsp;的最小贴纸数量。如果任务不可能，则返回 <code>-1</code> 。</p>

<p><strong>注意：</strong>在所有的测试用例中，所有的单词都是从 <code>1000</code> 个最常见的美国英语单词中随机选择的，并且 <code>target</code>&nbsp;被选择为两个随机单词的连接。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong> stickers = ["with","example","science"], target = "thehat"
<b>输出：</b>3
<strong>解释：
</strong>我们可以使用 2 个 "with" 贴纸，和 1 个 "example" 贴纸。
把贴纸上的字母剪下来并重新排列后，就可以形成目标 “thehat“ 了。
此外，这是形成目标字符串所需的最小贴纸数量。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b>stickers = ["notice","possible"], target = "basicbasic"
<b>输出：</b>-1
<strong>解释：</strong>我们不能通过剪切给定贴纸的字母来形成目标“basicbasic”。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == stickers.length</code></li>
	<li><code>1 &lt;= n &lt;= 50</code></li>
	<li><code>1 &lt;= stickers[i].length &lt;= 10</code></li>
	<li><code>1 &lt;= target.length &lt;= 15</code></li>
	<li><code>stickers[i]</code>&nbsp;和&nbsp;<code>target</code>&nbsp;由小写英文单词组成</li>
</ul>

## 解题思路（中文）

### 方法一：BFS + 状态压缩

> **思考**
>
> $\textit{target}$ 长度 $\le 15$，每张贴纸可重复使用。对贴纸次数做搜索会重复同一「已拼出集合」。
>
> 用二进制表示 $\textit{target}$ 各位是否已覆盖。从 $0$ 做 BFS，每层尝试每张贴纸把未覆盖字母尽量填上。到达全集的层数即最少贴纸数。

我们注意到，字符串 $\textit{target}$ 的长度不超过 $15$，我们可以使用一个长度为 $15$ 的二进制数来表示 $\textit{target}$ 的每个字符是否被拼出，如果第 $i$ 位为 $1$，表示 $\textit{target}$ 的第 $i$ 个字符已经被拼出，否则表示未被拼出。

我们定义一个初始状态 $0$，表示所有字符都未被拼出，然后我们使用广度优先搜索的方法，从初始状态开始，每次搜索时，我们枚举所有的贴纸，对于每一张贴纸，我们尝试拼出 $\textit{target}$ 的每一个字符，如果拼出了某个字符，我们就将对应的二进制数的第 $i$ 位设置为 $1$，表示该字符已经被拼出，然后我们继续搜索，直到我们拼出了 $\textit{target}$ 的所有字符。

时间复杂度 $O(2^n m(l + n))$，空间复杂度 $O(2^n)$。其中 $n$ 是字符串 $\textit{target}$ 的长度，而 $m$ 和 $l$ 分别是贴纸的数量和贴纸的平均长度。

## Solution Explanation (English)

### Solution 1: BFS + State Compression

> **Thinking**
>
> $\textit{target}$ has length at most $15$, and stickers may be reused. Searching sticker counts revisits the same covered set.
>
> A bit mask marks which letters of $\textit{target}$ are done. BFS from $0$, and each sticker fills as many missing bits as its letters allow. The first time the full mask appears is the minimum count.

We notice that the length of the string $\textit{target}$ does not exceed 15. We can use a binary number of length 15 to represent whether each character of $\textit{target}$ has been spelled out. If the $i$th bit is 1, it means that the $i$th character of $\textit{target}$ has been spelled out; otherwise, it has not been spelled out.

We define an initial state 0, which means that all characters have not been spelled out. Then we use the Breadth-First Search (BFS) method, starting from the initial state. Each time we search, we enumerate all the stickers. For each sticker, we try to spell out each character of $\textit{target}$. If we spell out a character, we set the $i$th bit of the corresponding binary number to 1, indicating that the character has been spelled out. Then we continue to search until we spell out all the characters of $\textit{target}$.

The time complexity is $O(2^n m(l + n))$, and the space complexity is $O(2^n)$, where $n$ is the length of the string $\textit{target}$, and $m$ and $l$ are the number of stickers and the average length of the stickers, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入贴纸数组 stickers 与目标串 target"]) --> A["将起点状态 0 入队，标记 vis[0] = true"]
    A --> B{"队列非空?"}
    B -->|"否"| F(["无法拼出，返回 -1"])
    B -->|"是"| C["按层取出状态 cur，若等于 (2^n - 1) 则返回层数"]
    C --> D["枚举每张贴纸，用其字母依次填充 cur 未覆盖位得 nxt"]
    D --> E{"新状态 nxt 未访问?"}
    E -->|"是"| G["标记 vis[nxt] 并加入下一层队列"]
    E -->|"否"| C
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[691 Stickers to Spell Word.js](./691%20Stickers%20to%20Spell%20Word.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stickers-to-spell-word/description/
 */

/**
 * @param {string[]} stickers
 * @param {string} target
 * @return {number}
 */
function minStickers(stickers, target) {
    const n = target.length;
    const q = [
        0
    ];
    const vis = Array(1 << n).fill(false);
    vis[0] = true;
    for(let ans = 0; q.length; ++ans){
        const qq = [];
        for (const cur of q){
            if (cur === (1 << n) - 1) {
                return ans;
            }
            for (const s of stickers){
                const cnt = Array(26).fill(0);
                for (const c of s){
                    cnt[c.charCodeAt(0) - 97]++;
                }
                let nxt = cur;
                for(let i = 0; i < n; ++i){
                    const j = target.charCodeAt(i) - 97;
                    if ((cur >> i & 1) === 0 && cnt[j]) {
                        nxt |= 1 << i;
                        cnt[j]--;
                    }
                }
                if (!vis[nxt]) {
                    vis[nxt] = true;
                    qq.push(nxt);
                }
            }
        }
        q.splice(0, q.length, ...qq);
    }
    return -1;
}
```

### Go

> 源码：[691 Stickers to Spell Word.go](./691%20Stickers%20to%20Spell%20Word.go)

```go
// @desc see:https://leetcode.com/problems/stickers-to-spell-word/description/

func minStickers(stickers []string, target string) (ans int) {
	n := len(target)
	q := []int{0}
	vis := make([]bool, 1<<n)
	vis[0] = true
	for ; len(q) > 0; ans++ {
		for m := len(q); m > 0; m-- {
			cur := q[0]
			q = q[1:]
			if cur == 1<<n-1 {
				return
			}
			for _, s := range stickers {
				cnt := [26]int{}
				for _, c := range s {
					cnt[c-'a']++
				}
				nxt := cur
				for i, c := range target {
					if cur>>i&1 == 0 && cnt[c-'a'] > 0 {
						nxt |= 1 << i
						cnt[c-'a']--
					}
				}
				if !vis[nxt] {
					vis[nxt] = true
					q = append(q, nxt)
				}
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[691 Stickers to Spell Word.rs](./691%20Stickers%20to%20Spell%20Word.rs)

```rust
// @desc see:https://leetcode.com/problems/stickers-to-spell-word/description/

use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn min_stickers(stickers: Vec<String>, target: String) -> i32 {
        let mut q = VecDeque::new();
        q.push_back(0);
        let mut ans = 0;
        let n = target.len();
        let mut vis = HashSet::new();
        vis.insert(0);
        while !q.is_empty() {
            for _ in 0..q.len() {
                let state = q.pop_front().unwrap();
                if state == (1 << n) - 1 {
                    return ans;
                }
                for s in &stickers {
                    let mut nxt = state;
                    let mut cnt = [0; 26];
                    for &c in s.as_bytes() {
                        cnt[(c - b'a') as usize] += 1;
                    }
                    for (i, &c) in target.as_bytes().iter().enumerate() {
                        let idx = (c - b'a') as usize;
                        if (nxt & (1 << i)) == 0 && cnt[idx] > 0 {
                            nxt |= 1 << i;
                            cnt[idx] -= 1;
                        }
                    }
                    if !vis.contains(&nxt) {
                        q.push_back(nxt);
                        vis.insert(nxt);
                    }
                }
            }
            ans += 1;
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #691](https://leetcode.cn/problems/stickers-to-spell-word/description/) · [LeetCode #691](https://leetcode.com/problems/stickers-to-spell-word/description/)。
