# [2285. 道路的最大总重要性 (Maximum Total Importance of Roads)](https://leetcode.cn/problems/maximum-total-importance-of-roads/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`图`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-importance-of-roads/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-importance-of-roads/description/) | 源码：[JavaScript](./2285%20Maximum%20Total%20Importance%20of%20Roads.js) · [Go](./2285%20Maximum%20Total%20Importance%20of%20Roads.go) · [Rust](./2285%20Maximum%20Total%20Importance%20of%20Roads.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;，表示一个国家里的城市数目。城市编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。</p>

<p>给你一个二维整数数组&nbsp;<code>roads</code>&nbsp;，其中&nbsp;<code>roads[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示城市&nbsp;<code>a<sub>i</sub></code>&nbsp;和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条&nbsp;<strong>双向</strong>&nbsp;道路。</p>

<p>你需要给每个城市安排一个从 <code>1</code>&nbsp;到 <code>n</code>&nbsp;之间的整数值，且每个值只能被使用 <strong>一次</strong>&nbsp;。道路的 <strong>重要性</strong>&nbsp;定义为这条道路连接的两座城市数值 <strong>之和</strong>&nbsp;。</p>

<p>请你返回在最优安排下，<strong>所有道路重要性</strong> 之和 <strong>最大</strong>&nbsp;为多少。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1drawio.png" style="width: 290px; height: 215px;"></p>

<pre><b>输入：</b>n = 5, roads = [[0,1],[1,2],[2,3],[0,2],[1,3],[2,4]]
<b>输出：</b>43
<b>解释：</b>上图展示了国家图和每个城市被安排的值 [2,4,5,3,1] 。
- 道路 (0,1) 重要性为 2 + 4 = 6 。
- 道路 (1,2) 重要性为 4 + 5 = 9 。
- 道路 (2,3) 重要性为 5 + 3 = 8 。
- 道路 (0,2) 重要性为 2 + 5 = 7 。
- 道路 (1,3) 重要性为 4 + 3 = 7 。
- 道路 (2,4) 重要性为 5 + 1 = 6 。
所有道路重要性之和为 6 + 9 + 8 + 7 + 7 + 6 = 43 。
可以证明，重要性之和不可能超过 43 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2drawio.png" style="width: 281px; height: 151px;"></p>

<pre><b>输入：</b>n = 5, roads = [[0,3],[2,4],[1,3]]
<b>输出：</b>20
<b>解释：</b>上图展示了国家图和每个城市被安排的值 [4,3,2,5,1] 。
- 道路 (0,3) 重要性为 4 + 5 = 9 。
- 道路 (2,4) 重要性为 2 + 1 = 3 。
- 道路 (1,3) 重要性为 3 + 5 = 8 。
所有道路重要性之和为 9 + 3 + 8 = 20 。
可以证明，重要性之和不可能超过 20 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= roads.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>roads[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li>没有重复道路。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 给城市分配 $1$ 到 $n$ 的不同分值，一条边的重要性是两端之和，要求和最大。边的贡献等于两端分值之和，因此分值应与度数成正比：度数大的城市拿更大的编号。
>
> 统计度数，排序后与 $1..n$ 点乘。

我们考虑每个城市对所有道路的总重要性的贡献度，记录在数组 $\textit{deg}$ 中。然后将 $\textit{deg}$ 按贡献度从小到大排序，为城市依次分配 $[1, 2, ..., n]$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> We assign distinct values $1$ through $n$ to cities; a road's importance is the sum of its ends. A city's contribution is its degree times its value, so larger degrees should get larger values.
>
> Count degrees, sort them, and dot with $1..n$.

We consider the contribution of each city to the total importance of all roads, recorded in the array $\textit{deg}$. Then, we sort $\textit{deg}$ by contribution from smallest to largest and allocate $[1, 2, ..., n]$ to the cities in order.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入城市数 n 与道路 roads"]) --> A["遍历道路统计每座城市的度数 deg[i]"]
    A --> B["将度数数组 deg 升序排序"]
    B --> C["从小到大依次分配重要度 1..n"]
    C --> D["计算点积累加 (i + 1) × deg[i]"]
    D --> Z(["返回道路最大总重要性"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2285 Maximum Total Importance of Roads.js](./2285%20Maximum%20Total%20Importance%20of%20Roads.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-importance-of-roads/description/
 */

/**
 * @param {number} n
 * @param {number[][]} roads
 * @return {number}
 */
function maximumImportance(n, roads) {
    const deg = Array(n).fill(0);
    for (const [a, b] of roads){
        ++deg[a];
        ++deg[b];
    }
    deg.sort((a, b)=>a - b);
    return deg.reduce((acc, cur, idx)=>acc + (idx + 1) * cur, 0);
}
```

### Go

> 源码：[2285 Maximum Total Importance of Roads.go](./2285%20Maximum%20Total%20Importance%20of%20Roads.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-importance-of-roads/description/

func maximumImportance(n int, roads [][]int) (ans int64) {
	deg := make([]int, n)
	for _, r := range roads {
		deg[r[0]]++
		deg[r[1]]++
	}
	sort.Ints(deg)
	for i, x := range deg {
		ans += int64(x) * int64(i+1)
	}
	return
}
```

### Rust

> 源码：[2285 Maximum Total Importance of Roads.rs](./2285%20Maximum%20Total%20Importance%20of%20Roads.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-importance-of-roads/description/

impl Solution {
    pub fn maximum_importance(n: i32, roads: Vec<Vec<i32>>) -> i64 {
        let mut degrees = vec![0_u16; n.cast_unsigned() as usize];

        for road in roads {
            let [from, to] = <[_; 2]>::map(road.try_into().ok().unwrap(), |x| x.cast_unsigned() as usize);

            degrees[from] += 1;
            degrees[to] += 1;
        }

        degrees.sort_unstable();

        (1..).zip(degrees).map(|(i, x)| i * i64::from(x)).sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2285](https://leetcode.cn/problems/maximum-total-importance-of-roads/description/) · [LeetCode #2285](https://leetcode.com/problems/maximum-total-importance-of-roads/description/)。
