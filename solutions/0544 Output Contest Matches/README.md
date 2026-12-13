# [544. 输出比赛匹配对 (Output Contest Matches) 🔒](https://leetcode.cn/problems/output-contest-matches/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`递归`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/output-contest-matches/description/) · [LeetCode 英文题面](https://leetcode.com/problems/output-contest-matches/description/) | 源码：[JavaScript](./544%20Output%20Contest%20Matches.js) · [Go](./544%20Output%20Contest%20Matches.go) · [Rust](./544%20Output%20Contest%20Matches.rs)

## 题目描述

<p>&nbsp;</p>

<p>在 NBA 季后赛期间，我们总是安排相对强大的球队与相对弱小的球队比赛，就像让排名第 <code>1</code> 的球队与排名第 <code>n</code> 的球队比赛一样，这是一种使比赛更加有趣的好策略。</p>

<p>现给定 <code>n</code> 支球队，请以字符串的形式返回它们的最终的比赛匹配方案。</p>

<p>这 <code>n</code> 支球队从 <code>1</code> 到 <code>n</code> 进行标记，代表它们的初始排名（即，排名 <code>1</code> 的是最强的球队，排名 <code>n</code> 的是最弱的球队）。</p>

<p>我们将使用括号 <code>'('</code> 和 <code>')'</code> 以及逗号 <code>','</code> 来表示比赛的匹配情况。我们使用括号来表示匹配，逗号来表示分组。在每一轮的匹配过程中，你总是需要遵循使相对强大的球队与相对弱小的球队配对的策略。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> n = 4
<strong>输出:</strong> "((1,4),(2,3))"
<strong>解释:</strong> 
在第一轮，我们将队伍 1 和 4 配对，2 和 3 配对，以满足将强队和弱队搭配的效果。得到(1,4),(2,3).
在第二轮，(1,4) 和 (2,3) 的赢家需要进行比赛以确定最终赢家，因此需要再在外面加一层括号。
于是最终答案是((1,4),(2,3))。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入:</strong> n = 8
<strong>输出:</strong> "(((1,8),(4,5)),((2,7),(3,6)))"
<strong>解释:</strong> 
第一轮: (1,8),(2,7),(3,6),(4,5)
第二轮: ((1,8),(4,5)),((2,7),(3,6))
第三轮 (((1,8),(4,5)),((2,7),(3,6)))
由于第三轮会决出最终胜者，故输出答案为(((1,8),(4,5)),((2,7),(3,6)))。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == 2<sup>x</sup></code>，并且 <code>x</code> 在范围 <code>[1, 12]</code> 内。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 对阵按 $1$ 对 $n$、 $2$ 对 $n-1$ 如此配对，并递归生成下一轮括号串。 $n$ 为 $2$ 的幂，模拟即可。
>
> 用数组存当前轮的队伍（或已生成的对阵串），每一轮把 $i$ 与 $n-1-i$ 包成 `(a,b)` 写回前半，长度减半，直到只剩一项。

我们可以用一个长度为 $n$ 的数组 $s$ 来存储每个队伍的编号，然后模拟比赛的过程。

每一轮比赛，我们将数组 $s$ 中的前 $n$ 个元素两两配对，然后将胜者的编号存入数组 $s$ 的前 $n/2$ 个位置。然后，我们将 $n$ 减半，继续进行下一轮比赛，直到 $n$ 减半为 $1$，此时数组 $s$ 中的第一个元素即为最终的比赛匹配方案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n \log n)$。其中 $n$ 为队伍的数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Pairings are $1$ vs $n$, $2$ vs $n-1$, and so on, nested recursively. $n$ is a power of two, so direct simulation works.
>
> Store the current teams (or already built strings). Each round wraps $i$ with $n-1-i$ as `(a,b)` into the first half and halves the length until one string remains.

We can use an array $s$ of length $n$ to store the ID of each team, and then simulate the process of the matches.

In each round of matches, we pair up the first $n$ elements in array $s$ two by two, and then store the ID of the winners in the first $n/2$ positions of array $s$. After that, we halve $n$ and continue to the next round of matches, until $n$ is reduced to $1$. At this point, the first element in array $s$ is the final match-up scheme.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of teams.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入队伍总数 n"]) --> A["初始化数组 s = [1, 2, ..., n]"]
    A --> B{"当前轮队伍数 n 大于 1?"}
    B -->|"否"| Z(["返回最终匹配串 s[0]"])
    B -->|"是"| C["遍历 i = 0 到 n/2 - 1 配对首尾"]
    C --> D["拼接串 (s[i],s[n-1-i]) 覆写回 s[i]"]
    D --> E["队伍数折半 n = n / 2"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[544 Output Contest Matches.js](./544%20Output%20Contest%20Matches.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/output-contest-matches/description/
 */

function findContestMatch(n) {
    const s = Array.from({
        length: n
    }, (_, i)=>(i + 1).toString());
    for(; n > 1; n >>= 1){
        for(let i = 0; i < n >> 1; ++i){
            s[i] = `(${s[i]},${s[n - i - 1]})`;
        }
    }
    return s[0];
}
```

### Go

> 源码：[544 Output Contest Matches.go](./544%20Output%20Contest%20Matches.go)

```go
// @desc see:https://leetcode.com/problems/output-contest-matches/description/

func findContestMatch(n int) string {
	s := make([]string, n)
	for i := 0; i < n; i++ {
		s[i] = strconv.Itoa(i + 1)
	}
	for ; n > 1; n >>= 1 {
		for i := 0; i < n>>1; i++ {
			s[i] = fmt.Sprintf("(%s,%s)", s[i], s[n-i-1])
		}
	}
	return s[0]
}
```

### Rust

> 源码：[544 Output Contest Matches.rs](./544%20Output%20Contest%20Matches.rs)

```rust
// @desc see:https://leetcode.com/problems/output-contest-matches/description/

use std::collections::VecDeque;
use std::fmt;

enum Match {
    Team(i32),
    Pair(Box<Match>, Box<Match>),
}

impl Match {
    fn new(n: i32) -> Self {
        let mut matches: VecDeque<Match> = VecDeque::new();
        for i in 1..=n {
            matches.push_back(Match::team(i));
        }
        while matches.len() > 1 {
            let mut temp: VecDeque<Match> = VecDeque::new();
            while !matches.is_empty() {
                let strong = matches.pop_front().unwrap();
                let week = matches.pop_back().unwrap();
                temp.push_back(Self::pair(strong, week));
            }
            matches = temp;
        }
        matches.pop_back().unwrap()
    }
    fn team(rank: i32) -> Self {
        Match::Team(rank)
    }

    fn pair(strong: Match, week: Match) -> Self {
        Match::Pair(Box::new(strong), Box::new(week))
    }
}

impl fmt::Display for Match {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Match::Team(rank) => write!(f, "{}", rank),
            Match::Pair(a, b) => write!(f, "({},{})", a, b),
        }
    }
}

impl Solution {
    pub fn find_contest_match(n: i32) -> String {
        Match::new(n).to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #544](https://leetcode.cn/problems/output-contest-matches/description/) · [LeetCode #544](https://leetcode.com/problems/output-contest-matches/description/)。
