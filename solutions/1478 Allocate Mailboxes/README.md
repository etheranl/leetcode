# [1478. 安排邮筒 (Allocate Mailboxes)](https://leetcode.cn/problems/allocate-mailboxes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/allocate-mailboxes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/allocate-mailboxes/description/) | 源码：[JavaScript](./1478%20Allocate%20Mailboxes.js) · [Go](./1478%20Allocate%20Mailboxes.go) · [Rust](./1478%20Allocate%20Mailboxes.rs)

## 题目描述

<p>给你一个房屋数组<code>houses</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，其中&nbsp;<code>houses[i]</code>&nbsp;是第 <code>i</code>&nbsp;栋房子在一条街上的位置，现需要在这条街上安排 <code>k</code>&nbsp;个邮筒。</p>

<p>请你返回每栋房子与离它最近的邮筒之间的距离的 <strong>最小 </strong>总和。</p>

<p>答案保证在 32 位有符号整数范围以内。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sample_11_1816.png" style="height: 154px; width: 454px;"></p>

<pre><strong>输入：</strong>houses = [1,4,8,10,20], k = 3
<strong>输出：</strong>5
<strong>解释：</strong>将邮筒分别安放在位置 3， 9 和 20 处。
每个房子到最近邮筒的距离和为 |3-1| + |4-3| + |9-8| + |10-9| + |20-20| = 5 。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_2_1816.png" style="height: 154px; width: 433px;"></strong></p>

<pre><strong>输入：</strong>houses = [2,3,5,12,18], k = 2
<strong>输出：</strong>9
<strong>解释：</strong>将邮筒分别安放在位置 3 和 14 处。
每个房子到最近邮筒距离和为 |2-3| + |3-3| + |5-3| + |12-14| + |18-14| = 9 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>houses = [7,4,6,1], k = 1
<strong>输出：</strong>8
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>houses = [3,6,14,10], k = 4
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == houses.length</code></li>
	<li><code>1 &lt;= n&nbsp;&lt;= 100</code></li>
	<li><code>1 &lt;= houses[i] &lt;= 10^4</code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
	<li>数组&nbsp;<code>houses</code>&nbsp;中的整数互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> $n\le 100$ 个房子、 $k$ 个邮筒。一段连续房子放一个邮筒时，最优位置是中位数，代价为两端向内收缩的递推 $g[i][j]=g[i+1][j-1]+\textit{houses}[j]-\textit{houses}[i]$（先排序）。
>
> $f[i][j]$ 为前 $i+1$ 栋安排 $j$ 个邮筒的最小代价，枚举上一个邮筒的分界 $p$，加上 $g[p+1][i]$。

我们定义 $f[i][j]$ 表示前 $i+1$ 栋房子，安排了 $j$ 个邮筒时，每栋房子与离它最近的邮筒之间的距离的最小总和。初始时 $f[i][j]=\infty$，答案即为 $f[n-1][k]$。

我们可以枚举第 $j-1$ 个邮筒“管辖”的最后一栋房子 $p$，即 $0 \leq p \leq i-1$，那么第 $j$ 个邮筒“管辖”的房子就是 $[p+1,..i]$，我们记 $g[i][j]$ 表示给房子 $[i,..j]$ 安排一个邮筒的最小总和，那么有状态转移方程：

$$
f[i][j] = \min_{0 \leq p \leq i-1} \{f[p][j-1] + g[p+1][i]\}
$$

其中 $g[i][j]$ 的计算方法如下：

$$
g[i][j] = g[i + 1][j - 1] + \textit{houses}[j] - \textit{houses}[i]
$$

时间复杂度 $O(n^2k)$，空间复杂度 $O(n^2)$。其中 $n$ 为房子的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> $n\le 100$ houses and $k$ mailboxes. One mailbox on a contiguous segment sits at the median; after sorting, the cost satisfies $g[i][j]=g[i+1][j-1]+\textit{houses}[j]-\textit{houses}[i]$.
>
> $f[i][j]$ is the min cost for the first $i+1$ houses with $j$ mailboxes, enumerating the previous cut $p$ and adding $g[p+1][i]$.

We define $f[i][j]$ to represent the minimum total distance between the houses and their nearest mailbox, when placing $j$ mailboxes among the first $i+1$ houses. Initially, $f[i][j] = \infty$, and the final answer will be $f[n-1][k]$.

We can iterate over the last house $p$ controlled by the $j-1$-th mailbox, i.e., $0 \leq p \leq i-1$. The $j$-th mailbox will control the houses in the range $[p+1, \dots, i]$. Let $g[i][j]$ denote the minimum total distance when placing a mailbox for the houses in the range $[i, \dots, j]$. The state transition equation is:

