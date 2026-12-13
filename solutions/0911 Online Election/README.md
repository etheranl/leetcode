# [911. 在线选举 (Online Election)](https://leetcode.cn/problems/online-election/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/online-election/description/) · [LeetCode 英文题面](https://leetcode.com/problems/online-election/description/) | 源码：[JavaScript](./911%20Online%20Election.js) · [Go](./911%20Online%20Election.go) · [Rust](./911%20Online%20Election.rs)

## 题目描述

<p>给你两个整数数组 <code>persons</code> 和 <code>times</code> 。在选举中，第&nbsp;<code>i</code>&nbsp;张票是在时刻为&nbsp;<code>times[i]</code>&nbsp;时投给候选人 <code>persons[i]</code>&nbsp;的。</p>

<p>对于发生在时刻 <code>t</code> 的每个查询，需要找出在&nbsp;<code>t</code> 时刻在选举中领先的候选人的编号。</p>

<p>在&nbsp;<code>t</code> 时刻投出的选票也将被计入我们的查询之中。在平局的情况下，最近获得投票的候选人将会获胜。</p>

<p>实现 <code>TopVotedCandidate</code> 类：</p>

<ul>
	<li><code>TopVotedCandidate(int[] persons, int[] times)</code> 使用&nbsp;<code>persons</code> 和 <code>times</code> 数组初始化对象。</li>
	<li><code>int q(int t)</code> 根据前面描述的规则，返回在时刻 <code>t</code> 在选举中领先的候选人的编号。</li>
</ul>
&nbsp;

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["TopVotedCandidate", "q", "q", "q", "q", "q", "q"]
[[[0, 1, 1, 0, 0, 1, 0], [0, 5, 10, 15, 20, 25, 30]], [3], [12], [25], [15], [24], [8]]
<strong>输出：</strong>
[null, 0, 1, 1, 0, 0, 1]

