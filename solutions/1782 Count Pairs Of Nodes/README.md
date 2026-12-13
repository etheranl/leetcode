# [1782. 统计点对的数目 (Count Pairs Of Nodes)](https://leetcode.cn/problems/count-pairs-of-nodes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`哈希表`、`双指针`、`二分查找`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-pairs-of-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-pairs-of-nodes/description/) | 源码：[JavaScript](./1782%20Count%20Pairs%20Of%20Nodes.js) · [Go](./1782%20Count%20Pairs%20Of%20Nodes.go) · [Rust](./1782%20Count%20Pairs%20Of%20Nodes.rs)

## 题目描述

<p>给你一个无向图，无向图由整数&nbsp;<code>n</code>&nbsp;&nbsp;，表示图中节点的数目，和&nbsp;<code>edges</code>&nbsp;组成，其中&nbsp;<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>&nbsp;表示&nbsp;<code>u<sub>i</sub></code> 和&nbsp;<code>v<sub>i</sub></code><sub>&nbsp;</sub>之间有一条无向边。同时给你一个代表查询的整数数组&nbsp;<code>queries</code>&nbsp;。</p>

<p>第 <code>j</code> 个查询的答案是满足如下条件的点对 <code>(a, b)</code> 的数目：</p>

<ul>
	<li><code>a &lt; b</code></li>
	<li><code>cnt</code>&nbsp;是与 <code>a</code>&nbsp;<strong>或者&nbsp;</strong><code>b</code>&nbsp;相连的边的数目，且 <code>cnt</code>&nbsp;<strong>严格大于&nbsp;</strong><code>queries[j]</code>&nbsp;。</li>
</ul>

<p>请你返回一个数组&nbsp;<code>answers</code>&nbsp;，其中&nbsp;<code>answers.length == queries.length</code> 且&nbsp;<code>answers[j]</code>&nbsp;是第 <code>j</code>&nbsp;个查询的答案。</p>

<p>请注意，图中可能会有 <strong>多重边</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/winword_2021-06-08_00-58-39.png" style="width: 600px; height: 338px;" /></p>

<pre>
<b>输入：</b>n = 4, edges = [[1,2],[2,4],[1,3],[2,3],[2,1]], queries = [2,3]
<b>输出：</b>[6,5]
<b>解释：</b>每个点对中，与至少一个点相连的边的数目如上图所示。
answers[0] = 6。所有的点对(a, b)中边数和都大于2，故有6个；
answers[1] = 5。所有的点对(a, b)中除了(3,4)边数等于3，其它点对边数和都大于3，故有5个。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 5, edges = [[1,5],[1,5],[3,4],[2,5],[1,3],[5,1],[2,3],[2,5]], queries = [1,2,3,4,5]
<b>输出：</b>[10,10,9,8,6]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= edges.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n</code></li>
	<li><code>u<sub>i </sub>!= v<sub>i</sub></code></li>
	<li><code>1 &lt;= queries.length &lt;= 20</code></li>
	<li><code>0 &lt;= queries[j] &lt; edges.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序 + 二分查找

> **思考**
>
> 点对 $(a,b)$ 的「关联边数」为 $\deg(a)+\deg(b)$ 减去 $a,b$ 之间的重边。询问多， $n$ 中等，不能对每个询问枚举全部点对。
>
> 度数排序后，对每个 $a$ 二分有多少 $b$ 满足 $\deg(a)+\deg(b)>q$。再减去那些「度数和够大但去掉重边后不够」的点对。

根据题目，我们可以知道，与点对 $(a, b)$ 相连的边数等于“与 $a$ 相连的边数”加上“与 $b$ 相连的边数”，再减去同时与 $a$ 和 $b$ 相连的边数。

因此，我们可以先用数组 $\textit{cnt}$ 统计与每个点相连的边数，用哈希表 $g$ 统计每个点对的数量。

然后，对于每个查询 $q$，我们可以枚举 $a$，对于每个 $a$，我们可以通过二分查找找到第一个满足 $\textit{cnt}[a] + \textit{cnt}[b] > q$ 的 $b$，先将数量累加到当前查询的答案中，然后减去一部分重复的边。

时间复杂度 $O(q(n \log n + m))$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是点数和边数，而 $q$ 是查询数。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting + Binary Search

> **Thinking**
>
> The incident-edge count of $(a,b)$ is $\deg(a)+\deg(b)$ minus the multiplicity between them. Many queries and a mid-sized $n$ forbid enumerating every pair per query.
>
> Sort degrees and, for each $a$, binary-search how many $b$ have $\deg(a)+\deg(b)>q$. Then subtract pairs whose degree sum clears $q$ only before removing the shared edges.

From the problem, we know that the number of edges connected to the point pair $(a, b)$ is equal to the "number of edges connected to $a$" plus the "number of edges connected to $b$", minus the number of edges connected to both $a$ and $b$.

Therefore, we can first use the array $\textit{cnt}$ to count the number of edges connected to each point, and use the hash table $g$ to count the number of each point pair.

