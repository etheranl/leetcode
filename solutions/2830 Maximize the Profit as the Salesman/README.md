# [2830. 销售利润最大化 (Maximize the Profit as the Salesman)](https://leetcode.cn/problems/maximize-the-profit-as-the-salesman/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-the-profit-as-the-salesman/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-the-profit-as-the-salesman/description/) | 源码：[JavaScript](./2830%20Maximize%20the%20Profit%20as%20the%20Salesman.js) · [Go](./2830%20Maximize%20the%20Profit%20as%20the%20Salesman.go) · [Rust](./2830%20Maximize%20the%20Profit%20as%20the%20Salesman.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 表示数轴上的房屋数量，编号从 <code>0</code> 到 <code>n - 1</code> 。</p>

<p>另给你一个二维整数数组 <code>offers</code> ，其中 <code>offers[i] = [start<sub>i</sub>, end<sub>i</sub>, gold<sub>i</sub>]</code> 表示第 <code>i</code> 个买家想要以 <code>gold<sub>i</sub></code> 枚金币的价格购买从 <code>start<sub>i</sub></code> 到 <code>end<sub>i</sub></code> 的所有房屋。</p>

<p>作为一名销售，你需要有策略地选择并销售房屋使自己的收入最大化。</p>

<p>返回你可以赚取的金币的最大数目。</p>

<p><strong>注意</strong> 同一所房屋不能卖给不同的买家，并且允许保留一些房屋不进行出售。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 5, offers = [[0,0,1],[0,2,2],[1,3,2]]
<strong>输出：</strong>3
<strong>解释：</strong>
有 5 所房屋，编号从 0 到 4 ，共有 3 个购买要约。
将位于 [0,0] 范围内的房屋以 1 金币的价格出售给第 1 位买家，并将位于 [1,3] 范围内的房屋以 2 金币的价格出售给第 3 位买家。
可以证明我们最多只能获得 3 枚金币。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 5, offers = [[0,0,1],[0,2,10],[1,3,2]]
<strong>输出：</strong>10
<strong>解释：</strong>有 5 所房屋，编号从 0 到 4 ，共有 3 个购买要约。
将位于 [0,2] 范围内的房屋以 10 金币的价格出售给第 2 位买家。
可以证明我们最多只能获得 10 枚金币。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= offers.length &lt;= 10<sup>5</sup></code></li>
	<li><code>offers[i].length == 3</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>1 &lt;= gold<sub>i</sub> &lt;= 10<sup>3</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找 + 动态规划

> **思考**
>
> 房屋不能重叠出售，要约之间存在先后约束。按结束位置排序后， $f[i]$ 表示前 $i$ 个要约的最大收益：不选第 $i$ 个则继承 $f[i-1]$，选则需找到最后一个结束位置不超过其起点的要约。结束位置单调，故该前驱可用二分在 $O(\log n)$ 内定位。

我们将所有的购买要约按照 $\textit{end}$ 从小到大排序，然后使用动态规划求解。

定义 $f[i]$ 表示前 $i$ 个购买要约中，我们可以获得的最大金币数。答案即为 $f[n]$。

对于 $f[i]$，我们可以选择不卖出第 $i$ 个购买要约，此时 $f[i] = f[i - 1]$；也可以选择卖出第 $i$ 个购买要约，此时 $f[i] = f[j] + \textit{gold}_i$，其中 $j$ 是满足 $\textit{end}_j \leq \textit{start}_i$ 的最大下标。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是购买要约的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search + Dynamic Programming

> **Thinking**
>
> Offers cannot overlap, so they form a chain of precedence. After sorting by end position, $f[i]$ is the best profit among the first $i$ offers: skip the $i$-th, or take it plus the last offer whose end is at most its start. Ends are monotone, so that predecessor is a binary search.

We sort all the purchase offers by $\textit{end}$ in ascending order, and then use dynamic programming to solve the problem.

