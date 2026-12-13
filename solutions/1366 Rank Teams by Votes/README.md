# [1366. 通过投票对团队排名 (Rank Teams by Votes)](https://leetcode.cn/problems/rank-teams-by-votes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/rank-teams-by-votes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rank-teams-by-votes/description/) | 源码：[JavaScript](./1366%20Rank%20Teams%20by%20Votes.js) · [Go](./1366%20Rank%20Teams%20by%20Votes.go) · [Rust](./1366%20Rank%20Teams%20by%20Votes.rs)

## 题目描述

<p>现在有一个特殊的排名系统，依据参赛团队在投票人心中的次序进行排名，每个投票者都需要按从高到低的顺序对参与排名的所有团队进行排位。</p>

<p>排名规则如下：</p>

<ul>
	<li>参赛团队的排名次序依照其所获「排位第一」的票的多少决定。如果存在多个团队并列的情况，将继续考虑其「排位第二」的票的数量。以此类推，直到不再存在并列的情况。</li>
	<li>如果在考虑完所有投票情况后仍然出现并列现象，则根据团队字母的字母顺序进行排名。</li>
</ul>

<p>给你一个字符串数组&nbsp;<code>votes</code> 代表全体投票者给出的排位情况，请你根据上述排名规则对所有参赛团队进行排名。</p>

<p>请你返回能表示按排名系统 <strong>排序后</strong> 的所有团队排名的字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>votes = ["ABC","ACB","ABC","ACB","ACB"]
<strong>输出：</strong>"ACB"
<strong>解释：</strong>
A 队获得五票「排位第一」，没有其他队获得「排位第一」，所以 A 队排名第一。
B 队获得两票「排位第二」，三票「排位第三」。
C 队获得三票「排位第二」，两票「排位第三」。
由于 C 队「排位第二」的票数较多，所以 C 队排第二，B 队排第三。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>votes = ["WXYZ","XYZW"]
<strong>输出：</strong>"XWYZ"
<strong>解释：</strong>
X 队在并列僵局打破后成为排名第一的团队。X 队和 W 队的「排位第一」票数一样，但是 X 队有一票「排位第二」，而 W 没有获得「排位第二」。 
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>votes = ["ZMNAGUEDSJYLBOPHRQICWFXTVK"]
<strong>输出：</strong>"ZMNAGUEDSJYLBOPHRQICWFXTVK"
<strong>解释：</strong>只有一个投票者，所以排名完全按照他的意愿。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= votes.length &lt;= 1000</code></li>
	<li><code>1 &lt;= votes[i].length &lt;= 26</code></li>
	<li><code>votes[i].length ==&nbsp;votes[j].length</code> for&nbsp;<code>0 &lt;= i, j &lt; votes.length</code></li>
	<li><code>votes[i][j]</code>&nbsp;是英文 <strong>大写</strong> 字母</li>
	<li><code>votes[i]</code>&nbsp;中的所有字母都是唯一的</li>
	<li><code>votes[0]</code>&nbsp;中出现的所有字母 <strong>同样也</strong> 出现在&nbsp;<code>votes[j]</code>&nbsp;中，其中&nbsp;<code>1 &lt;= j &lt; votes.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 自定义排序

> **思考**
>
> 多名候选人按各排名上的得票依次比较，并列再按字母。直接对每对候选人扫全部选票是 $O(m^2 n)$。先按人统计每个名次的票数向量，再对该向量与字母的相反序做一次排序，向量较大者靠前。

对于每个候选人，我们可以统计他在每个排位上的票数，然后根据不同的排位依次比较票数，票数相同则比较字母。

时间复杂度 $O(nm + m^2 \log m)$，空间复杂度 $O(m^2)$。其中 $n$ 是 $\textit{votes}$ 的长度，而 $m$ 是候选人的数量，即 $\textit{votes}[0]$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting + Custom Sorting