Then, for each query $q$, we can enumerate $a$. For each $a$, we can find the first $b$ that satisfies $\textit{cnt}[a] + \textit{cnt}[b] > q$ through binary search, add the number to the current query answer, and then subtract some duplicate edges.

The time complexity is $O(q(n \log n + m))$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of points and edges respectively, and $q$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n、边集 edges 与查询 queries"]) --> A["统计各点度数 deg 及无向重边频次表 g"]
    A --> B["复制 deg 升序排序为 sd"]
    B --> C["对每个查询 q，在 sd 上二分统计 deg[a]+deg[b] 大于 q 的对数"]
    C --> D["遍历 g 中存在连边的点对 (u, v)"]
    D --> E{"原度数和大于 q 但减去重边后 ≤ q?"}
    E -->|"是"| F["该查询计数减 1"]
    F --> Z(["输出各查询对应的答案数组"])
    E -->|"否"| Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1782 Count Pairs Of Nodes.js](./1782%20Count%20Pairs%20Of%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-pairs-of-nodes/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} queries
 * @return {number[]}
 */
function countPairs(n, edges, queries) {
    const cnt = new Array(n).fill(0);
    const g = new Map();
    for (const [a, b] of edges){
        ++cnt[a - 1];
        ++cnt[b - 1];
        const k = Math.min(a - 1, b - 1) * n + Math.max(a - 1, b - 1);
        g.set(k, (g.get(k) || 0) + 1);
    }
    const s = cnt.slice().sort((a, b)=>a - b);
    const search = (nums, x, l)=>{
        let r = nums.length;
        while(l < r){
            const mid = l + r >> 1;
            if (nums[mid] > x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const ans = [];
    for (const t of queries){
        let res = 0;
        for(let j = 0; j < s.length; ++j){
            const k = search(s, t - s[j], j + 1);
            res += n - k;
        }
        for (const [k, v] of g){
            const a = Math.floor(k / n);
            const b = k % n;
            if (cnt[a] + cnt[b] > t && cnt[a] + cnt[b] - v <= t) {
                --res;
            }
        }
        ans.push(res);
    }
    return ans;
}
```

### Go

> 源码：[1782 Count Pairs Of Nodes.go](./1782%20Count%20Pairs%20Of%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/count-pairs-of-nodes/description/

func countPairs(n int, edges [][]int, queries []int) []int {
	cnt := make([]int, n)
	g := map[int]int{}
	for _, e := range edges {
		a, b := e[0]-1, e[1]-1
		cnt[a]++
		cnt[b]++
		if a > b {
			a, b = b, a
		}
		g[a*n+b]++
	}
	s := make([]int, n)
	copy(s, cnt)
	sort.Ints(s)
	ans := make([]int, len(queries))
	for i, t := range queries {
		for j, x := range s {
			k := sort.Search(n, func(h int) bool { return s[h] > t-x && h > j })
			ans[i] += n - k
		}
		for k, v := range g {
			a, b := k/n, k%n
			if cnt[a]+cnt[b] > t && cnt[a]+cnt[b]-v <= t {
				ans[i]--
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1782 Count Pairs Of Nodes.rs](./1782%20Count%20Pairs%20Of%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/count-pairs-of-nodes/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_pairs(n: i32, edges: Vec<Vec<i32>>, queries: Vec<i32>) -> Vec<i32> {
        let mut degrees = vec![0_u32; n.cast_unsigned() as usize].into_boxed_slice();
        let mut edge_counts = HashMap::<_, u32>::new();

        for edge in edges {
            let [x, y] = edge.try_into().ok().unwrap();
            let x = x as u16 - 1;
            let y = y as u16 - 1;
            let (x, y) = if y < x { (y, x) } else { (x, y) };

            degrees[usize::from(x)] += 1;
            degrees[usize::from(y)] += 1;

            edge_counts.entry((x, y)).and_modify(|count| *count += 1).or_insert(1);
        }

        let mut sorted_degrees = degrees.clone();

        sorted_degrees.sort_unstable();

        let mut result = queries;
        let mut iter = sorted_degrees.iter().copied();
        let left = iter.next().unwrap();

        for target in &mut result {
            let min_incident = target.cast_unsigned();
            let mut candidate = 0;
            let mut iter = iter.clone();
            let mut left = left;

            'outer: while let Some(right) = iter.next_back() {
                loop {
                    if left + right > min_incident {
                        candidate += iter.len() as u32 + 1;

                        break;
                    }

                    if let Some(next_left) = iter.next() {
                        left = next_left;
                    } else {
                        break 'outer;
                    }
                }
            }

            for (&(x, y), &count) in &edge_counts {
                let total_degrees = degrees[usize::from(x)] + degrees[usize::from(y)];

                if total_degrees > min_incident && total_degrees <= min_incident + count {
                    candidate -= 1;
                }
            }

            *target = candidate as _;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1782](https://leetcode.cn/problems/count-pairs-of-nodes/description/) · [LeetCode #1782](https://leetcode.com/problems/count-pairs-of-nodes/description/)。
