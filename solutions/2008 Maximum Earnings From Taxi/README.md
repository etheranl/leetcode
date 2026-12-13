# [2008. 出租车的最大盈利 (Maximum Earnings From Taxi)](https://leetcode.cn/problems/maximum-earnings-from-taxi/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-earnings-from-taxi/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-earnings-from-taxi/description/) | 源码：[JavaScript](./2008%20Maximum%20Earnings%20From%20Taxi.js) · [Go](./2008%20Maximum%20Earnings%20From%20Taxi.go) · [Rust](./2008%20Maximum%20Earnings%20From%20Taxi.rs)

## 题目描述

<p>你驾驶出租车行驶在一条有 <code>n</code>&nbsp;个地点的路上。这 <code>n</code>&nbsp;个地点从近到远编号为&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code>&nbsp;，你想要从 <code>1</code>&nbsp;开到 <code>n</code>&nbsp;，通过接乘客订单盈利。你只能沿着编号递增的方向前进，不能改变方向。</p>

<p>乘客信息用一个下标从 <strong>0</strong>&nbsp;开始的二维数组&nbsp;<code>rides</code>&nbsp;表示，其中&nbsp;<code>rides[i] = [start<sub>i</sub>, end<sub>i</sub>, tip<sub>i</sub>]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;位乘客需要从地点&nbsp;<code>start<sub>i</sub></code>&nbsp;前往&nbsp;<code>end<sub>i</sub></code>&nbsp;，愿意支付&nbsp;<code>tip<sub>i</sub></code>&nbsp;元的小费。</p>

<p><strong>每一位</strong> 你选择接单的乘客&nbsp;<code>i</code>&nbsp;，你可以 <strong>盈利</strong>&nbsp;<code>end<sub>i</sub> - start<sub>i</sub> + tip<sub>i</sub></code>&nbsp;元。你同时&nbsp;<strong>最多</strong>&nbsp;只能接一个订单。</p>

<p>给你 <code>n</code>&nbsp;和 <code>rides</code>&nbsp;，请你返回在最优接单方案下，你能盈利&nbsp;<strong>最多</strong>&nbsp;多少元。</p>

<p><strong>注意：</strong>你可以在一个地点放下一位乘客，并在同一个地点接上另一位乘客。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>n = 5, rides = [<em><strong>[2,5,4]</strong></em>,[1,5,1]]
<b>输出：</b>7
<b>解释：</b>我们可以接乘客 0 的订单，获得 5 - 2 + 4 = 7 元。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>n = 20, rides = [[1,6,1],<strong><em>[3,10,2]</em></strong>,<em><strong>[10,12,3]</strong></em>,[11,12,2],[12,15,2],<strong><em>[13,18,1]</em></strong>]
<b>输出：</b>20
<b>解释：</b>我们可以接以下乘客的订单：
- 将乘客 1 从地点 3 送往地点 10 ，获得 10 - 3 + 2 = 9 元。
- 将乘客 2 从地点 10 送往地点 12 ，获得 12 - 10 + 3 = 5 元。
- 将乘客 5 从地点 13 送往地点 18 ，获得 18 - 13 + 1 = 6 元。
我们总共获得 9 + 5 + 6 = 20 元。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= rides.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>rides[i].length == 3</code></li>
	<li><code>1 &lt;= start<sub>i</sub> &lt; end<sub>i</sub> &lt;= n</code></li>
	<li><code>1 &lt;= tip<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索 + 二分查找

> **思考**
>
> 乘客按起点排序后，第 $i$ 单只与「起点 $\ge \textit{end}_i$」的后续乘客相容。 $m \le 3 \times 10^4$，枚举子集不可行；状态只需「从第 $i$ 单开始的最大收益」。
>
> 不接则转移到 $i+1$，接则二分找到第一个 $\textit{start} \ge \textit{end}_i$ 的下标 $j$，收益为路程加小费再加 $\textit{dfs}(j)$。
>
> 记忆化后每个 $i$ 计算一次，总时间 $O(m \log m)$。

我们先将 $\textit{rides}$ 按照 $\textit{start}$ 从小到大排序，然后设计一个函数 $\textit{dfs}(i)$，表示从第 $i$ 个乘客开始接单，最多能获得的小费。答案即为 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的计算过程如下：

对于第 $i$ 个乘客，我们可以选择接单，也可以选择不接单。如果不接单，那么最多能获得的小费为 $\textit{dfs}(i + 1)$；如果接单，那么我们可以通过二分查找，找到在第 $i$ 个乘客下车地点之后遇到的第一个乘客，记为 $j$，那么最多能获得的小费为 $\textit{dfs}(j) + \textit{end}_i - \textit{start}_i + \textit{tip}_i$。取两者的较大值即可。即：

$$
\textit{dfs}(i) = \max(\textit{dfs}(i + 1), \textit{dfs}(j) + \textit{end}_i - \textit{start}_i + \textit{tip}_i)
$$

其中 $j$ 是满足 $\textit{start}_j \ge \textit{end}_i$ 的最小的下标，可以通过二分查找得到。

此过程中，我们可以使用记忆化搜索，将每个状态的答案保存下来，避免重复计算。

时间复杂度 $O(m \log m)$，空间复杂度 $O(m)$。其中 $m$ 为 $\textit{rides}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search + Binary Search

