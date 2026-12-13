# [4086. 覆盖目标区间的最少区间 (Minimum Interval Selection to Cover Target Intervals)](https://leetcode.cn/problems/minimum-interval-selection-to-cover-target-intervals/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-interval-selection-to-cover-target-intervals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-interval-selection-to-cover-target-intervals/description/) | 源码：[JavaScript](./4086%20Minimum%20Interval%20Selection%20to%20Cover%20Target%20Intervals.js) · [Go](./4086%20Minimum%20Interval%20Selection%20to%20Cover%20Target%20Intervals.go) · [Rust](./4086%20Minimum%20Interval%20Selection%20to%20Cover%20Target%20Intervals.rs)

## 题目描述

<p>给你两个二维整数数组 <code>availableIntervals</code> 和 <code>targetIntervals</code>，每个数组都表示一系列 <strong>闭区间</strong>。</p>

<p>从 <code>availableIntervals</code> 中选择一个 <strong>子集</strong>，使得 <code>targetIntervals</code> 中任何区间包含的 <strong>每一个实数点</strong> 都属于至少一个被选中的区间。</p>

<p>目标区间之外的点不需要被覆盖。选中的区间可以相互重叠，也可以延伸到目标区间之外。</p>

<p>返回你需要选择的 <strong>最小</strong> 区间数量。如果无法覆盖所有的目标区间，返回 <code>-1</code>。</p>

<p>数组的 <strong>子集</strong> 是指从该数组中选择的一些元素（可能不选择任何元素）组成的集合。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">availableIntervals = [[1,4],[1,7],[3,9],[5,10],[10,15]], targetIntervals = [[1,3],[2,5],[7,8],[10,13],[11,15],[12,13]]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>目标区间覆盖了 <code>[1, 5]</code>、<code>[7, 8]</code> 和 <code>[10, 15]</code> 的范围。通过从 <code>availableIntervals</code> 中选择 <code>[1, 4]</code>、<code>[3, 9]</code> 和 <code>[10, 15]</code>，可以用三个区间完全覆盖所有的目标区间。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">availableIntervals = [[4,6],[1,4],[2,5]], targetIntervals = [[3,4],[2,5],[6,7]]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>无法从 <code>availableIntervals</code> 中选择区间来覆盖 <code>targetIntervals</code> 中的所有区间。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">availableIntervals = [[1,2],[3,4]], targetIntervals = [[1,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>即使选择所有可用的区间，也会使介于 2 和 3 之间的每一个实数点处于未覆盖状态。例如，2.5 属于目标区间，但不属于任何可用的区间。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= availableIntervals.length, targetIntervals.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>availableIntervals[i].length == targetIntervals[j].length == 2</code></li>
	<li><code>1 &lt;= availableIntervals[i][0] &lt;= availableIntervals[i][1] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= targetIntervals[j][0] &lt;= targetIntervals[j][1] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 两组区间的长度都能到 $5 \times 10^4$，枚举可用区间的子集无法检查每个目标里的全部实数点。坐标上界是 $10^5$，差分可以标出目标的并集，但并集之间的空隙本来就没有覆盖要求。
>
> 目标会重叠，又会被这些空隙隔开。从左到右记下已经覆盖到的位置之后，下一步只取决于下一个必须落在某个选中区间里的点。
>
> 两类区间都按左端点排序后，已覆盖到 $\textit{cur}$ 时，目标 $[l, r]$ 的下一个必达点是 $\max(l, \textit{cur})$。覆盖停在目标内部就从 $\textit{cur}$ 续上； $l$ 更靠右时，中间的开区间不属于任何目标，这些点不必覆盖。左端点不超过该点的可用区间都能包含它，右端最远的一个可以换掉其余选择，后面还需要的区间不会更多。
>
> 必达点只向右移动，可用区间按左端点用一个指针扫过即可。右端没有超过已覆盖位置的区间，补不上目标内部还没盖住的实数点。

