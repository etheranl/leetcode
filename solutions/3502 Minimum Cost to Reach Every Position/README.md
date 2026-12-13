# [3502. 到达每个位置的最小费用 (Minimum Cost to Reach Every Position)](https://leetcode.cn/problems/minimum-cost-to-reach-every-position/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-reach-every-position/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-reach-every-position/description/) | 源码：[JavaScript](./3502%20Minimum%20Cost%20to%20Reach%20Every%20Position.js) · [Go](./3502%20Minimum%20Cost%20to%20Reach%20Every%20Position.go) · [Rust](./3502%20Minimum%20Cost%20to%20Reach%20Every%20Position.rs)

## 题目描述

<p data-end="438" data-start="104">给你一个长度为 <code>n</code> 的整数数组 <code data-end="119" data-start="113">cost</code> 。当前你位于位置 <code data-end="166" data-start="163">n</code>（队伍的末尾），队伍中共有 <code data-end="187" data-start="180">n + 1</code> 人，编号从 0 到 <code>n</code> 。</p>

<p data-end="438" data-start="104">你希望在队伍中向前移动，但队伍中每个人都会收取一定的费用才能与你 <strong>交换</strong>位置。与编号 <code data-end="375" data-start="372">i</code> 的人交换位置的费用为 <code data-end="397" data-start="388">cost[i]</code> 。</p>

<p data-end="487" data-start="440">你可以按照以下规则与他人交换位置：</p>

<ul data-end="632" data-start="488">
	<li data-end="572" data-start="488">如果对方在你前面，你 <strong>必须</strong> 支付 <code data-end="546" data-start="537">cost[i]</code> 费用与他们交换位置。</li>
	<li data-end="632" data-start="573">如果对方在你后面，他们可以免费与你交换位置。</li>
</ul>

<p data-end="755" data-start="634">返回一个大小为 <code>n</code> 的数组 <code>answer</code>，其中 <code>answer[i]</code> 表示到达队伍中每个位置 <code>i</code> 所需的 <strong data-end="680" data-start="664">最小</strong> 总费用。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">cost = [5,3,4,1,3,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">[5,3,3,1,1,1]</span></p>

<p><strong>解释:</strong></p>

<p>我们可以通过以下方式到达每个位置：</p>

<ul>
	<li><code>i = 0</code>。可以花费 5 费用与编号 0 的人交换位置。</li>
	<li><span class="example-io"><code>i = 1</code>。可以花费 3 费用与编号 1 的人交换位置。</span></li>
	<li><span class="example-io"><code>i = 2</code>。可以花费 3 费用与编号 1 的人交换位置，然后免费与编号 2 的人交换位置。</span></li>
	<li><span class="example-io"><code>i = 3</code>。可以花费 1 费用与编号 3 的人交换位置。</span></li>
	<li><span class="example-io"><code>i = 4</code>。可以花费 1 费用与编号 3 的人交换位置，然后免费与编号 4 的人交换位置。</span></li>
	<li><span class="example-io"><code>i = 5</code>。可以花费 1 费用与编号 3 的人交换位置，然后免费与编号 5 的人交换位置。</span></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">cost = [1,2,4,6,7]</span></p>

<p><strong>输出:</strong> <span class="example-io">[1,1,1,1,1]</span></p>

<p><strong>解释:</strong></p>

<p>可以花费 1 费用与编号 0 的人交换位置，然后可以免费到达队伍中的任何位置 <code>i</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示</strong></p>

<ul>
	<li><code>1 &lt;= n == cost.length &lt;= 100</code></li>
	<li><code>1 &lt;= cost[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 到达位置 $i$ 既可以支付 $\textit{cost}[i]$ 直接登上，也可以先登上某个 $j < i$ 再无额外费用走到 $i$。因此 $\textit{ans}[i]$ 等于 $\min_{0 \le j \le i} \textit{cost}[j]$。
>
> 从左向右维护前缀最小值即可一次扫出全部答案，无需建图求最短路。

根据题目描述，每个位置 $i$ 的最小费用，就是从 $0$ 到 $i$ 的最小费用。我们可以用一个变量 $mi$ 来记录从 $0$ 到 $i$ 的最小费用。

我们从 $0$ 开始遍历每个位置 $i$，每次更新 $mi$ 为 $\textit{min}(mi, \textit{cost}[i])$，然后将 $mi$ 赋值给答案数组的第 $i$ 个位置。

最后返回答案数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{cost}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> Position $i$ can be reached by paying $\textit{cost}[i]$ or by first boarding some $j < i$ and walking onward at no extra cost. Hence $\textit{ans}[i] = \min_{0 \le j \le i} \textit{cost}[j]$.
>
> A left-to-right prefix minimum fills the entire answer; there is no need to build a shortest-path graph.

According to the problem description, the minimum cost for each position $i$ is the minimum cost from $0$ to $i$. We can use a variable $mi$ to record the minimum cost from $0$ to $i$.

Starting from $0$, we iterate through each position $i$, updating $mi$ as $\textit{min}(mi, \textit{cost}[i])$ at each step, and assign $mi$ to the $i$-th position of the answer array.

Finally, return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{cost}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入费用数组 cost"]) --> A["初始化前缀最小值 mi = cost[0]"]
    A --> B["从左到右遍历位置 i"]
    B --> C["更新 mi = min(mi, cost[i])"]
    C --> D["记录 ans[i] = mi"]
    D --> E{"是否遍历完数组?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最小费用数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3502 Minimum Cost to Reach Every Position.js](./3502%20Minimum%20Cost%20to%20Reach%20Every%20Position.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-reach-every-position/description/
 */

/**
 * @param {number[]} cost
 * @return {number[]}
 */
function minCosts(cost) {
    const n = cost.length;
    const ans = Array(n).fill(0);
    let mi = cost[0];
    for(let i = 0; i < n; ++i){
        mi = Math.min(mi, cost[i]);
        ans[i] = mi;
    }
    return ans;
}
```

### Go

> 源码：[3502 Minimum Cost to Reach Every Position.go](./3502%20Minimum%20Cost%20to%20Reach%20Every%20Position.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-reach-every-position/description/

func minCosts(cost []int) []int {
	n := len(cost)
	ans := make([]int, n)
	mi := cost[0]
	for i, c := range cost {
		mi = min(mi, c)
		ans[i] = mi
	}
	return ans
}
```

### Rust

> 源码：[3502 Minimum Cost to Reach Every Position.rs](./3502%20Minimum%20Cost%20to%20Reach%20Every%20Position.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-reach-every-position/description/

impl Solution {
    pub fn min_costs(cost: Vec<i32>) -> Vec<i32> {
        let mut cost = cost;
        let mut min = i32::MAX;

        for cost in &mut cost {
            if *cost < min {
                min = *cost;
            } else {
                *cost = min;
            }
        }

        cost
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3502](https://leetcode.cn/problems/minimum-cost-to-reach-every-position/description/) · [LeetCode #3502](https://leetcode.com/problems/minimum-cost-to-reach-every-position/description/)。
