# [3919. 在下标间移动的最小代价 (Minimum Cost to Move Between Indices)](https://leetcode.cn/problems/minimum-cost-to-move-between-indices/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-move-between-indices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-move-between-indices/description/) | 源码：[JavaScript](./3919%20Minimum%20Cost%20to%20Move%20Between%20Indices.js) · [Go](./3919%20Minimum%20Cost%20to%20Move%20Between%20Indices.go) · [Rust](./3919%20Minimum%20Cost%20to%20Move%20Between%20Indices.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，<code>nums</code> 是 <strong><span data-keyword="strictly-increasing-array">严格递增</span></strong> 的。</p>

<p>对于每个下标 <code>x</code>，设 <code>closest(x)</code> 为使得 <code>abs(nums[x] - nums[y])</code> <strong>最小化</strong> 的 <strong>相邻</strong> 下标 <code>y</code>。如果两个 <strong>相邻</strong> 下标的差值相同，则选择 <strong>较小</strong> 的下标。</p>

<p>从任意下标 <code>x</code> 出发，你可以通过以下两种方式移动：</p>

<ul>
	<li>移动到任意下标 <code>y</code>，代价为 <code>abs(nums[x] - nums[y])</code>，或者</li>
	<li>移动到 <code>closest(x)</code>，代价为 1。</li>
</ul>

<p>同时给你一个二维整数数组 <code>queries</code>，其中每个 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code>。</p>

<p>对于每个查询，计算从下标 <code>l<sub>i</sub></code> 移动到下标 <code>r<sub>i</sub></code> 的 <strong>最小总代价</strong>。</p>

<p>返回一个整数数组 <code>ans</code>，其中 <code>ans[i]</code> 是第 <code>i</code>&nbsp;个查询的答案。</p>

