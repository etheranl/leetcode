# [1181. 前后拼接 (Before and After Puzzle) 🔒](https://leetcode.cn/problems/before-and-after-puzzle/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/before-and-after-puzzle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/before-and-after-puzzle/description/) | 源码：[JavaScript](./1181%20Before%20and%20After%20Puzzle.js) · [Go](./1181%20Before%20and%20After%20Puzzle.go) · [Rust](./1181%20Before%20and%20After%20Puzzle.rs)

## 题目描述

<p>给你一个「短语」列表&nbsp;<code>phrases</code>，请你帮忙按规则生成拼接后的「新短语」列表。</p>

<p>「短语」（phrase）是仅由小写英文字母和空格组成的字符串。「短语」的开头和结尾都不会出现空格，「短语」中的空格不会连续出现。</p>

<p>「前后拼接」（Before and After&nbsp;puzzles）是合并两个「短语」形成「新短语」的方法。我们规定拼接时，<strong>第一个短语的最后一个单词</strong> 和 <strong>第二个短语的第一个单词</strong> 必须相同。</p>

<p>返回每两个「短语」&nbsp;<code>phrases[i]</code>&nbsp;和&nbsp;<code>phrases[j]</code>（<code>i != j</code>）进行「前后拼接」得到的「新短语」。</p>

<p>注意，两个「短语」拼接时的顺序也很重要，我们需要同时考虑这两个「短语」。另外，同一个「短语」可以多次参与拼接，但「新短语」不能再参与拼接。</p>

<p>请你按字典序排列并返回「新短语」列表，列表中的字符串应该是 <strong>不重复的</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>phrases = ["writing code","code rocks"]</p>

<p><strong>输出：</strong>["writing code rocks"]</p>
</div>

<p><strong>示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>phrases = ["mission statement", "a quick bite to eat", &nbsp; "a chip off the old block", &nbsp; "chocolate bar", &nbsp; "mission impossible", &nbsp; "a man on a mission", &nbsp; "block party", &nbsp; "eat my words", &nbsp; "bar of soap"]</p>

<p><strong>输出：</strong>["a chip off the old block party", &nbsp; "a man on a mission impossible", &nbsp; "a man on a mission statement", &nbsp; "a quick bite to eat my words", "chocolate bar of soap"]</p>
</div>

<p><strong>示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>phrases = ["a","b","a"]</p>

<p><strong>输出：</strong>["a"]</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>phrases = ["ab ba","ba ab","ab ba"]</span></p>

<p><span class="example-io"><b>输出：</b>["ab ba ab","ba ab ba"]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= phrases.length &lt;= 100</code></li>
	<li><code>1 &lt;= phrases[i].length &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 两条不同短语可拼接，当且仅当前者末词等于后者首词，重叠词只保留一次。短语数量不大，预处理首尾词后枚举有序对 $(i,j)$，命中则拼接并放入集合去重，最后按字典序输出。

我们先遍历列表 $\textit{phrases}$，将每个短语的首尾单词存储数组 $ps$ 中，其中 $ps[i][0]$ 和 $ps[i][1]$ 分别表示第 $i$ 个短语的首尾单词。

接下来，我们枚举所有 $(i, j)$，其中 $i, j \in [0, n)$ 且 $i \neq j$。如果 $ps[i][1] = ps[j][0]$，那么我们就可以将第 $i$ 个短语和第 $j$ 个短语进行拼接，得到的新短语为 $\textit{phrases}[i] + \textit{phrases}[j][\textit{len}(ps[j][0]):]$，将新短语加入哈希表 $s$ 中。

最后，我们将哈希表 $s$ 转化为数组并排序，即可得到答案。

时间复杂度 $O(n^2m(\log n + \log m))$，空间复杂度 $O(n^2m)$。其中 $n$ 和 $m$ 分别表示数组 $\textit{phrases}$ 的长度和每个短语的平均长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> Two distinct phrases join iff the first's last word equals the second's first word, keeping that word once. $n$ is small: store head/tail words, try pairs $(i,j)$, insert successful joins into a set, and sort.

First, we traverse the $\textit{phrases}$ list, storing the first and last words of each phrase in the array $ps$, where $ps[i][0]$ and $ps[i][1]$ represent the first and last words of the $i$th phrase, respectively.

