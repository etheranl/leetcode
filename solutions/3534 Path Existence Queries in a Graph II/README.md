# [3534. 针对图的路径存在性查询 II (Path Existence Queries in a Graph II)](https://leetcode.cn/problems/path-existence-queries-in-a-graph-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`图`、`数组`、`双指针`、`二分查找`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/path-existence-queries-in-a-graph-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/path-existence-queries-in-a-graph-ii/description/) | 源码：[JavaScript](./3534%20Path%20Existence%20Queries%20in%20a%20Graph%20II.js) · [Go](./3534%20Path%20Existence%20Queries%20in%20a%20Graph%20II.go) · [Rust](./3534%20Path%20Existence%20Queries%20in%20a%20Graph%20II.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，表示图中的节点数量，这些节点按从 <code>0</code> 到 <code>n - 1</code>&nbsp;编号。</p>

<p>同时给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，以及一个整数 <code>maxDiff</code>。</p>

<p>如果满足 <code>|nums[i] - nums[j]| &lt;= maxDiff</code>（即 <code>nums[i]</code> 和 <code>nums[j]</code> 的&nbsp;<strong>绝对差&nbsp;</strong>至多为 <code>maxDiff</code>），则节点 <code>i</code> 和节点 <code>j</code> 之间存在一条&nbsp;<strong>无向边&nbsp;</strong>。</p>

