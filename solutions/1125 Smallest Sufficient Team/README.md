# [1125. 最小的必要团队 (Smallest Sufficient Team)](https://leetcode.cn/problems/smallest-sufficient-team/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-sufficient-team/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-sufficient-team/description/) | 源码：[JavaScript](./1125%20Smallest%20Sufficient%20Team.js) · [Go](./1125%20Smallest%20Sufficient%20Team.go) · [Rust](./1125%20Smallest%20Sufficient%20Team.rs)

## 题目描述

<p>作为项目经理，你规划了一份需求的技能清单 <code>req_skills</code>，并打算从备选人员名单 <code>people</code> 中选出些人组成一个「必要团队」（ 编号为 <code>i</code> 的备选人员 <code>people[i]</code> 含有一份该备选人员掌握的技能列表）。</p>

<p>所谓「必要团队」，就是在这个团队中，对于所需求的技能列表 <code>req_skills</code> 中列出的每项技能，团队中至少有一名成员已经掌握。可以用每个人的编号来表示团队中的成员：</p>

<ul>
	<li>例如，团队 <code>team = [0, 1, 3]</code> 表示掌握技能分别为 <code>people[0]</code>，<code>people[1]</code>，和 <code>people[3]</code> 的备选人员。</li>
</ul>

<p>请你返回 <strong>任一</strong> 规模最小的必要团队，团队成员用人员编号表示。你可以按 <strong>任意顺序</strong> 返回答案，题目数据保证答案存在。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>req_skills = ["java","nodejs","reactjs"], people = [["java"],["nodejs"],["nodejs","reactjs"]]
<strong>输出：</strong>[0,2]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>req_skills = ["algorithms","math","java","reactjs","csharp","aws"], people = [["algorithms","math","java"],["algorithms","math","reactjs"],["java","csharp","aws"],["reactjs","csharp"],["csharp","math"],["aws","java"]]
<strong>输出：</strong>[1,2]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= req_skills.length <= 16</code></li>
	<li><code>1 <= req_skills[i].length <= 16</code></li>
	<li><code>req_skills[i]</code> 由小写英文字母组成</li>
	<li><code>req_skills</code> 中的所有字符串 <strong>互不相同</strong></li>
	<li><code>1 <= people.length <= 60</code></li>
	<li><code>0 <= people[i].length <= 16</code></li>
	<li><code>1 <= people[i][j].length <= 16</code></li>
	<li><code>people[i][j]</code> 由小写英文字母组成</li>
	<li><code>people[i]</code> 中的所有字符串 <strong>互不相同</strong></li>
	<li><code>people[i]</code> 中的每个技能是 <code>req_skills</code> 中的技能</li>
	<li>题目数据保证「必要团队」一定存在</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划

> **思考**
>
> 技能种数 $m\le 16$，子集可用 $2^m$ 个状态表示；对人的组合枚举则达 $2^n$。把每人掌握的技能压成掩码 $p[j]$，令 $f[i]$ 为覆盖技能集合 $i$ 的最少人数。
>
> 对每个已达状态 $i$ 尝试加入第 $j$ 人，转移到 $i\mid p[j]$。另用 $g,h$ 记下最后加入的人与上一状态，从全集沿指针回溯即可还原下标列表。

我们注意到，技能清单 `req_skills` 的长度不超过 $16$，因此，我们可以用一个长度不超过 $16$ 的二进制数来表示每一种技能是否被掌握。不妨记数组 `req_skills` 的长度为 $m$，数组 `people` 的长度为 $n$。

我们先将 `req_skills` 中的每个技能映射到一个编号，即 $d[s]$ 表示技能 $s$ 的编号。然后，我们遍历 `people` 中的每个人，将其掌握的技能用二进制数表示，即 $p[i]$ 表示编号为 $i$ 的人掌握的技能。

接下来，我们定义以下三个数组，其中：

- 数组 $f[i]$ 表示掌握技能集合为 $i$ 的最少人数，其中 $i$ 的二进制表示中的每一位为 $1$ 的位置，表示对应的技能被掌握。初始时 $f[0] = 0$，其余位置均为无穷大。
- 数组 $g[i]$ 表示掌握技能集合为 $i$ 的最少人数时，最后一个人的编号。
- 数组 $h[i]$ 表示掌握技能集合为 $i$ 的最少人数时，上一个技能集合状态。