$$
f[i][j] = \min_{0 \leq p \leq i-1} \{f[p][j-1] + g[p+1][i]\}
$$

where $g[i][j]$ is computed as follows:

$$
g[i][j] = g[i + 1][j - 1] + \textit{houses}[j] - \textit{houses}[i]
$$

The time complexity is $O(n^2k)$, and the space complexity is $O(n^2)$, where $n$ is the number of houses.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 houses 与 k"]) --> A["升序排序 houses"]
    A --> B["区间 DP 计算单邮筒代价 g[i][j] = g[i+1][j-1] + houses[j] - houses[i]"]
    B --> C["初始化 DP f[i][j]：前 i+1 栋放 j 个邮筒"]
    C --> D["枚举前 j-1 个邮筒分界 p，转移 f[p][j-1] + g[p+1][i]"]
    D --> Z(["返回 f[n - 1][k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1478 Allocate Mailboxes.js](./1478%20Allocate%20Mailboxes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/allocate-mailboxes/description/
 */

/**
 * @param {number[]} houses
 * @param {number} k
 * @return {number}
 */
function minDistance(houses, k) {
    houses.sort((a, b)=>a - b);
    const n = houses.length;
    const g = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    for(let i = n - 2; i >= 0; i--){
        for(let j = i + 1; j < n; j++){
            g[i][j] = g[i + 1][j - 1] + houses[j] - houses[i];
        }
    }
    const inf = Number.POSITIVE_INFINITY;
    const f = Array.from({
        length: n
    }, ()=>Array(k + 1).fill(inf));
    for(let i = 0; i < n; i++){
        f[i][1] = g[0][i];
    }
    for(let j = 2; j <= k; j++){
        for(let i = j - 1; i < n; i++){
            for(let p = i - 1; p >= 0; p--){
                f[i][j] = Math.min(f[i][j], f[p][j - 1] + g[p + 1][i]);
            }
        }
    }
    return f[n - 1][k];
}
```

### Go

> 源码：[1478 Allocate Mailboxes.go](./1478%20Allocate%20Mailboxes.go)

```go
// @desc see:https://leetcode.com/problems/allocate-mailboxes/description/

func minDistance(houses []int, k int) int {
	sort.Ints(houses)
	n := len(houses)
	g := make([][]int, n)
	f := make([][]int, n)
	const inf = 1 << 30
	for i := range g {
		g[i] = make([]int, n)
		f[i] = make([]int, k+1)
		for j := range f[i] {
			f[i][j] = inf
		}
	}
	for i := n - 2; i >= 0; i-- {
		for j := i + 1; j < n; j++ {
			g[i][j] = g[i+1][j-1] + houses[j] - houses[i]
		}
	}
	for i := 0; i < n; i++ {
		f[i][1] = g[0][i]
		for j := 2; j <= k && j <= i+1; j++ {
			for p := 0; p < i; p++ {
				f[i][j] = min(f[i][j], f[p][j-1]+g[p+1][i])
			}
		}
	}
	return f[n-1][k]
}
```

### Rust

> 源码：[1478 Allocate Mailboxes.rs](./1478%20Allocate%20Mailboxes.rs)

```rust
// @desc see:https://leetcode.com/problems/allocate-mailboxes/description/

// See <https://leetcode.com/problems/allocate-mailboxes/solutions/685403/java-c-python-dp-solution/>.

impl Solution {
    pub fn min_distance(houses: Vec<i32>, k: i32) -> i32 {
        let mut houses = houses.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        houses.sort_unstable();

        let n = houses.len();
        let k = k.cast_unsigned() as usize;
        let mut sum = 0;

        let sums = houses
            .iter()
            .map(|&position| {
                sum += position;

                sum
            })
            .collect::<Box<_>>();

        let distance = |start: usize, end: usize| {
            let get = |i| sums.get(i).copied().unwrap_or(0);
            let middle_1 = usize::midpoint(start, end).wrapping_sub(1);
            let middle_2 = usize::midpoint(start, end - 1);

            (get(end - 1) - get(middle_2)) - (get(middle_1) - get(start.wrapping_sub(1)))
        };

        let mut cache = (1..=n).map(|end| distance(0, end)).collect::<Box<_>>();

        for mail_boxes in 2..=k {
            for end in (mail_boxes..=n).rev() {
                let mut best = u32::MAX;

                for start in mail_boxes - 1..end {
                    best = best.min(cache[start - 1] + distance(start, end));
                }

                cache[end - 1] = best;
            }
        }

        *cache.last().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1478](https://leetcode.cn/problems/allocate-mailboxes/description/) · [LeetCode #1478](https://leetcode.com/problems/allocate-mailboxes/description/)。