<p>此外，给你一个二维整数数组 <code>queries</code>。对于每个 <code>queries[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>，找到节点 <code>u<sub>i</sub></code> 和节点 <code>v<sub>i</sub></code> 之间的&nbsp;<strong>最短距离&nbsp;</strong>。如果两节点之间不存在路径，则返回 -1。</p>

<p>返回一个数组 <code>answer</code>，其中 <code>answer[i]</code> 是第 <code>i</code> 个查询的结果。</p>

<p><strong>注意：</strong>节点之间的边是无权重（unweighted）的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 5, nums = [1,8,3,4,2], maxDiff = 3, queries = [[0,3],[2,4]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[1,1]</span></p>

<p><strong>解释:</strong></p>

<p>生成的图如下：</p>

<p><img alt="" src="./images/1745660620-PauXMH-4149example1drawio.png" style="width: 281px; height: 161px;" /></p>

<table>
	<tbody>
		<tr>
			<th>查询</th>
			<th>最短路径</th>
			<th>最短距离</th>
		</tr>
		<tr>
			<td>[0, 3]</td>
			<td>0 → 3</td>
			<td>1</td>
		</tr>
		<tr>
			<td>[2, 4]</td>
			<td>2 → 4</td>
			<td>1</td>
		</tr>
	</tbody>
</table>

<p>因此，输出为 <code>[1, 1]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 5, nums = [5,3,1,9,10], maxDiff = 2, queries = [[0,1],[0,2],[2,3],[4,3]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[1,2,-1,1]</span></p>

<p><strong>解释:</strong></p>

<p>生成的图如下：</p>

<p><img alt="" src="./images/1745660627-mSVsDs-4149example2drawio.png" style="width: 281px; height: 121px;" /></p>

<table>
	<tbody>
		<tr>
			<th>查询</th>
			<th>最短路径</th>
			<th>最短距离</th>
		</tr>
		<tr>
			<td>[0, 1]</td>
			<td>0 → 1</td>
			<td>1</td>
		</tr>
		<tr>
			<td>[0, 2]</td>
			<td>0 → 1 → 2</td>
			<td>2</td>
		</tr>
		<tr>
			<td>[2, 3]</td>
			<td>无</td>
			<td>-1</td>
		</tr>
		<tr>
			<td>[4, 3]</td>
			<td>3 → 4</td>
			<td>1</td>
		</tr>
	</tbody>
</table>

<p>因此，输出为 <code>[1, 2, -1, 1]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 3, nums = [3,6,1], maxDiff = 1, queries = [[0,0],[0,1],[1,2]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[0,-1,-1]</span></p>

<p><strong>解释:</strong></p>

<p>由于以下原因，任意两个节点之间都不存在边：</p>

<ul>
	<li>节点 0 和节点 1：<code>|nums[0] - nums[1]| = |3 - 6| = 3 &gt; 1</code></li>
	<li>节点 0 和节点 2：<code>|nums[0] - nums[2]| = |3 - 1| = 2 &gt; 1</code></li>
	<li>节点 1 和节点 2：<code>|nums[1] - nums[2]| = |6 - 1| = 5 &gt; 1</code></li>
</ul>

<p>因此，不存在任何可以到达其他节点的节点，输出为 <code>[0, -1, -1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= maxDiff &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] == [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分倍增

> **思考**
>
> 上一题只问是否连通；此处还要最短路长度，且询问次数大。按值排序后，从较小值出发每步可跳到差值不超过 $\textit{maxDiff}$ 的最远点，该贪心给出最短路。
>
> 双指针求出每点的一步最远跳，再倍增 $f[i][k]$。查询时先对齐较小值，用倍增累加跳跃次数，无法越过终点则返回 $-1$。

关键观察：若两个节点的值之差的绝对值不超过 $\textit{maxDiff}$，则它们之间有边。将节点按值排序后，从值较小的节点出发，每一步贪心地跳到当前能到达的值最大的节点，即可得到最短路径。

预处理步骤如下：

1. 将 `(nums[i], i)` 按值排序；
2. 使用双指针：对于排序后的每个位置 `l`，找到满足 `pairs[r].first - pairs[l].first <= maxDiff` 的最右位置 `r`，令 `f[i][0] = j`，表示从节点 `i` 一步跳到值差不超过 $\textit{maxDiff}$ 的、值最大的节点 `j`；
3. 通过倍增预处理 `f[i][k]`，表示从节点 `i` 跳 $2^k$ 步后到达的节点。

查询时，设 `nums[u] <= nums[v]`：

- 若 `u == v`，答案为 $0$；
- 若 `nums[u] == nums[v]`，答案为 $1$；
- 否则用倍增求最少跳跃次数，使到达节点的值不小于 `nums[v]`；若仍无法到达则返回 $-1$，否则答案为 $d + 1$。

时间复杂度 $O(n \log n + (n + q) \log n)$，空间复杂度 $O(n \log n)$。其中 $n$ 为节点数， $q$ 为查询次数。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Lifting

> **Thinking**
>
> The previous problem only asked connectivity. Here we need shortest-path length over many queries. After sorting by value, a step from a smaller node may jump to the farthest node within $\textit{maxDiff}$; that greedy hop is a shortest path.
>
> Two pointers compute the one-step jump; binary lifting fills $f[i][k]$. Align the smaller value, add jumps, and return $-1$ if the destination is still unreachable.

Key observation: an edge exists between two nodes if the absolute difference of their values is at most $\textit{maxDiff}$. After sorting nodes by value, greedily jumping from a smaller-value node to the largest reachable value at each step yields the shortest path.

The preprocessing steps are as follows:

1. Sort `(nums[i], i)` pairs by value;
2. Use two pointers: for each sorted position `l`, find the rightmost position `r` such that `pairs[r].first - pairs[l].first <= maxDiff`. Set `f[i][0] = j`, meaning from node `i`, one jump reaches node `j`, the largest-value node within $\textit{maxDiff}$;
3. Build a binary lifting table `f[i][k]`, representing the node reached after $2^k$ jumps from node `i`.

For each query, assume `nums[u] <= nums[v]`:

- If `u == v`, the answer is $0$;
- If `nums[u] == nums[v]`, the answer is $1$;
- Otherwise, use binary lifting to find the minimum number of jumps so that the reached node's value is at least `nums[v]`; if unreachable, return $-1$, otherwise the answer is $d + 1$.

The time complexity is $O(n \log n + (n + q) \log n)$, and the space complexity is $O(n \log n)$, where $n$ is the number of nodes and $q$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、maxDiff 与查询 queries"]) --> A["按值升序重排节点并保存原下标映射"]
    A --> B["双指针求每点一步最远跳构建倍增表 f"]
    B --> C["对每次查询将起止映射至排序位次"]
    C --> D["用倍增从低位向高位贪心跳跃并累计步数"]
    D --> E{"能否一步内跨过终点?"}
    E -->|"是"| F["记录最短步数"]
    E -->|"否"| G["记录 -1"]
    F --> Z(["返回查询最短路数组"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3534 Path Existence Queries in a Graph II.js](./3534%20Path%20Existence%20Queries%20in%20a%20Graph%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/path-existence-queries-in-a-graph-ii/description/
 */

/**
 * @param {number} n
 * @param {number[]} nums
 * @param {number} maxDiff
 * @param {number[][]} queries
 * @return {number[]}
 */
function pathExistenceQueries(n, nums, maxDiff, queries) {
    const pairs = [];
    for(let i = 0; i < n; i++){
        pairs.push([
            nums[i],
            i
        ]);
    }
    pairs.sort((a, b)=>a[0] - b[0]);
    const m = 20;
    const f = Array.from({
        length: n
    }, ()=>Array(m).fill(0));
    let r = n - 1;
    for(let l = n - 1; l >= 0; l--){
        while(pairs[r][0] - pairs[l][0] > maxDiff){
            r--;
        }
        let i = pairs[l][1], j = pairs[r][1];
        f[i][0] = j;
        for(let k = 1; k < m; k++){
            f[i][k] = f[f[i][k - 1]][k - 1];
        }
    }
    const ans = [];
    for (const q of queries){
        let i = q[0], j = q[1];
        if (nums[i] > nums[j]) {
            [i, j] = [
                j,
                i
            ];
        }
        if (i === j) {
            ans.push(0);
            continue;
        }
        if (nums[i] === nums[j]) {
            ans.push(1);
            continue;
        }
        let d = 0;
        for(let k = m - 1; k >= 0; k--){
            if (nums[f[i][k]] < nums[j]) {
                d |= 1 << k;
                i = f[i][k];
            }
        }
        if (nums[f[i][0]] < nums[j]) {
            ans.push(-1);
        } else {
            ans.push(d + 1);
        }
    }
    return ans;
}
```

### Go

> 源码：[3534 Path Existence Queries in a Graph II.go](./3534%20Path%20Existence%20Queries%20in%20a%20Graph%20II.go)

```go
// @desc see:https://leetcode.com/problems/path-existence-queries-in-a-graph-ii/description/

func pathExistenceQueries(n int, nums []int, maxDiff int, queries [][]int) []int {
	pairs := make([][2]int, n)
	for i, x := range nums {
		pairs[i] = [2]int{x, i}
	}
	sort.Slice(pairs, func(i, j int) bool {
		return pairs[i][0] < pairs[j][0]
	})

	m := 20
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, m)
	}

	r := n - 1
	for l := n - 1; l >= 0; l-- {
		for pairs[r][0]-pairs[l][0] > maxDiff {
			r--
		}
		i, j := pairs[l][1], pairs[r][1]
		f[i][0] = j
		for k := 1; k < m; k++ {
			f[i][k] = f[f[i][k-1]][k-1]
		}
	}

	ans := make([]int, 0, len(queries))
	for _, q := range queries {
		i, j := q[0], q[1]
		if nums[i] > nums[j] {
			i, j = j, i
		}
		if i == j {
			ans = append(ans, 0)
			continue
		}
		if nums[i] == nums[j] {
			ans = append(ans, 1)
			continue
		}
		d := 0
		for k := m - 1; k >= 0; k-- {
			if nums[f[i][k]] < nums[j] {
				d |= 1 << k
				i = f[i][k]
			}
		}
		if nums[f[i][0]] < nums[j] {
			ans = append(ans, -1)
		} else {
			ans = append(ans, d+1)
		}
	}
	return ans
}
```

### Rust

> 源码：[3534 Path Existence Queries in a Graph II.rs](./3534%20Path%20Existence%20Queries%20in%20a%20Graph%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/path-existence-queries-in-a-graph-ii/description/

impl Solution {
    pub fn path_existence_queries(
        n: i32,
        nums: Vec<i32>,
        max_diff: i32,
        queries: Vec<Vec<i32>>,
    ) -> Vec<i32> {
        let n = n as usize;
        let mut pairs = Vec::with_capacity(n);
        for (i, &x) in nums.iter().enumerate() {
            pairs.push((x, i));
        }
        pairs.sort_unstable();

        let m = 20;
        let mut f = vec![vec![0; m]; n];

        let mut r = n - 1;
        for l in (0..n).rev() {
            while pairs[r].0 - pairs[l].0 > max_diff {
                r -= 1;
            }
            let (i, j) = (pairs[l].1, pairs[r].1);
            f[i][0] = j;
            for k in 1..m {
                f[i][k] = f[f[i][k - 1]][k - 1];
            }
        }

        let mut ans = Vec::with_capacity(queries.len());
        for q in queries {
            let (mut i, mut j) = (q[0] as usize, q[1] as usize);
            if nums[i] > nums[j] {
                std::mem::swap(&mut i, &mut j);
            }
            if i == j {
                ans.push(0);
                continue;
            }
            if nums[i] == nums[j] {
                ans.push(1);
                continue;
            }
            let mut d = 0;
            for k in (0..m).rev() {
                if nums[f[i][k]] < nums[j] {
                    d |= 1 << k;
                    i = f[i][k];
                }
            }
            if nums[f[i][0]] < nums[j] {
                ans.push(-1);
            } else {
                ans.push(d + 1);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3534](https://leetcode.cn/problems/path-existence-queries-in-a-graph-ii/description/) · [LeetCode #3534](https://leetcode.com/problems/path-existence-queries-in-a-graph-ii/description/)。