我们在 $[0,..2^m-1]$ 的范围内枚举每个技能集合，对于每个技能集合 $i$：

我们枚举 `people` 中的每个人 $j$，如果 $f[i] + 1 \lt f[i | p[j]]$，说明 $f[i | p[j]]$ 可以通过 $f[i]$ 转移得到，此时，我们更新 $f[i | p[j]]$ 为 $f[i] + 1$，并将 $g[i | p[j]]$ 更新为 $j$，同时将 $h[i | p[j]]$ 更新为 $i$。即当前技能集合状态为 $i | p[j]$ 时，最后一个人的编号为 $j$，上一个技能集合状态为 $i$。这里符号 $|$ 表示按位或运算。

最后，我们从技能集合 $i=2^m-1$ 开始，找到此时最后一个人的编号 $g[i]$，将其加入答案中，然后将 $i$ 更新为 $h[i]$，不断地向前回溯，直到 $i=0$，即可得到最小的必要团队中的人员编号。

时间复杂度 $O(2^m n)$，空间复杂度 $O(2^m)$。其中 $m$ 和 $n$ 分别为 $\textit{req\_skills}$ 和 $\textit{people}$ 的长度。

## Solution Explanation (English)

### Solution 1: State Compression Dynamic Programming

> **Thinking**
>
> There are $m\le 16$ skills, so skill sets fit in $2^m$ states, whereas choosing people is $2^n$. Encode each person as a mask $p[j]$ and let $f[i]$ be the smallest team covering skill set $i$.
>
> From a reached $i$, add person $j$ and move to $i\mid p[j]$. Arrays $g$ and $h$ remember the last person and previous state so the index list can be reconstructed from the full mask.

We notice that the length of `req_skills` does not exceed $16$, so we can use a binary number of length no more than $16$ to represent whether each skill is mastered. Let's denote the length of `req_skills` as $m$ and the length of `people` as $n$.

First, we map each skill in `req_skills` to a number, i.e., $d[s]$ represents the number of skill $s$. Then, we traverse each person in `people` and represent the skills they master with a binary number, i.e., $p[i]$ represents the skills mastered by the person with number $i$.

Next, we define the following three arrays:

- Array $f[i]$ represents the minimum number of people to master the skill set $i$, where each bit of the binary representation of $i$ is $1$, indicating that the corresponding skill is mastered. Initially, $f[0] = 0$, and all other positions are infinity.
- Array $g[i]$ represents the number of the last person when the skill set $i$ is mastered by the minimum number of people.
- Array $h[i]$ represents the previous skill set state when the skill set $i$ is mastered by the minimum number of people.

We enumerate each skill set in the range of $[0,..2^m-1]$, for each skill set $i$:

We enumerate each person $j$ in `people`. If $f[i] + 1 \lt f[i | p[j]]$, it means that $f[i | p[j]]$ can be transferred from $f[i]$. At this time, we update $f[i | p[j]]$ to $f[i] + 1$, and update $g[i | p[j]]$ to $j$, and update $h[i | p[j]]$ to $i$. That is, when the current skill set state is $i | p[j]$, the number of the last person is $j$, and the previous skill set state is $i$. Here, the symbol $|$ represents bitwise OR operation.

Finally, we start from the skill set $i=2^m-1$, find the number of the last person at this time $g[i]$, add it to the answer, then update $i$ to $h[i]$, and keep backtracking until $i=0$, to get the personnel numbers in the smallest necessary team.