> **Thinking**
>
> After sorting rides by start, ride $i$ only combines with later rides whose start is $\ge \textit{end}_i$. Subsets are infeasible for $m \le 3 \times 10^4$; the state is the best profit from index $i$.
>
> Skip goes to $i+1$; take binary-searches the first start $\ge \textit{end}_i$ as $j$ and adds distance, tip, and $\textit{dfs}(j)$.
>
> Memoization evaluates each $i$ once in $O(m \log m)$.

First, we sort $\textit{rides}$ in ascending order by $\textit{start}$. Then we design a function $\textit{dfs}(i)$, which represents the maximum tip that can be obtained from accepting orders starting from the $i$-th passenger. The answer is $\textit{dfs}(0)$.

The calculation process of the function $\textit{dfs}(i)$ is as follows:

For the $i$-th passenger, we can choose to accept or not to accept the order. If we don't accept the order, the maximum tip that can be obtained is $\textit{dfs}(i + 1)$. If we accept the order, we can use binary search to find the first passenger encountered after the drop-off point of the $i$-th passenger, denoted as $j$. The maximum tip that can be obtained is $\textit{dfs}(j) + \textit{end}_i - \textit{start}_i + \textit{tip}_i$. Take the larger of the two. That is:

$$
\textit{dfs}(i) = \max(\textit{dfs}(i + 1), \textit{dfs}(j) + \textit{end}_i - \textit{start}_i + \textit{tip}_i)
$$

Where $j$ is the smallest index that satisfies $\textit{start}_j \ge \textit{end}_i$, which can be obtained by binary search.

In this process, we can use memoization search to save the answer of each state to avoid repeated calculations.

The time complexity is $O(m \log m)$, and the space complexity is $O(m)$, where $m$ is the length of $\textit{rides}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 rides"]) --> A["按起点 start 升序排序 rides，初始化记忆数组 f"]
    A --> B["调用记忆化搜索 dfs(i)（从第 i 单起）"]
    B --> C{"i ≥ m 或 f[i] 已缓存?"}
    C -->|"是"| D(["返回 0 或缓存值 f[i]"])
    C -->|"否"| E["分枝一：不接第 i 单，递归计算 dfs(i + 1)"]
    C -->|"否"| F["分枝二：二分查找起点 ≥ end_i 的下一单 j"]
    E --> G["取两分枝最大值并存入 f[i]"]
    F --> G
    G --> Z(["最终返回 dfs(0) 作为最大盈利"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2008 Maximum Earnings From Taxi.js](./2008%20Maximum%20Earnings%20From%20Taxi.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-earnings-from-taxi/description/
 */

/**
 * @param {number} n
 * @param {number[][]} rides
 * @return {number}
 */
function maxTaxiEarnings(n, rides) {
    rides.sort((a, b)=>a[0] - b[0]);
    const m = rides.length;
    const f = Array(m).fill(-1);
    const search = (x, l)=>{
        let r = m;
        while(l < r){
            const mid = l + r >> 1;
            if (rides[mid][0] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const dfs = (i)=>{
        if (i >= m) {
            return 0;
        }
        if (f[i] === -1) {
            const [st, ed, tip] = rides[i];
            const j = search(ed, i + 1);
            f[i] = Math.max(dfs(i + 1), dfs(j) + ed - st + tip);
        }
        return f[i];
    };
    return dfs(0);
}
```

### Go

> 源码：[2008 Maximum Earnings From Taxi.go](./2008%20Maximum%20Earnings%20From%20Taxi.go)

```go
// @desc see:https://leetcode.com/problems/maximum-earnings-from-taxi/description/

func maxTaxiEarnings(n int, rides [][]int) int64 {
	sort.Slice(rides, func(i, j int) bool { return rides[i][0] < rides[j][0] })
	m := len(rides)
	f := make([]int64, m)
	var dfs func(int) int64
	dfs = func(i int) int64 {
		if i >= m {
			return 0
		}
		if f[i] == 0 {
			st, ed, tip := rides[i][0], rides[i][1], rides[i][2]
			j := sort.Search(m, func(j int) bool { return rides[j][0] >= ed })
			f[i] = max(dfs(i+1), int64(ed-st+tip)+dfs(j))
		}
		return f[i]
	}
	return dfs(0)
}
```

### Rust

> 源码：[2008 Maximum Earnings From Taxi.rs](./2008%20Maximum%20Earnings%20From%20Taxi.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-earnings-from-taxi/description/

impl Solution {
    pub fn max_taxi_earnings(n: i32, rides: Vec<Vec<i32>>) -> i64 {
        let n = n.cast_unsigned() as usize;

        let mut rides = rides
            .into_iter()
            .map(|ride| {
                let [start, end, tip] = ride.try_into().ok().unwrap();

                (end.cast_unsigned() - 1, start.cast_unsigned() - 1, tip.cast_unsigned())
            })
            .collect::<Vec<_>>();

        rides.sort_unstable_by_key(|&(end, _, _)| end);

        let mut cache = vec![0_u64; n].into_boxed_slice();
        let mut prev_position = 0;
        let mut prev_earning = 0_u64;

        for (end, start, tip) in rides {
            if end != prev_position {
                cache[prev_position as usize..end as usize].fill(prev_earning);
            }

            prev_earning = prev_earning.max(cache[start as usize] + u64::from(end - start + tip));
            prev_position = end;
        }

        prev_earning as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2008](https://leetcode.cn/problems/maximum-earnings-from-taxi/description/) · [LeetCode #2008](https://leetcode.com/problems/maximum-earnings-from-taxi/description/)。
