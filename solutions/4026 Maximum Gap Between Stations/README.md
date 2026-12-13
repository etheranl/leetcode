# [4026. 工位的最大间隔 (Maximum Gap Between Stations)](https://leetcode.cn/problems/maximum-gap-between-stations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-gap-between-stations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-gap-between-stations/description/) | 源码：[JavaScript](./4026%20Maximum%20Gap%20Between%20Stations.js) · [Go](./4026%20Maximum%20Gap%20Between%20Stations.go) · [Rust](./4026%20Maximum%20Gap%20Between%20Stations.rs)

## 题目描述

<p>给你两个长度分别为 <code>n</code> 和 <code>m</code> 的字符串 <code>skill</code> 和 <code>station</code>。</p>

<p><code>skill[i]</code> 表示工人 <code>i</code> 的技能，<code>station[j]</code> 表示工位 <code>j</code> 所支持的技能。</p>

<p>你必须将<strong>每一名</strong>工人分配到一个<strong>互不相同</strong>的工位。令 <code>j<sub>i</sub></code> 表示分配给工人 <code>i</code> 的工位下标。有效的分配方案必须满足：</p>

<ul>
	<li>对于每个 <code>0 &lt;= i &lt; n</code>，都有 <code>station[j<sub>i</sub>] == skill[i]</code>。</li>
	<li>按照工人的顺序，分配的工位下标必须<strong>严格</strong>递增，即 <code>j<sub>0</sub> &lt; j<sub>1</sub> &lt; ... &lt; j<sub>n - 1</sub></code>。</li>
</ul>

<p>分配方案的<strong>间隔</strong>是分配给两名<strong>相邻</strong>工人的工位下标之间的<strong>最大差值</strong>。换句话说，它等于所有 <code>1 &lt;= i &lt; n</code> 中 <code>j<sub>i</sub> - j<sub>i - 1</sub></code> 的最大值。</p>

<p>如果只有一名工人，则间隔为 0。</p>

<p>返回所有有效分配方案中可能得到的<strong>最大</strong>间隔。题目保证<strong>至少</strong>存在一种有效的分配方案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">skill = "aa", station = "aaaa"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>必须将两名工人分配到两个不同的 <code>'a'</code> 工位。</li>
	<li>将他们分配到工位 <code>[0, 3]</code>，得到的间隔为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">skill = "xyz", station = "xyzz"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将工人 0 分配到工位 <code>j = 0</code>，将工人 1 分配到工位 <code>j = 1</code>。</li>
	<li>为了最大化间隔，将工人 2 分配到工位 <code>j = 3</code>。</li>
	<li>由此得到分配方案 <code>[0, 1, 3]</code>，相邻工位下标的差值为 <code>[1, 2]</code>，因此间隔为 2。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">skill = "cbc", station = "cbcdbc"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将工人 0 分配到工位 <code>j = 0</code>，将工人 1 分配到工位 <code>j = 1</code>。</li>
	<li>为了最大化间隔，将工人 2 分配到工位 <code>j = 5</code>。</li>
	<li>由此得到分配方案 <code>[0, 1, 5]</code>，相邻工位下标的差值为 <code>[1, 4]</code>，因此间隔为 4。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>skill.length == n</code></li>
	<li><code>station.length == m</code></li>
	<li><code>1 &lt;= n &lt;= m &lt;= 10<sup>5</sup></code></li>
	<li><code>skill</code> 和 <code>station</code> 仅由小写英文字母组成。</li>
	<li>题目保证所有工人都存在一种有效的分配方案。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 最大间隔只可能出现在某对相邻工人之间。要拉大 $(i,i+1)$，左侧工人应尽量靠左、右侧尽量靠右，且技能必须与工位匹配。
>
> 从右向左预处理每人在「更右侧工人已占更右工位」时能分到的最右匹配位置，再从左向右把当前工人放到最左匹配工位，用二者之差更新答案。
>
> 只有一名工人时不存在间隔，答案为 $0$。

最大间隔一定出现在某对相邻工人 $(i, i+1)$ 之间。要最大化这一对的间隔，应让工人 $0, 1, \ldots, i$ 尽量靠左分配，工人 $i+1, \ldots, n-1$ 尽量靠右分配。

因此，我们从右往左贪心，预处理 $\textit{suf}[i]$：在工人 $i+1, \ldots, n-1$ 占据更靠右工位的前提下，工人 $i$ 能分配到的最右工位。然后从左往右贪心，将工人 $i$ 分配到当前最左的匹配工位 $\textit{pre}$，用 $\textit{suf}[i+1] - \textit{pre}$ 更新答案。