<p>两个值 <code>x</code> 和 <code>y</code> 之间的 <strong>绝对差</strong> 定义为 <code>abs(x - y)</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-5,-2,3], queries = [[0,2],[2,0],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[6,2,5]</span></p>

<p><strong>解释：</strong>​​​​​​</p>

<ul>
	<li>最近的下标分别是 <code>[1, 0, 1]</code>。</li>
	<li>对于 <code>[0, 2]</code>，路径 <code>0 → 1 → 2</code> 包含一次从下标 0 到 1 的最近移动，代价为 1，以及一次从下标 1 到 2 的移动，代价为 <code>|-2 - 3| = 5</code>，总代价为 <code>1 + 5 = 6</code>。</li>
	<li>对于 <code>[2, 0]</code>，路径 <code>2 → 1 → 0</code> 包含两次最近移动，分别从下标 2 到 1 和从下标 1 到 0，每次代价为 1，总代价为 2。</li>
	<li>对于 <code>[1, 2]</code>，从下标 1 直接移动到下标 2 的代价为 <code>|-2 - 3| = 5</code>，这是最优的。</li>
</ul>

<p>因此，<code>ans = [6, 2, 5]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,2,3,9], queries = [[3,0],[1,2],[2,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[4,1,3]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>最近的下标分别是 <code>[1, 2, 1, 2]</code>。</li>
	<li>对于 <code>[3, 0]</code>，路径 <code>3 → 2 → 1 → 0</code> 包含两次最近移动，分别从下标 3 到 2 和从 2 到 1，每次代价为 1，以及一次从 1 到 0 的移动，代价为 <code>|2 - 0| = 2</code>，总代价为 <code>1 + 1 + 2 = 4</code>。</li>
	<li>对于 <code>[1, 2]</code>，从下标 1 到 2 的最近移动代价为 1。</li>
	<li>对于 <code>[2, 0]</code>，路径 <code>2 → 1 → 0</code> 包含一次从下标 2 到 1 的最近移动，代价为 1，以及一次从 1 到 0 的移动，代价为 <code>|2 - 0| = 2</code>，总代价为 <code>1 + 2 = 3</code>。</li>
</ul>

<p>因此，<code>ans = [4, 1, 3]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code> 严格递增</li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub>, r<sub>i</sub> &lt; nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 数组严格递增且询问多达 $10^5$，不能对每个 $[l,r]$ 现场模拟逐步移动。相邻一步的代价由局部三元的间距大小决定，且左往右与右往左的规则不对称。
>
> 对每条相邻边预先算出「向右走」代价 $c_1$ 与「向左走」代价 $c_2$，分别写入前缀和 $s_1$、 $s_2$。询问 $l<r$ 取 $s_1[r]-s_1[l]$，否则取 $s_2[l]-s_2[r]$。
>
> 这样每次询问 $O(1)$，预处理 $O(n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The array is strictly increasing and there are up to $10^5$ queries, so we cannot simulate each walk on $[l,r]$. The cost of one adjacent step is determined by a local triple of gaps, and the left-to-right rule is not the same as the opposite direction.
>
> Precompute a rightward cost $c_1$ and a leftward cost $c_2$ on every adjacent edge, then store their prefix sums $s_1$ and $s_2$. A query with $l<r$ reads $s_1[r]-s_1[l]$; otherwise it reads $s_2[l]-s_2[r]$.
>
> Each query is then $O(1)$ after an $O(n)$ preprocess.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入递增数组 nums 与查询数组 queries"]) --> A["预处理向右移动代价前缀和 s1 与向左移动代价前缀和 s2"]
    A --> B["遍历每个查询 [l, r]"]
    B --> C{"l ≤ r (向右移动)?"}
    C -->|"是"| D["O(1) 计算结果 s1[r] - s1[l]"]
    C -->|"否"| E["O(1) 计算结果 s2[l] - s2[r]"]
    D --> B
    E --> B
    B -->|"查询处理完"| Z(["返回每组查询的最小代价数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3919 Minimum Cost to Move Between Indices.js](./3919%20Minimum%20Cost%20to%20Move%20Between%20Indices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-move-between-indices/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
function minCost(nums, queries) {
    const n = nums.length;
    const s1 = new Array(n).fill(0);
    const s2 = new Array(n).fill(0);
    for(let i = 1; i < n; i++){
        const c1 = i > 1 && nums[i - 1] - nums[i - 2] <= nums[i] - nums[i - 1] ? nums[i] - nums[i - 1] : 1;
        const c2 = i < n - 1 && nums[i] - nums[i - 1] > nums[i + 1] - nums[i] ? nums[i] - nums[i - 1] : 1;
        s1[i] = s1[i - 1] + c1;
        s2[i] = s2[i - 1] + c2;
    }
    const m = queries.length;
    const ans = new Array(m);
    for(let i = 0; i < m; i++){
        const l = queries[i][0];
        const r = queries[i][1];
        ans[i] = l < r ? s1[r] - s1[l] : s2[l] - s2[r];
    }
    return ans;
}
```

### Go

> 源码：[3919 Minimum Cost to Move Between Indices.go](./3919%20Minimum%20Cost%20to%20Move%20Between%20Indices.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-move-between-indices/description/

func minCost(nums []int, queries [][]int) []int {
	n := len(nums)
	s1 := make([]int, n)
	s2 := make([]int, n)
	for i := 1; i < n; i++ {
		c1 := 1
		if i > 1 && nums[i-1]-nums[i-2] <= nums[i]-nums[i-1] {
			c1 = nums[i] - nums[i-1]
		}
		c2 := 1
		if i < n-1 && nums[i]-nums[i-1] > nums[i+1]-nums[i] {
			c2 = nums[i] - nums[i-1]
		}
		s1[i] = s1[i-1] + c1
		s2[i] = s2[i-1] + c2
	}
	m := len(queries)
	ans := make([]int, m)
	for i := 0; i < m; i++ {
		l := queries[i][0]
		r := queries[i][1]
		if l < r {
			ans[i] = s1[r] - s1[l]
		} else {
			ans[i] = s2[l] - s2[r]
		}
	}
	return ans
}
```

### Rust

> 源码：[3919 Minimum Cost to Move Between Indices.rs](./3919%20Minimum%20Cost%20to%20Move%20Between%20Indices.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-move-between-indices/description/

impl Solution {
    pub fn min_cost(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        let mut s1 = vec![0_i64; n];
        let mut s2 = vec![0_i64; n];
        for i in 1..n {
            let mut c1 = 1_i64;
            if i > 1 && nums[i - 1] as i64 - nums[i - 2] as i64 <= nums[i] as i64 - nums[i - 1] as i64 {
                c1 = nums[i] as i64 - nums[i - 1] as i64;
            }
            let mut c2 = 1_i64;
            if i + 1 < n && nums[i] as i64 - nums[i - 1] as i64 > nums[i + 1] as i64 - nums[i] as i64 {
                c2 = nums[i] as i64 - nums[i - 1] as i64;
            }
            s1[i] = s1[i - 1] + c1;
            s2[i] = s2[i - 1] + c2;
        }

        queries
            .into_iter()
            .map(|q| {
                let l = q[0] as usize;
                let r = q[1] as usize;
                if l < r {
                    (s1[r] - s1[l]) as i32
                } else {
                    (s2[l] - s2[r]) as i32
                }
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3919](https://leetcode.cn/problems/minimum-cost-to-move-between-indices/description/) · [LeetCode #3919](https://leetcode.com/problems/minimum-cost-to-move-between-indices/description/)。