> **Thinking**
>
> Teams are ranked by votes at each position, then by letter. Pairwise scans of every ballot are $O(m^2 n)$. Count, for each team, the vote vector over positions, and sort by that vector together with the negated letter so the larger vector comes first.

For each candidate, we can count the number of votes they receive at each rank, then compare the vote counts for different ranks in order. If the vote counts are the same, we compare the letters.

The time complexity is $O(nm + m^2 \log m)$, and the space complexity is $O(m^2)$, where $n$ is the length of $\textit{votes}$, and $m$ is the number of candidates, i.e., the length of $\textit{votes}[0]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入投票数组 votes"]) --> A["统计每位候选人在各排位 0..m-1 的得票向量 cnt"]
    A --> B["对候选团队字母进行排序"]
    B --> C["依次比较排位票数, 票数高者排前"]
    C --> D{"所有排位票数全相同?"}
    D -->|"是"| E["按团队字母字典序升序排列"]
    D -->|"否"| F["按票数降序排列"]
    E --> Z(["拼接并返回排名字符串"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1366 Rank Teams by Votes.js](./1366%20Rank%20Teams%20by%20Votes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rank-teams-by-votes/description/
 */

/**
 * @param {string[]} votes
 * @return {string}
 */
function rankTeams(votes) {
    const m = votes[0].length;
    const cnt = Array.from({
        length: 26
    }, ()=>Array(m + 1).fill(0));
    for (const vote of votes){
        for(let i = 0; i < m; i++){
            cnt[vote.charCodeAt(i) - 65][i]++;
        }
    }
    const s = votes[0].split('');
    s.sort((a, b)=>{
        const i = a.charCodeAt(0) - 65;
        const j = b.charCodeAt(0) - 65;
        for(let k = 0; k < m; k++){
            if (cnt[i][k] !== cnt[j][k]) {
                return cnt[j][k] - cnt[i][k];
            }
        }
        return a.localeCompare(b);
    });
    return s.join('');
}
```

### Go

> 源码：[1366 Rank Teams by Votes.go](./1366%20Rank%20Teams%20by%20Votes.go)

```go
// @desc see:https://leetcode.com/problems/rank-teams-by-votes/description/

func rankTeams(votes []string) string {
	m := len(votes[0])
	cnt := [26][27]int{}
	for _, vote := range votes {
		for i, ch := range vote {
			cnt[ch-'A'][i]++
		}
	}
	s := []rune(votes[0])
	sort.Slice(s, func(i, j int) bool {
		a, b := s[i]-'A', s[j]-'A'
		for k := 0; k < m; k++ {
			if cnt[a][k] != cnt[b][k] {
				return cnt[a][k] > cnt[b][k]
			}
		}
		return s[i] < s[j]
	})
	return string(s)
}
```

### Rust

> 源码：[1366 Rank Teams by Votes.rs](./1366%20Rank%20Teams%20by%20Votes.rs)

```rust
// @desc see:https://leetcode.com/problems/rank-teams-by-votes/description/

impl Solution {
    pub fn rank_teams(votes: Vec<String>) -> String {
        let m = votes[0].len();
        let mut cnt = vec![vec![0; m + 1]; 26];

        for vote in &votes {
            for (i, ch) in vote.chars().enumerate() {
                cnt[(ch as u8 - b'A') as usize][i] += 1;
            }
        }

        let mut s: Vec<char> = votes[0].chars().collect();

        s.sort_by(|&a, &b| {
            let i = (a as u8 - b'A') as usize;
            let j = (b as u8 - b'A') as usize;

            for k in 0..m {
                if cnt[i][k] != cnt[j][k] {
                    return cnt[j][k].cmp(&cnt[i][k]);
                }
            }
            a.cmp(&b)
        });

        s.into_iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1366](https://leetcode.cn/problems/rank-teams-by-votes/description/) · [LeetCode #1366](https://leetcode.com/problems/rank-teams-by-votes/description/)。