将 $\textit{availableIntervals}$ 和 $\textit{targetIntervals}$ 按左端点升序排序。 $\textit{cur}$ 是当前已经覆盖到的最右端点，初始为 $0$。指针 $i$ 从左到右扫描可用区间。

按排序后的顺序处理目标 $[l, r]$。 $\textit{cur} \ge r$ 时该目标已经覆盖完毕。否则令 $\textit{uncover} = \max(l, \textit{cur})$，并在左端点不超过 $\textit{uncover}$ 的可用区间中取右端点的最大值 $\textit{nxt}$。 $\textit{nxt} < \textit{uncover}$ 说明没有可用区间包含这个点； $\textit{nxt} = \textit{cur}$ 说明覆盖不能再向右延伸。两种情况都返回 $-1$。否则选中右端最远的那个区间，令 $\textit{cur} = \textit{nxt}$，答案加 $1$，直到 $\textit{cur} \ge r$。

闭区间只在端点相接时连成一片。前一段的右端点等于下一段的左端点时，中间没有未覆盖的实数。若下一段的左端点至少比前一段的右端点大 $1$，且这段空隙落在某个目标内部，其中的实数点就没有被覆盖，算法返回 $-1$。

每个区间只被指针扫描一次。时间复杂度 $O(n \log n + m \log m)$，空间复杂度 $O(\log n + \log m)$。其中 $n$ 和 $m$ 分别是可用区间和目标区间的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> Both arrays can contain $5 \times 10^4$ intervals, so enumerating subsets cannot check that every real point of every target is covered. Coordinates only go up to $10^5$, and a difference array could mark the union of the targets, but points in the gaps between those pieces have no coverage requirement.
>
> Targets overlap, and the gaps separate them. Once a left-to-right sweep records how far the selected intervals already reach, the next choice depends only on the next real point that must still lie in some selected interval.
>
> After both arrays are sorted by left endpoint, if coverage already reaches $\textit{cur}$, the next required point of target $[l, r]$ is $\max(l, \textit{cur})$. Extend from $\textit{cur}$ when that point lies inside the target. When $l$ is farther right, the open interval between them belongs to no target, so those points do not need to be covered. Every available interval that contains the point has a left endpoint no larger than the point, and the one with the farthest right endpoint can replace any other choice without increasing how many intervals are still needed.
>
> The required point only moves right, so one pointer can scan the available intervals by left endpoint. An interval that does not extend past the covered position cannot fill the real points that remain inside the target.

Sort $\textit{availableIntervals}$ and $\textit{targetIntervals}$ by left endpoint. $\textit{cur}$ is the rightmost point already covered and starts at $0$. Pointer $i$ scans the available intervals from left to right.

Process each target $[l, r]$ in that order. The target is already covered when $\textit{cur} \ge r$. Otherwise set $\textit{uncover} = \max(l, \textit{cur})$, and let $\textit{nxt}$ be the maximum right endpoint among available intervals whose left endpoint is at most $\textit{uncover}$. If $\textit{nxt} < \textit{uncover}$, no available interval contains that point. If $\textit{nxt} = \textit{cur}$, coverage cannot move any farther right. Both cases return $-1$. Otherwise select the interval with that farthest right endpoint, set $\textit{cur} = \textit{nxt}$, and add $1$ to the answer, until $\textit{cur} \ge r$.

Closed intervals form one continuous cover only when they meet at an endpoint. If one selected interval ends where the next begins, no real point between them is missing. If the next left endpoint is at least $1$ larger than the previous right endpoint and that gap lies inside a target, the real points in the gap are uncovered and the search returns $-1$.