对所有相邻对取最大值即可。若只有一名工人，答案为 $0$。

时间复杂度 $O(n + m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是字符串 $\textit{skill}$ 和 $\textit{station}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> The maximum gap can only lie between some adjacent pair of workers. To widen $(i,i+1)$, workers $0..i$ should take the leftmost feasible stations and workers $i+1..n-1$ the rightmost, subject to skill matching.
>
> A right-to-left pass stores the rightmost station worker $i$ can take once later workers have claimed righter stations; a left-to-right pass then seats worker $i$ at the leftmost match and updates the answer by the difference.
>
> A single worker has no gap, so the answer is $0$.

The maximum gap must occur between some pair of consecutive workers $(i, i+1)$. To maximize this pair's gap, workers $0, 1, \ldots, i$ should be assigned as far left as possible, and workers $i+1, \ldots, n-1$ as far right as possible.

Thus, we scan from right to left and precompute $\textit{suf}[i]$: the rightmost station worker $i$ can take, assuming workers $i+1, \ldots, n-1$ occupy even righter stations. Then we scan from left to right, assign worker $i$ to the current leftmost matching station $\textit{pre}$, and update the answer with $\textit{suf}[i+1] - \textit{pre}$.

We take the maximum over all consecutive pairs. If there is only one worker, the answer is $0$.

The time complexity is $O(n + m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of $\textit{skill}$ and $\textit{station}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入技能串 skill 与工位串 station"]) --> A["从右向左贪心匹配得各工人最右工位 suf[i]"]
    A --> B["从左向右逐个寻找当前工人的最左工位 pre"]
    B --> C["计算相邻工人间距 suf[i+1] - pre"]
    C --> D["用当前间距更新全局最大间隔 ans"]
    D --> E{"是否处理完前 n-1 名工人?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最大工位间隔 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4026 Maximum Gap Between Stations.js](./4026%20Maximum%20Gap%20Between%20Stations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-gap-between-stations/description/
 */

/**
 * @param {string} skill
 * @param {string} station
 * @return {number}
 */
function maximumGap(skill, station) {
    const n = skill.length;
    const m = station.length;
    const suf = Array(n).fill(0);
    let j = m - 1;
    for(let i = n - 1; i > 0; i--){
        while(station[j] !== skill[i]){
            j--;
        }
        suf[i] = j;
        j--;
    }
    let ans = 0;
    let pre = 0;
    for(let i = 0; i < n - 1; i++){
        while(station[pre] !== skill[i]){
            pre++;
        }
        ans = Math.max(ans, suf[i + 1] - pre);
        pre++;
    }
    return ans;
}
```

### Go

> 源码：[4026 Maximum Gap Between Stations.go](./4026%20Maximum%20Gap%20Between%20Stations.go)

```go
// @desc see:https://leetcode.com/problems/maximum-gap-between-stations/description/

func maximumGap(skill string, station string) int {
	n, m := len(skill), len(station)

	suf := make([]int, n)
	j := m - 1

	for i := n - 1; i > 0; i-- {
		for station[j] != skill[i] {
			j--
		}

		suf[i] = j
		j--
	}

	ans := 0
	pre := 0

	for i := 0; i < n-1; i++ {
		for station[pre] != skill[i] {
			pre++
		}

		ans = max(ans, suf[i+1]-pre)

		pre++
	}

	return ans
}
```

### Rust

> 源码：[4026 Maximum Gap Between Stations.rs](./4026%20Maximum%20Gap%20Between%20Stations.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-gap-between-stations/description/

impl Solution {
    pub fn maximum_gap(skill: String, station: String) -> i32 {
        let skill = skill.as_bytes();
        let station = station.as_bytes();
        let n = skill.len();
        let m = station.len();

        let mut suf = vec![0usize; n];
        let mut j = m - 1;
        for i in (1..n).rev() {
            while station[j] != skill[i] {
                j -= 1;
            }
            suf[i] = j;
            j = j.saturating_sub(1);
        }

        let mut ans = 0usize;
        let mut pre = 0usize;
        for i in 0..n - 1 {
            while station[pre] != skill[i] {
                pre += 1;
            }
            ans = ans.max(suf[i + 1] - pre);
            pre += 1;
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4026](https://leetcode.cn/problems/maximum-gap-between-stations/description/) · [LeetCode #4026](https://leetcode.com/problems/maximum-gap-between-stations/description/)。
