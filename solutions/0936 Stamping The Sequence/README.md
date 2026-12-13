# [936. 戳印序列 (Stamping The Sequence)](https://leetcode.cn/problems/stamping-the-sequence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`队列`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/stamping-the-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stamping-the-sequence/description/) | 源码：[JavaScript](./936%20Stamping%20The%20Sequence.js) · [Go](./936%20Stamping%20The%20Sequence.go) · [Rust](./936%20Stamping%20The%20Sequence.rs)

## 题目描述

<p>你想要用<strong>小写字母</strong>组成一个目标字符串&nbsp;<code>target</code>。&nbsp;</p>

<p>开始的时候，序列由&nbsp;<code>target.length</code>&nbsp;个&nbsp;<code>&#39;?&#39;</code>&nbsp;记号组成。而你有一个小写字母印章&nbsp;<code>stamp</code>。</p>

<p>在每个回合，你可以将印章放在序列上，并将序列中的每个字母替换为印章上的相应字母。你最多可以进行&nbsp;<code>10 * target.length</code>&nbsp; 个回合。</p>

<p>举个例子，如果初始序列为 &quot;?????&quot;，而你的印章 <code>stamp</code>&nbsp;是&nbsp;<code>&quot;abc&quot;</code>，那么在第一回合，你可以得到&nbsp;&quot;abc??&quot;、&quot;?abc?&quot;、&quot;??abc&quot;。（请注意，印章必须完全包含在序列的边界内才能盖下去。）</p>

<p>如果可以印出序列，那么返回一个数组，该数组由每个回合中被印下的最左边字母的索引组成。如果不能印出序列，就返回一个空数组。</p>

<p>例如，如果序列是 &quot;ababc&quot;，印章是 <code>&quot;abc&quot;</code>，那么我们就可以返回与操作&nbsp;&quot;?????&quot; -&gt; &quot;abc??&quot; -&gt; &quot;ababc&quot; 相对应的答案 <code>[0, 2]</code>；</p>