Define $f[i]$ to represent the maximum amount of gold we can get from the first $i$ purchase offers. The answer is $f[n]$.

For $f[i]$, we can choose not to sell the $i$th purchase offer, in which case $f[i] = f[i - 1]$; or we can choose to sell the $i$th purchase offer, in which case $f[i] = f[j] + \textit{gold}_i$, where $j$ is the largest index that satisfies $\textit{end}_j \leq \textit{start}_i$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of purchase offers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 offers"]) --> A["将 offers 按结束位置 end 升序排序"]
    A --> B["初始化 DP 数组 f[0..m] 为 0"]
    B --> C["遍历第 i 个要约 [start, end, gold]"]
    C --> D["二分查找最后一个结束位置 小于 start 的要约 j"]
    D --> E["转移 f[i] = max(f[i-1], f[j] + gold)"]
    E --> C
    C -->|"遍历结束"| Z(["返回 f[m]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2830 Maximize the Profit as the Salesman.js](./2830%20Maximize%20the%20Profit%20as%20the%20Salesman.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-the-profit-as-the-salesman/description/
 */

/**
 * @param {number} n
 * @param {number[][]} offers
 * @return {number}
 */
function maximizeTheProfit(n, offers) {
    offers.sort((a, b)=>a[1] - b[1]);
    n = offers.length;
    const f = Array(n + 1).fill(0);
    const g = offers.map((x)=>x[1]);
    const search = (x)=>{
        let l = 0;
        let r = n;
        while(l < r){
            const mid = l + r >> 1;
            if (g[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    for(let i = 1; i <= n; ++i){
        const j = search(offers[i - 1][0]);
        f[i] = Math.max(f[i - 1], f[j] + offers[i - 1][2]);
    }
    return f[n];
}
```

### Go

> 源码：[2830 Maximize the Profit as the Salesman.go](./2830%20Maximize%20the%20Profit%20as%20the%20Salesman.go)

```go
// @desc see:https://leetcode.com/problems/maximize-the-profit-as-the-salesman/description/

func maximizeTheProfit(n int, offers [][]int) int {
	sort.Slice(offers, func(i, j int) bool { return offers[i][1] < offers[j][1] })
	n = len(offers)
	f := make([]int, n+1)
	g := []int{}
	for _, o := range offers {
		g = append(g, o[1])
	}
	for i := 1; i <= n; i++ {
		j := sort.SearchInts(g, offers[i-1][0])
		f[i] = max(f[i-1], f[j]+offers[i-1][2])
	}
	return f[n]
}
```

### Rust

> 源码：[2830 Maximize the Profit as the Salesman.rs](./2830%20Maximize%20the%20Profit%20as%20the%20Salesman.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-the-profit-as-the-salesman/description/

impl Solution {
    pub fn maximize_the_profit(n: i32, offers: Vec<Vec<i32>>) -> i32 {
        let mut offers = offers
            .into_iter()
            .map(|offer| <(_, _, _)>::from(<[_; 3]>::try_from(offer).unwrap().map(i32::cast_unsigned)))
            .collect::<Box<_>>();

        offers.sort_unstable_by_key(|offer| offer.1);

        let mut cache = vec![0_u32; n.cast_unsigned() as usize].into_boxed_slice();
        let mut processed = 0;
        let mut prev = 0;

        for (start, end, gold) in offers {
            let start = start as usize;
            let end = end as usize;

            cache[processed..=end].fill(prev);

            let candidate = cache.get((start).wrapping_sub(1)).copied().unwrap_or(0) + gold;
            let target = &mut cache[end];

            *target = (*target).max(candidate);
            processed = end + 1;
            prev = *target;
        }

        prev as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2830](https://leetcode.cn/problems/maximize-the-profit-as-the-salesman/description/) · [LeetCode #2830](https://leetcode.com/problems/maximize-the-profit-as-the-salesman/description/)。