The time complexity is $O(2^m n)$, and the space complexity is $O(2^m)$, where $m$ and $n$ are the lengths of $\textit{req\_skills}$ and $\textit{people}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入需求技能与人员技能列表"]) --> A["将每项技能映射为位掩码 p[j]"]
    A --> B["初始化状压数组 f[0]=0 其余为无穷大"]
    B --> C["枚举已达掩码 i 与每位人员 j"]
    C --> D["计算新技能掩码 nxt = i | p[j]"]
    D --> E{"f[i] + 1 小于 f[nxt]?"}
    E -->|"是"| F["更新 f[nxt] 并记前驱状态 h 与人 g"]
    E -->|"否"| C
    F --> Z(["从全集掩码沿 g,h 回溯输出成员下标"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1125 Smallest Sufficient Team.js](./1125%20Smallest%20Sufficient%20Team.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-sufficient-team/description/
 */

/**
 * @param {string[]} req_skills
 * @param {string[][]} people
 * @return {number[]}
 */
function smallestSufficientTeam(req_skills, people) {
    const d = new Map();
    const m = req_skills.length;
    const n = people.length;
    for(let i = 0; i < m; ++i){
        d.set(req_skills[i], i);
    }
    const p = new Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        for (const s of people[i]){
            p[i] |= 1 << d.get(s);
        }
    }
    const inf = 1 << 30;
    const f = new Array(1 << m).fill(inf);
    const g = new Array(1 << m).fill(0);
    const h = new Array(1 << m).fill(0);
    f[0] = 0;
    for(let i = 0; i < 1 << m; ++i){
        if (f[i] === inf) {
            continue;
        }
        for(let j = 0; j < n; ++j){
            if (f[i] + 1 < f[i | p[j]]) {
                f[i | p[j]] = f[i] + 1;
                g[i | p[j]] = j;
                h[i | p[j]] = i;
            }
        }
    }
    const ans = [];
    for(let i = (1 << m) - 1; i; i = h[i]){
        ans.push(g[i]);
    }
    return ans;
}
```

### Go

> 源码：[1125 Smallest Sufficient Team.go](./1125%20Smallest%20Sufficient%20Team.go)

```go
// @desc see:https://leetcode.com/problems/smallest-sufficient-team/description/

func smallestSufficientTeam(req_skills []string, people [][]string) (ans []int) {
	d := map[string]int{}
	for i, s := range req_skills {
		d[s] = i
	}
	m, n := len(req_skills), len(people)
	p := make([]int, n)
	for i, ss := range people {
		for _, s := range ss {
			p[i] |= 1 << d[s]
		}
	}
	const inf = 1 << 30
	f := make([]int, 1<<m)
	g := make([]int, 1<<m)
	h := make([]int, 1<<m)
	for i := range f {
		f[i] = inf
	}
	f[0] = 0
	for i := range f {
		if f[i] == inf {
			continue
		}
		for j := 0; j < n; j++ {
			if f[i]+1 < f[i|p[j]] {
				f[i|p[j]] = f[i] + 1
				g[i|p[j]] = j
				h[i|p[j]] = i
			}
		}
	}
	for i := 1<<m - 1; i != 0; i = h[i] {
		ans = append(ans, g[i])
	}
	return
}
```

### Rust

> 源码：[1125 Smallest Sufficient Team.rs](./1125%20Smallest%20Sufficient%20Team.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-sufficient-team/description/

use std::collections::{HashMap, VecDeque};

impl Solution {
    pub fn smallest_sufficient_team(req_skills: Vec<String>, people: Vec<Vec<String>>) -> Vec<i32> {
        let total_skills = req_skills.len();
        let mut map = HashMap::new();

        for skill in req_skills {
            let id = map.len();

            map.insert(skill, id);
        }

        let people = people
            .into_iter()
            .map(|skills| {
                let mut state = 0_usize;

                for skill in skills {
                    state |= 1 << map[skill.as_str()];
                }

                state
            })
            .collect::<Vec<_>>();

        drop(map);

        let start = (1 << total_skills) - 1;
        let mut visited = vec![false; 1 << total_skills];
        let mut queue = VecDeque::from([(start, 0_u64)]);

        visited[start] = true;

        let mut selection = 'outer: loop {
            for _ in 0..queue.len() {
                let (node, selection) = queue.pop_front().unwrap();
                let mut i = 1;

                for &skills in &people {
                    let next = node & !skills;
                    let next_selection = selection | i;

                    if next == 0 {
                        break 'outer next_selection;
                    }

                    if let visited_value @ false = &mut visited[next] {
                        *visited_value = true;

                        queue.push_back((next, next_selection));
                    }

                    i <<= 1;
                }
            }
        };

        let mut result = Vec::with_capacity(selection.count_ones() as _);

        while selection != 0 {
            result.push(selection.trailing_zeros() as _);
            selection &= selection - 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1125](https://leetcode.cn/problems/smallest-sufficient-team/description/) · [LeetCode #1125](https://leetcode.com/problems/smallest-sufficient-team/description/)。
