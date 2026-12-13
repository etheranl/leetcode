# [1178. 猜字谜 (Number of Valid Words for Each Puzzle)](https://leetcode.cn/problems/number-of-valid-words-for-each-puzzle/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`字典树`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-valid-words-for-each-puzzle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/description/) | 源码：[JavaScript](./1178%20Number%20of%20Valid%20Words%20for%20Each%20Puzzle.js) · [Go](./1178%20Number%20of%20Valid%20Words%20for%20Each%20Puzzle.go) · [Rust](./1178%20Number%20of%20Valid%20Words%20for%20Each%20Puzzle.rs)

## 题目描述

<p>外国友人仿照中国字谜设计了一个英文版猜字谜小游戏，请你来猜猜看吧。</p>

<p>字谜的迷面 <code>puzzle</code> 按字符串形式给出，如果一个单词 <code>word</code> 符合下面两个条件，那么它就可以算作谜底：</p>

<ul>
	<li>单词 <code>word</code> 中包含谜面 <code>puzzle</code> 的第一个字母。</li>
	<li>单词 <code>word</code> 中的每一个字母都可以在谜面 <code>puzzle</code> 中找到。<br />
	例如，如果字谜的谜面是 "abcdefg"，那么可以作为谜底的单词有 "faced", "cabbage", 和 "baggage"；而 "beefed"（不含字母 "a"）以及 "based"（其中的 "s" 没有出现在谜面中）都不能作为谜底。</li>
</ul>

<p>返回一个答案数组 <code>answer</code>，数组中的每个元素 <code>answer[i]</code> 是在给出的单词列表 <code>words</code> 中可以作为字谜迷面 <code>puzzles[i]</code> 所对应的谜底的单词数目。</p>

<p> </p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
words = ["aaaa","asas","able","ability","actt","actor","access"], 
puzzles = ["aboveyz","abrodyz","abslute","absoryz","actresz","gaswxyz"]
<strong>输出：</strong>[1,1,3,2,4,0]
<strong>解释：</strong>
1 个单词可以作为 "aboveyz" 的谜底 : "aaaa" 
1 个单词可以作为 "abrodyz" 的谜底 : "aaaa"
3 个单词可以作为 "abslute" 的谜底 : "aaaa", "asas", "able"
2 个单词可以作为 "absoryz" 的谜底 : "aaaa", "asas"
4 个单词可以作为 "actresz" 的谜底 : "aaaa", "asas", "actt", "access"
没有单词可以作为 "gaswxyz" 的谜底，因为列表中的单词都不含字母 'g'。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= words.length <= 10^5</code></li>
	<li><code>4 <= words[i].length <= 50</code></li>
	<li><code>1 <= puzzles.length <= 10^4</code></li>
	<li><code>puzzles[i].length == 7</code></li>
	<li><code>words[i][j]</code>, <code>puzzles[i][j]</code> 都是小写英文字母。</li>
	<li>每个 <code>puzzles[i]</code> 所包含的字符都不重复。</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 哈希表 + 子集枚举

> **思考**
>
> 合法单词的字母集合是谜面集合的子集，且必须含谜面首字母。单词与谜面均短、字母种类少，可压成位掩码。先统计每个单词掩码的出现次数；谜面长度固定为 $7$，枚举其子集并累加含首字母的那些掩码计数。对单词枚举全部谜面则过大。

根据题目描述，对于字谜数组 $\textit{puzzles}$ 中的每一个字谜 $p$，我们需要统计有多少个单词 $w$ 包含了字谜 $p$ 的第一个字母，且 $w$ 的每一个字母都可以在 $p$ 中找到。

由于每个单词重复的字母只需要统计一次，因此，我们可以使用二进制状态压缩的方法，将每个单词 $w$ 转换成一个二进制数 $\textit{mask}$，其中 $\textit{mask}$ 的第 $i$ 位为 $1$，当且仅当字母 $i$ 在单词 $w$ 中出现过。我们用哈希表 $\textit{cnt}$ 统计所有单词的状态压缩后的值出现的次数。