<p>另外，如果可以印出序列，那么需要保证可以在 <code>10 * target.length</code>&nbsp;个回合内完成。任何超过此数字的答案将不被接受。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>stamp = &quot;abc&quot;, target = &quot;ababc&quot;
<strong>输出：</strong>[0,2]
（[1,0,2] 以及其他一些可能的结果也将作为答案被接受）
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>stamp = &quot;abca&quot;, target = &quot;aabcaca&quot;
<strong>输出：</strong>[3,0,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>1 &lt;= stamp.length &lt;= target.length &lt;= 1000</code></li>
	<li><code>stamp</code> 和&nbsp;<code>target</code>&nbsp;只包含小写字母。</li>
</ol>

## 解题思路（中文）

### 方法一：逆向思维 + 拓扑排序

> **思考**
>
> 正向盖章会被后续覆盖，难以判断何时可以盖。反过来从 $\textit{target}$ 抹成问号：一个窗口当且仅当未覆盖位置都与印章一致时可以“揭掉”。
>
> 窗口入度为尚未匹配的位置数，位置指向包含它的未匹配窗口。入度为 $0$ 的窗口入队，揭掉后把它覆盖的格子通知邻接窗口。全部格子被覆盖则将操作序列反转即为正向盖章顺序。

如果我们正向地对序列进行操作，那么处理起来会比较麻烦，因为后续的操作会把前面的操作覆盖掉。我们不妨考虑逆向地对序列进行操作，即从目标字符串 $\textit{target}$ 开始，考虑将 $\textit{target}$ 变成 $?????$ 的过程。

我们不妨记字母印章的长度为 $m$，目标字符串的长度为 $n$。如果我们拿着字母印章在目标字符串上操作，那么一共有 $n-m+1$ 个开始位置可以放置字母印章。我们可以枚举这 $n-m+1$ 个开始位置，利用类似拓扑排序的方法，逆向地进行操作。

首先，我们明确，每个开始位置都对应着一个长度为 $m$ 的窗口。

接下来，我们定义以下数据结构或变量，其中：

- 入度数组 $\textit{indeg}$，其中 $\textit{indeg}[i]$ 表示第 $i$ 个窗口中有多少位置的字符与字母印章中的字符不同，初始时， $\textit{indeg}[i]=m$。若 $\textit{indeg}[i]=0$，说明第 $i$ 个窗口中的字符都与字母印章中的字符相同，那么我们就可以在第 $i$ 个窗口中放置字母印章。
- 邻接表 $g$，其中 $g[i]$ 表示目标字符串 $\textit{target}$ 的第 $i$ 个位置上，所有与字母印章存在不同字符的窗口的集合。
- 队列 $q$，用于存储所有入度为 $0$ 的窗口的编号。
- 数组 $\textit{vis}$，用于标记目标字符串 $\textit{target}$ 的每个位置是否已经被覆盖。
- 数组 $\textit{ans}$，用于存储答案。

接下来，我们进行拓扑排序。在拓扑排序的每一步中，我们取出队首的窗口编号 $i$，并将 $i$ 放入答案数组 $\textit{ans}$ 中。然后，我们枚举字母印章中的每个位置 $j$，如果第 $i$ 个窗口中的第 $j$ 个位置未被覆盖，那么我们就将其覆盖，并将 $\textit{indeg}$ 数组中所有与第 $i$ 个窗口中的第 $j$ 个位置相同的窗口的入度减少 $1$。如果某个窗口的入度变为 $0$，那么我们就将其放入队列 $q$ 中等待下一次处理。

在拓扑排序结束后，如果目标字符串 $\textit{target}$ 的每个位置都被覆盖，那么答案数组 $\textit{ans}$ 中存储的就是我们要求的答案。否则，目标字符串 $\textit{target}$ 无法被覆盖，我们就返回一个空数组。

时间复杂度 $O(n(n - m + 1))$，空间复杂度 $O(n(n - m + 1))$。其中 $n$ 和 $m$ 分别是目标字符串 $\textit{target}$ 和字母印章的长度。

## Solution Explanation (English)

### Solution 1: Reverse Thinking + Topological Sorting

> **Thinking**
>
> Forward stamping overwrites earlier marks, so it is hard to know when a stamp is legal. Work backward from $\textit{target}$ toward question marks: a window can be “unstamped” once every still-visible letter matches the stamp.
>
> The in-degree of a window is the number of mismatched letters; each position points at the windows that still need it. Windows of degree $0$ enter a queue; unstamping them notifies neighbors. If every cell is covered, reverse the order to obtain a forward sequence.

If we operate on the sequence in a forward manner, it would be quite complicated because subsequent operations would overwrite previous ones. Therefore, we consider operating on the sequence in a reverse manner, i.e., starting from the target string $\textit{target}$ and considering the process of turning $\textit{target}$ into $?????$.

Let's denote the length of the stamp as $m$ and the length of the target string as $n$. If we operate on the target string with the stamp, there are $n-m+1$ starting positions where the stamp can be placed. We can enumerate these $n-m+1$ starting positions and use a method similar to topological sorting to operate in reverse.

Firstly, we clarify that each starting position corresponds to a window of length $m$.

Next, we define the following data structures or variables:

- In-degree array $\textit{indeg}$, where $\textit{indeg}[i]$ represents how many characters in the $i$-th window are different from the characters in the stamp. Initially, $\textit{indeg}[i]=m$. If $\textit{indeg}[i]=0$, it means that all characters in the $i$-th window are the same as those in the stamp, and we can place the stamp in the $i$-th window.
- Adjacency list $g$, where $g[i]$ represents the set of all windows with different characters from the stamp on the $i$-th position of the target string $\textit{target}$.
- Queue $q$, used to store the numbers of all windows with an in-degree of $0$.
- Array $\textit{vis}$, used to mark whether each position of the target string $\textit{target}$ has been covered.
- Array $\textit{ans}$, used to store the answer.

Then, we perform topological sorting. In each step of the topological sorting, we take out the window number $i$ at the head of the queue, and put $i$ into the answer array $\textit{ans}$. Then, we enumerate each position $j$ in the stamp. If the $j$-th position in the $i$-th window has not been covered, we cover it and reduce the in-degree of all windows in the $\textit{indeg}$ array that are the same as the $j$-th position in the $i$-th window by $1$. If the in-degree of a window becomes $0$, we put it into the queue $q$ for processing next time.

After the topological sorting is over, if every position of the target string $\textit{target}$ has been covered, then the answer array $\textit{ans}$ stores the answer we are looking for. Otherwise, the target string $\textit{target}$ cannot be covered, and we return an empty array.

The time complexity is $O(n(n - m + 1))$, and the space complexity is $O(n(n - m + 1))$, where $n$ and $m$ are the lengths of the target string $\textit{target}$ and the stamp, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 stamp 与 target"]) --> A["统计各窗口未匹配数 indeg 与位置邻接表 g"]
    A --> B["将所有 indeg==0 的完全匹配窗口入队"]
    B --> C{"队列非空?"}
    C -->|"否"| D{"已擦除位置数 == n?"}
    C -->|"是"| E["弹出窗口 i 并记录, 将未擦除位置标为已覆盖"]
    E --> F["通知覆盖该位置的相邻窗口 indeg 减 1, 归零入队"]
    F --> C
    D -->|"是"| G(["反转操作序列并返回"])
    D -->|"否"| H(["返回空数组 []"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[936 Stamping The Sequence.js](./936%20Stamping%20The%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stamping-the-sequence/description/
 */

/**
 * @param {string} stamp
 * @param {string} target
 * @return {number[]}
 */
function movesToStamp(stamp, target) {
    const m = stamp.length;
    const n = target.length;
    const indeg = Array(n - m + 1).fill(m);
    const g = Array.from({
        length: n
    }, ()=>[]);
    const q = [];
    for(let i = 0; i < n - m + 1; ++i){
        for(let j = 0; j < m; ++j){
            if (target[i + j] === stamp[j]) {
                if (--indeg[i] === 0) {
                    q.push(i);
                }
            } else {
                g[i + j].push(i);
            }
        }
    }
    const ans = [];
    const vis = Array(n).fill(false);
    while(q.length){
        const i = q.shift();
        ans.push(i);
        for(let j = 0; j < m; ++j){
            if (!vis[i + j]) {
                vis[i + j] = true;
                for (const k of g[i + j]){
                    if (--indeg[k] === 0) {
                        q.push(k);
                    }
                }
            }
        }
    }
    if (!vis.every((v)=>v)) {
        return [];
    }
    ans.reverse();
    return ans;
}
```

### Go

> 源码：[936 Stamping The Sequence.go](./936%20Stamping%20The%20Sequence.go)

```go
// @desc see:https://leetcode.com/problems/stamping-the-sequence/description/

func movesToStamp(stamp string, target string) (ans []int) {
	m, n := len(stamp), len(target)
	indeg := make([]int, n-m+1)
	for i := range indeg {
		indeg[i] = m
	}
	g := make([][]int, n)
	q := []int{}
	for i := 0; i < n-m+1; i++ {
		for j := range stamp {
			if target[i+j] == stamp[j] {
				indeg[i]--
				if indeg[i] == 0 {
					q = append(q, i)
				}
			} else {
				g[i+j] = append(g[i+j], i)
			}
		}
	}
	vis := make([]bool, n)
	for len(q) > 0 {
		i := q[0]
		q = q[1:]
		ans = append(ans, i)
		for j := range stamp {
			if !vis[i+j] {
				vis[i+j] = true
				for _, k := range g[i+j] {
					indeg[k]--
					if indeg[k] == 0 {
						q = append(q, k)
					}
				}
			}
		}
	}
	for _, v := range vis {
		if !v {
			return []int{}
		}
	}
	for i, j := 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return
}
```

### Rust

> 源码：[936 Stamping The Sequence.rs](./936%20Stamping%20The%20Sequence.rs)

```rust
// @desc see:https://leetcode.com/problems/stamping-the-sequence/description/

use std::collections::VecDeque;

impl Solution {
    pub fn moves_to_stamp(stamp: String, target: String) -> Vec<i32> {
        let m = stamp.len();
        let n = target.len();

        let mut indeg: Vec<usize> = vec![m; n - m + 1];
        let mut g: Vec<Vec<usize>> = vec![Vec::new(); n];
        let mut q: VecDeque<usize> = VecDeque::new();

        for i in 0..n - m + 1 {
            for j in 0..m {
                if target.chars().nth(i + j).unwrap() == stamp.chars().nth(j).unwrap() {
                    indeg[i] -= 1;
                    if indeg[i] == 0 {
                        q.push_back(i);
                    }
                } else {
                    g[i + j].push(i);
                }
            }
        }

        let mut ans: Vec<i32> = Vec::new();
        let mut vis: Vec<bool> = vec![false; n];

        while let Some(i) = q.pop_front() {
            ans.push(i as i32);

            for j in 0..m {
                if !vis[i + j] {
                    vis[i + j] = true;

                    for &k in g[i + j].iter() {
                        indeg[k] -= 1;
                        if indeg[k] == 0 {
                            q.push_back(k);
                        }
                    }
                }
            }
        }

        if vis.iter().all(|&v| v) {
            ans.reverse();
            ans
        } else {
            Vec::new()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #936](https://leetcode.cn/problems/stamping-the-sequence/description/) · [LeetCode #936](https://leetcode.com/problems/stamping-the-sequence/description/)。