<strong>解释：</strong>
TopVotedCandidate topVotedCandidate = new TopVotedCandidate([0, 1, 1, 0, 0, 1, 0], [0, 5, 10, 15, 20, 25, 30]);
topVotedCandidate.q(3); // 返回 0 ，在时刻 3 ，票数分布为 [0] ，编号为 0 的候选人领先。
topVotedCandidate.q(12); // 返回 1 ，在时刻 12 ，票数分布为 [0,1,1] ，编号为 1 的候选人领先。
topVotedCandidate.q(25); // 返回 1 ，在时刻 25 ，票数分布为 [0,1,1,0,0,1] ，编号为 1 的候选人领先。（在平局的情况下，1 是最近获得投票的候选人）。
topVotedCandidate.q(15); // 返回 0
topVotedCandidate.q(24); // 返回 0
topVotedCandidate.q(8); // 返回 1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= persons.length &lt;= 5000</code></li>
	<li><code>times.length == persons.length</code></li>
	<li><code>0 &lt;= persons[i] &lt; persons.length</code></li>
	<li><code>0 &lt;= times[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>times</code> 是一个严格递增的有序数组</li>
	<li><code>times[0] &lt;= t &lt;= 10<sup>9</sup></code></li>
	<li>每个测试用例最多调用 <code>10<sup>4</sup></code> 次 <code>q</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 查询时刻 $t$ 的领先者，票数随投票变化。每次从前往后扫到 $t$ 为线性，查询次数较多时偏慢。 $\textit{times}$ 严格递增，可预处理每个投票时刻的胜者：平票时取最近投票人。
>
> 查询时二分找到 $\le t$ 的最后一次投票，直接返回该时刻记录的胜者。

我们可以在初始化时，记录每个时刻的胜者，然后在查询时，使用二分查找找到小于等于 $t$ 的最大时刻，返回该时刻的胜者。

初始化时，我们使用一个计数器 $\textit{cnt}$ 记录每个候选人的票数，用一个变量 $\textit{cur}$ 记录当前领先的候选人。然后遍历每个时刻，更新 $\textit{cnt}$ 和 $\textit{cur}$，并记录每个时刻的胜者。

查询时，我们使用二分查找找到小于等于 $t$ 的最大时刻，返回该时刻的胜者。

时间复杂度方面，初始化时，我们需要 $O(n)$ 的时间，查询时，我们需要 $O(\log n)$ 的时间。空间复杂度为 $O(n)$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Each query asks who is leading at time $t$. Scanning the votes up to $t$ is linear and too slow over many queries. $\textit{times}$ is strictly increasing, so we can precompute the winner after every vote, breaking ties in favor of the most recent person.
>
> A query binary-searches the last vote at time $\le t$ and returns the stored winner.

We can record the winner at each moment during initialization, and then use binary search to find the largest moment less than or equal to $t$ during the query, and return the winner at that moment.

During initialization, we use a counter $\textit{cnt}$ to record the votes of each candidate, and a variable $\textit{cur}$ to record the current leading candidate. Then we traverse each moment, update $\textit{cnt}$ and $\textit{cur}$, and record the winner at each moment.

During the query, we use binary search to find the largest moment less than or equal to $t$, and return the winner at that moment.

In terms of time complexity, during initialization, we need $O(n)$ time, and during the query, we need $O(\log n)$ time. The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["构造 TopVotedCandidate"]) --> A["遍历投票统计票数 cnt"]
    A --> B{"cnt[p] ≥ 最高票?"}
    B -->|"是"| C["更新 cur = p 并记录 wins[i]"]
    B -->|"否"| D["保持 cur 并记录 wins[i]"]
    C --> E(["q(t): 二分找 times[i] ≤ t 最大下标"])
    D --> E
    E --> Z(["返回 wins[i]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[911 Online Election.js](./911%20Online%20Election.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/online-election/description/
 */

/**
 * @param {number[]} persons
 * @param {number[]} times
 */
class TopVotedCandidate {
    times;
    wins;
    constructor(persons, times){
        const n = persons.length;
        this.times = times;
        this.wins = new Array(n).fill(0);
        const cnt = new Array(n).fill(0);
        let cur = 0;
        for(let i = 0; i < n; ++i){
            const p = persons[i];
            cnt[p]++;
            if (cnt[cur] <= cnt[p]) {
                cur = p;
            }
            this.wins[i] = cur;
        }
    }
    q(t) {
        const search = (t)=>{
            let l = 0, r = this.times.length;
            while(l < r){
                const mid = l + r >> 1;
                if (this.times[mid] > t) {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            return l;
        };
        const i = search(t) - 1;
        return this.wins[i];
    }
}
```

### Go

> 源码：[911 Online Election.go](./911%20Online%20Election.go)

```go
// @desc see:https://leetcode.com/problems/online-election/description/

type TopVotedCandidate struct {
	times []int
	wins  []int
}

func Constructor(persons []int, times []int) TopVotedCandidate {
	n := len(persons)
	wins := make([]int, n)
	cnt := make([]int, n)
	cur := 0
	for i, p := range persons {
		cnt[p]++
		if cnt[cur] <= cnt[p] {
			cur = p
		}
		wins[i] = cur
	}
	return TopVotedCandidate{times, wins}
}

func (this *TopVotedCandidate) Q(t int) int {
	i := sort.SearchInts(this.times, t+1) - 1
	return this.wins[i]
}

/**
 * Your TopVotedCandidate object will be instantiated and called as such:
 * obj := Constructor(persons, times);
 * param_1 := obj.Q(t);
 */
```

### Rust

> 源码：[911 Online Election.rs](./911%20Online%20Election.rs)

```rust
// @desc see:https://leetcode.com/problems/online-election/description/

pub struct TopVotedCandidate {
    leads: Vec<(u32, i32)>,
}

impl TopVotedCandidate {
    fn new(persons: Vec<i32>, times: Vec<i32>) -> Self {
        let n = persons.len();
        let mut iter = times.into_iter().map(i32::cast_unsigned).zip(persons);
        let mut leads = Vec::with_capacity(n);
        let mut counts = vec![0_u32; n];
        let (first_time, first_person) = iter.next().unwrap();
        let mut max_count = 1;
        let mut max_person = first_person;

        counts[first_person.cast_unsigned() as usize] = 1;
        leads.push((first_time, first_person));

        for (time, person) in iter {
            let count = &mut counts[person.cast_unsigned() as usize];

            *count += 1;

            if *count >= max_count {
                max_count = *count;

                if person != max_person {
                    max_person = person;
                    leads.push((time, person));
                }
            }
        }

        Self { leads }
    }

    fn q(&self, t: i32) -> i32 {
        let i = self
            .leads
            .binary_search_by_key(&t.cast_unsigned(), |&(time, _)| time)
            .unwrap_or_else(|i| i - 1);

        self.leads[i].1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #911](https://leetcode.cn/problems/online-election/description/) · [LeetCode #911](https://leetcode.com/problems/online-election/description/)。