接下来，遍历字谜数组 $\textit{puzzles}$，对于每一个字谜 $p$，我们注意到其长度固定为 $7$，因此我们只需要枚举 $p$ 的子集，如果该子集包含 $p$ 的第一个字母，那么我们查找其在哈希表中对应的值并累加到当前字谜的答案中。

遍历结束后，我们就可以得到字谜数组 $\textit{puzzles}$ 中每个字谜对应的谜底数量，将其返回即可。

时间复杂度 $O(m|w| + n 2^{|p|})$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别为数组 $\textit{words}$ 和 $\textit{puzzles}$ 的长度，而 $|w|$ 和 $|p|$ 分别为数组 $\textit{words}$ 中单词的最大长度和数组 $\textit{puzzles}$ 中字谜的长度。

## Solution Explanation (English)

### Solution 1: State Compression + Hash Table + Subset Enumeration

> **Thinking**
>
> A valid word's letter set is a subset of the puzzle and must contain the first puzzle letter. Short strings over a tiny alphabet compress to bit masks. Count word masks, then enumerate the $2^7$ subsets of each puzzle and add counts whose masks include the first letter. Testing every word against every puzzle is larger.

According to the problem description, for each puzzle $p$ in the puzzle array $\textit{puzzles}$, we need to count how many words $w$ contain the first letter of the puzzle $p$, and every letter in $w$ can be found in $p$.

Since each repeated letter in a word only needs to be counted once, we can use the method of binary state compression to convert each word $w$ into a binary number $\textit{mask}$, where the $i$th bit of $\textit{mask}$ is $1$ if and only if the letter $i$ appears in the word $w$. We use a hash table $\textit{cnt}$ to count the number of times each compressed state of all words appears.

Next, we traverse the puzzle array $\textit{puzzles}$. For each puzzle $p$, we note that its length is fixed at $7$, so we only need to enumerate the subsets of $p$. If the subset contains the first letter of $p$, then we look up its corresponding value in the hash table and add it to the current puzzle's answer.

After the traversal, we can get the number of puzzle solutions corresponding to each puzzle in the puzzle array $\textit{puzzles}$, and return it.