Next, we enumerate all $(i, j)$, where $i, j \in [0, n)$ and $i \neq j$. If $ps[i][1] = ps[j][0]$, then we can concatenate the $i$th phrase and the $j$th phrase to get a new phrase $\textit{phrases}[i] + \textit{phrases}[j][\textit{len}(ps[j][0]):]$, and add the new phrase to the hash table $s$.

Finally, we convert the hash table $s$ into an array and sort it to get the answer.

The time complexity is $O(n^2m(\log n + \log m))$, and the space complexity is $O(n^2m)$, where $n$ and $m$ represent the length of the $\textit{phrases}$ array and the average length of each phrase, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入短语列表 phrases"]) --> A["分割每个短语并记录首词与末词"]
    A --> B["二重循环枚举有序对 (i, j) 且 i ≠ j"]
    B --> C{"phrases[i] 末词 = phrases[j] 首词?"}
    C -->|"是"| D["合并重叠词后存入 Set 去重"]
    C -->|"否"| B
    D --> E["将集合转为数组并按字典序排序"]
    E --> Z(["返回拼接结果列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1181 Before and After Puzzle.js](./1181%20Before%20and%20After%20Puzzle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/before-and-after-puzzle/description/
 */

function beforeAndAfterPuzzles(phrases) {
    const ps = [];
    for (const p of phrases){
        const ws = p.split(' ');
        ps.push([
            ws[0],
            ws[ws.length - 1]
        ]);
    }
    const n = ps.length;
    const s = new Set();
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (i !== j && ps[i][1] === ps[j][0]) {
                s.add(`${phrases[i]}${phrases[j].substring(ps[j][0].length)}`);
            }
        }
    }
    return [
        ...s
    ].sort();
}
```

### Go

> 源码：[1181 Before and After Puzzle.go](./1181%20Before%20and%20After%20Puzzle.go)

```go
// @desc see:https://leetcode.com/problems/before-and-after-puzzle/description/

func beforeAndAfterPuzzles(phrases []string) []string {
	n := len(phrases)
	ps := make([][2]string, n)
	for i, p := range phrases {
		ws := strings.Split(p, " ")
		ps[i] = [2]string{ws[0], ws[len(ws)-1]}
	}
	s := map[string]bool{}
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			if i != j && ps[i][1] == ps[j][0] {
				s[phrases[i]+phrases[j][len(ps[j][0]):]] = true
			}
		}
	}
	ans := make([]string, 0, len(s))
	for k := range s {
		ans = append(ans, k)
	}
	sort.Strings(ans)
	return ans
}
```

### Rust

> 源码：[1181 Before and After Puzzle.rs](./1181%20Before%20and%20After%20Puzzle.rs)

```rust
// @desc see:https://leetcode.com/problems/before-and-after-puzzle/description/

use std::collections::BTreeSet;
use std::collections::HashMap;
use std::collections::HashSet;

impl Solution {
    pub fn before_and_after_puzzles(phrases: Vec<String>) -> Vec<String> {
        let mut res: BTreeSet<String> = BTreeSet::new();
        let mut first: HashMap<String, HashSet<String>> = HashMap::new();
        let mut last: HashMap<String, HashSet<String>> = HashMap::new();
        for p in phrases {
            let n = p.len();
            let fp = if let Some(fp) = p.find(' ') { fp } else { n };
            let lp = if let Some(lp) = p.rfind(' ') {
                lp + 1
            } else {
                0
            };
            let fw = &p[0..fp];
            let lw = &p[lp..n];
            for pp in &*first.entry(lw.to_string()).or_default() {
                res.insert(format!("{}{}", p, pp));
            }
            for pp in &*last.entry(fw.to_string()).or_default() {
                res.insert(format!("{}{}", pp, p));
            }
            first
                .entry(fw.to_string())
                .or_default()
                .insert(p[fp..n].to_string());
            last.entry(lw.to_string())
                .or_default()
                .insert(p[0..lp].to_string());
        }
        res.into_iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1181](https://leetcode.cn/problems/before-and-after-puzzle/description/) · [LeetCode #1181](https://leetcode.com/problems/before-and-after-puzzle/description/)。