Each interval is scanned once. The time complexity is $O(n \log n + m \log m)$ and the space complexity is $O(\log n + \log m)$, where $n$ and $m$ are the numbers of available intervals and target intervals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入可用区间与目标区间集合"]) --> A["两类区间均按左端点升序排序并置 cur = 0、ans = 0"]
    A --> B["遍历目标区间 [l, r]"]
    B --> C{"cur 小于 r?"}
    C -->|"是"| D["令 p = max(l, cur) 并选覆盖 p 的最大右端点 maxR"]
    D --> E{"maxR 大于 cur?"}
    E -->|"是"| F["更新 cur = maxR 且 ans 加 1"]
    F --> C
    E -->|"否"| G(["返回 -1"])
    C -->|"否"| B
    B -->|"全部覆盖"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4086 Minimum Interval Selection to Cover Target Intervals.js](./4086%20Minimum%20Interval%20Selection%20to%20Cover%20Target%20Intervals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-interval-selection-to-cover-target-intervals/description/
 */

/**
 * @param {number[][]} availableIntervals
 * @param {number[][]} targetIntervals
 * @return {number}
 */
function minSelection(availableIntervals, targetIntervals) {
    availableIntervals.sort((a, b)=>a[0] - b[0]);
    targetIntervals.sort((a, b)=>a[0] - b[0]);
    let ans = 0, cur = 0, i = 0;
    for (const [l, r] of targetIntervals){
        while(cur < r){
            const uncover = Math.max(l, cur);
            let nxt = cur;
            while(i < availableIntervals.length && availableIntervals[i][0] <= uncover){
                nxt = Math.max(nxt, availableIntervals[i][1]);
                i++;
            }
            if (nxt < uncover || nxt === cur) {
                return -1;
            }
            cur = nxt;
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[4086 Minimum Interval Selection to Cover Target Intervals.go](./4086%20Minimum%20Interval%20Selection%20to%20Cover%20Target%20Intervals.go)

```go
// @desc see:https://leetcode.com/problems/minimum-interval-selection-to-cover-target-intervals/description/

func minSelection(availableIntervals [][]int, targetIntervals [][]int) int {
	sort.Slice(availableIntervals, func(a, b int) bool { return availableIntervals[a][0] < availableIntervals[b][0] })
	sort.Slice(targetIntervals, func(a, b int) bool { return targetIntervals[a][0] < targetIntervals[b][0] })
	ans, cur, i := 0, 0, 0
	for _, t := range targetIntervals {
		l, r := t[0], t[1]
		for cur < r {
			uncover := max(l, cur)
			nxt := cur
			for i < len(availableIntervals) && availableIntervals[i][0] <= uncover {
				nxt = max(nxt, availableIntervals[i][1])
				i++
			}
			if nxt < uncover || nxt == cur {
				return -1
			}
			cur = nxt
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[4086 Minimum Interval Selection to Cover Target Intervals.rs](./4086%20Minimum%20Interval%20Selection%20to%20Cover%20Target%20Intervals.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-interval-selection-to-cover-target-intervals/description/

impl Solution {
    pub fn min_selection(mut available_intervals: Vec<Vec<i32>>, mut target_intervals: Vec<Vec<i32>>) -> i32 {
        available_intervals.sort_unstable_by_key(|a| a[0]);
        target_intervals.sort_unstable_by_key(|a| a[0]);

        let (mut ans, mut cur, mut i) = (0i32, 0i32, 0usize);
        for t in target_intervals {
            let (l, r) = (t[0], t[1]);
            while cur < r {
                let uncover = l.max(cur);
                let mut nxt = cur;
                while i < available_intervals.len() && available_intervals[i][0] <= uncover {
                    nxt = nxt.max(available_intervals[i][1]);
                    i += 1;
                }
                if nxt < uncover || nxt == cur {
                    return -1;
                }
                cur = nxt;
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4086](https://leetcode.cn/problems/minimum-interval-selection-to-cover-target-intervals/description/) · [LeetCode #4086](https://leetcode.com/problems/minimum-interval-selection-to-cover-target-intervals/description/)。