The time complexity is $O(m|w| + n 2^{|p|})$, and the space complexity is $O(m)$, where $m$ and $n$ are the lengths of the arrays $\textit{words}$ and $\textit{puzzles}$ respectively, and $|w|$ and $|p|$ are the maximum length of the words in the array $\textit{words}$ and the length of the puzzles in the array $\textit{puzzles}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words 与 puzzles 数组"]) --> A["将每个 word 去重字母压成位掩码并哈希计数"]
    A --> B["遍历每个字谜 p, 提取首字母掩码 first"]
    B --> C["枚举 p 剩余 6 位字母的全部子集掩码 sub"]
    C --> D["累加哈希表中 mask = sub | first 的单词次数"]
    D --> E{"当前字谜子集枚举完?"}
    E -->|"否"| C
    E -->|"是"| Z(["收集所有字谜答案返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1178 Number of Valid Words for Each Puzzle.js](./1178%20Number%20of%20Valid%20Words%20for%20Each%20Puzzle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/description/
 */

/**
 * @param {string[]} words
 * @param {string[]} puzzles
 * @return {number[]}
 */
function findNumOfValidWords(words, puzzles) {
    const cnt = new Map();
    for (const w of words){
        let mask = 0;
        for (const c of w){
            mask |= 1 << c.charCodeAt(0) - 97;
        }
        cnt.set(mask, (cnt.get(mask) || 0) + 1);
    }
    const ans = [];
    for (const p of puzzles){
        let mask = 0;
        for (const c of p){
            mask |= 1 << c.charCodeAt(0) - 97;
        }
        let x = 0;
        const i = p.charCodeAt(0) - 97;
        for(let j = mask; j; j = j - 1 & mask){
            if (j >> i & 1) {
                x += cnt.get(j) || 0;
            }
        }
        ans.push(x);
    }
    return ans;
}
```

### Go

> 源码：[1178 Number of Valid Words for Each Puzzle.go](./1178%20Number%20of%20Valid%20Words%20for%20Each%20Puzzle.go)

```go
// @desc see:https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/description/

func findNumOfValidWords(words []string, puzzles []string) (ans []int) {
	cnt := map[int]int{}
	for _, w := range words {
		mask := 0
		for _, c := range w {
			mask |= 1 << (c - 'a')
		}
		cnt[mask]++
	}
	for _, p := range puzzles {
		mask := 0
		for _, c := range p {
			mask |= 1 << (c - 'a')
		}
		x, i := 0, p[0]-'a'
		for j := mask; j > 0; j = (j - 1) & mask {
			if j>>i&1 > 0 {
				x += cnt[j]
			}
		}
		ans = append(ans, x)
	}
	return
}
```

### Rust

> 源码：[1178 Number of Valid Words for Each Puzzle.rs](./1178%20Number%20of%20Valid%20Words%20for%20Each%20Puzzle.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/description/

use std::collections::VecDeque;

struct Node {
    count: usize,
    contains: usize,
    not_contains: usize,
}

impl Default for Node {
    fn default() -> Self {
        Self {
            count: 0,
            contains: usize::MAX,
            not_contains: usize::MAX,
        }
    }
}

impl Solution {
    fn bfs<'a>(pool: &'a [Node], queue: &mut VecDeque<&'a Node>, first: u8, mut state: u32) -> usize {
        queue.push_back(&pool[0]);

        for _ in 0..first {
            for _ in 0..queue.len() {
                let node = queue.pop_front().unwrap();

                if state & 1 != 0
                    && let Some(contains) = pool.get(node.contains)
                {
                    queue.push_back(contains);
                }

                if let Some(not_contains) = pool.get(node.not_contains) {
                    queue.push_back(not_contains);
                }
            }

            state >>= 1;
        }

        for _ in 0..queue.len() {
            let node = queue.pop_front().unwrap();

            if let Some(contains) = pool.get(node.contains) {
                queue.push_back(contains);
            }
        }

        state >>= 1;

        for _ in first + 1..26 {
            for _ in 0..queue.len() {
                let node = queue.pop_front().unwrap();

                if state & 1 != 0
                    && let Some(contains) = pool.get(node.contains)
                {
                    queue.push_back(contains);
                }

                if let Some(not_contains) = pool.get(node.not_contains) {
                    queue.push_back(not_contains);
                }
            }

            state >>= 1;
        }

        queue.drain(..).map(|node| node.count).sum()
    }

    pub fn find_num_of_valid_words(words: Vec<String>, puzzles: Vec<String>) -> Vec<i32> {
        let mut pool = vec![Node::default()];

        for word in words {
            let mut state = 0_u32;

            for c in word.into_bytes() {
                state |= 1 << (c - b'a');
            }

            let mut node_index = 0;

            for i in 0..26 {
                let pool_length = pool.len();
                let node = &mut pool[node_index];

                let child_index = if state & (1 << i) == 0 {
                    &mut node.not_contains
                } else {
                    &mut node.contains
                };

                let child_index = if *child_index < pool_length {
                    *child_index
                } else {
                    *child_index = pool_length;

                    pool.push(Node::default());

                    pool_length
                };

                node_index = child_index;
            }

            pool[node_index].count += 1;
        }

        let mut queue = VecDeque::new();

        puzzles
            .into_iter()
            .map(|puzzle| {
                let mut iter = puzzle.into_bytes().into_iter().map(|c| c - b'a');
                let first = iter.next().unwrap();
                let mut state = 1 << first;

                for c in iter {
                    state |= 1 << c;
                }

                Self::bfs(&pool, &mut queue, first, state) as _
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1178](https://leetcode.cn/problems/number-of-valid-words-for-each-puzzle/description/) · [LeetCode #1178](https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/description/)。
