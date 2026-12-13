# [3277. 查询子数组最大异或分数 (Maximum XOR Score Subarray Queries)](https://leetcode.cn/problems/maximum-xor-score-subarray-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-xor-score-subarray-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-xor-score-subarray-queries/description/) | 源码：[JavaScript](./3277%20Maximum%20XOR%20Score%20Subarray%20Queries.js) · [Go](./3277%20Maximum%20XOR%20Score%20Subarray%20Queries.go) · [Rust](./3277%20Maximum%20XOR%20Score%20Subarray%20Queries.rs)

## 题目描述

<p>给你一个由 <code>n</code> 个整数组成的数组 <code>nums</code>，以及一个大小为 <code>q</code> 的二维整数数组 <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code>。</p>

<p>对于每一个查询，你需要找出 <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code> 中任意 <span data-keyword="subarray">子数组</span> 的 <strong>最大异或分数</strong>。</p>

<p><strong>数组的异或分数&nbsp;</strong>需要对数组 <code>a</code> 反复执行以下操作，直到只剩一个元素，剩下的那个元素就是 <strong>异或分数</strong>：</p>

<ul>
	<li><span class="text-only" data-eleid="9" style="white-space: pre;">对于除最后一个下标以外的所有下标</span> <code>i</code>，同时将 <code>a[i]</code> 替换为 <code>a[i] XOR a[i + 1]</code> 。</li>
	<li>移除数组的最后一个元素。</li>
</ul>

<p>返回一个大小为 <code>q</code> 的数组 <code>answer</code>，其中 <code>answer[i]</code> 表示查询 <code>i</code> 的答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,8,4,32,16,1], queries = [[0,2],[1,4],[0,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[12,60,60]</span></p>

<p><strong>解释：</strong></p>

<p>在第一个查询中，<code>nums[0..2]</code> 的子数组分别是 <code>[2]</code>, <code>[8]</code>, <code>[4]</code>, <code>[2, 8]</code>, <code>[8, 4]</code>, 和 <code>[2, 8, 4]</code>，它们的异或分数分别为 2, 8, 4, 10, 12, 和 6。查询的答案是 12，所有异或分数中的最大值。</p>

<p>在第二个查询中，<code>nums[1..4]</code> 的子数组中最大的异或分数是子数组 <code>nums[1..4]</code> 的异或分数，为 60。</p>

<p>在第三个查询中，<code>nums[0..5]</code> 的子数组中最大的异或分数是子数组 <code>nums[1..4]</code> 的异或分数，为 60。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,7,3,2,8,5,1], queries = [[0,3],[1,5],[2,4],[2,6],[5,6]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[7,14,11,14,5]</span></p>

<p><strong>解释：</strong></p>

<table height="70" width="472">
	<thead>
		<tr>
			<th>下标</th>
			<th>nums[l<sub>i</sub>..r<sub>i</sub>]</th>
			<th>最大异或分数子数组</th>
			<th>子数组最大异或分数</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>[0, 7, 3, 2]</td>
			<td>[7]</td>
			<td>7</td>
		</tr>
		<tr>
			<td>1</td>
			<td>[7, 3, 2, 8, 5]</td>
			<td>[7, 3, 2, 8]</td>
			<td>14</td>
		</tr>
		<tr>
			<td>2</td>
			<td>[3, 2, 8]</td>
			<td>[3, 2, 8]</td>
			<td>11</td>
		</tr>
		<tr>
			<td>3</td>
			<td>[3, 2, 8, 5, 1]</td>
			<td>[2, 8, 5, 1]</td>
			<td>14</td>
		</tr>
		<tr>
			<td>4</td>
			<td>[5, 1]</td>
			<td>[5]</td>
			<td>5</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 2000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 2<sup>31</sup> - 1</code></li>
	<li><code>1 &lt;= q == queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 子数组的「异或得分」按题面递归定义，查询次数 $10^5$、 $n\le 2000$，不能每次现算。该得分等于区间 DP： $f[i][j]=f[i][j-1]\oplus f[i+1][j]$，且询问要的是区间内任意子区间得分的最大值。
>
> 顺带维护 $g[i][j]=\max(f[i][j],g[i][j-1],g[i+1][j])$。按长度（或 $i$ 降序 $j$ 升序）填表后，每个询问 $O(1)$ 取 $g[l][r]$。

我们定义 $f[i][j]$ 表示 $\textit{nums}[i..j]$ 的异或值，那么根据题目描述，我们可以得到状态转移方程：

$$
f[i][j] = f[i][j-1] \oplus f[i+1][j]
$$

其中 $\oplus$ 表示异或运算。

我们再定义 $g[i][j]$ 表示 $f[i][j]$ 的最大值，那么状态转移方程为：

$$
g[i][j] = \max(f[i][j], g[i][j-1], g[i+1][j])
$$

最后，我们遍历查询数组，对于每个查询 $[l, r]$，将 $g[l][r]$ 加入答案数组即可。

时间复杂度 $O(n^2 + m)$，空间复杂度 $O(n^2)$。其中 $n$ 和 $m$ 分别为数组 $\textit{nums}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The XOR score of a subarray is defined recursively; $q\le 10^5$ and $n\le 2000$ forbid computing a query from scratch. The score is the interval DP $f[i][j]=f[i][j-1]\oplus f[i+1][j]$, and a query wants the max score among subintervals of $[l,r]$.
>
> Also keep $g[i][j]=\max(f[i][j],g[i][j-1],g[i+1][j])$. Fill by decreasing $i$ and increasing $j$, then each query is $g[l][r]$ in $O(1)$.

We define $f[i][j]$ to represent the XOR value of $\textit{nums}[i..j]$. According to the problem description, we can derive the state transition equation:

$$
f[i][j] = f[i][j-1] \oplus f[i+1][j]
$$

where $\oplus$ denotes the XOR operation.

We further define $g[i][j]$ to represent the maximum value of $f[i][j]$. The state transition equation is:

$$
g[i][j] = \max(f[i][j], g[i][j-1], g[i+1][j])
$$

Finally, we traverse the query array. For each query $[l, r]$, we add $g[l][r]$ to the answer array.

The time complexity is $O(n^2 + m)$, and the space complexity is $O(n^2)$, where $n$ and $m$ are the lengths of the arrays $\textit{nums}$ and $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与查询 queries"]) --> A["初始化 f[i][i] = g[i][i] = nums[i]"]
    A --> B["倒序枚举左端 i，正序枚举右端 j 大于 i"]
    B --> C["递推异或得分 f[i][j] = f[i][j-1] ^ f[i+1][j]"]
    C --> D["维护子区间最大分 g[i][j] = max(f[i][j], g[i][j-1], g[i+1][j])"]
    D --> E{"DP 表是否填完?"}
    E -->|"否"| B
    E -->|"是"| Z(["逐查询 O(1) 读取 g[l][r] 返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3277 Maximum XOR Score Subarray Queries.js](./3277%20Maximum%20XOR%20Score%20Subarray%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-xor-score-subarray-queries/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
function maximumSubarrayXor(nums, queries) {
    const n = nums.length;
    const f = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    const g = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    for(let i = n - 1; i >= 0; i--){
        f[i][i] = nums[i];
        g[i][i] = nums[i];
        for(let j = i + 1; j < n; j++){
            f[i][j] = f[i][j - 1] ^ f[i + 1][j];
            g[i][j] = Math.max(f[i][j], Math.max(g[i][j - 1], g[i + 1][j]));
        }
    }
    return queries.map(([l, r])=>g[l][r]);
}
```

### Go

> 源码：[3277 Maximum XOR Score Subarray Queries.go](./3277%20Maximum%20XOR%20Score%20Subarray%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/maximum-xor-score-subarray-queries/description/

func maximumSubarrayXor(nums []int, queries [][]int) (ans []int) {
	n := len(nums)
	f := make([][]int, n)
	g := make([][]int, n)
	for i := 0; i < n; i++ {
		f[i] = make([]int, n)
		g[i] = make([]int, n)
	}
	for i := n - 1; i >= 0; i-- {
		f[i][i] = nums[i]
		g[i][i] = nums[i]
		for j := i + 1; j < n; j++ {
			f[i][j] = f[i][j-1] ^ f[i+1][j]
			g[i][j] = max(f[i][j], max(g[i][j-1], g[i+1][j]))
		}
	}
	for _, q := range queries {
		l, r := q[0], q[1]
		ans = append(ans, g[l][r])
	}
	return
}
```

### Rust

> 源码：[3277 Maximum XOR Score Subarray Queries.rs](./3277%20Maximum%20XOR%20Score%20Subarray%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-xor-score-subarray-queries/description/

impl Solution {
    pub fn maximum_subarray_xor(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        let mut f = vec![vec![0i32; n]; n];
        let mut g = vec![vec![0i32; n]; n];
        for i in (0..n).rev() {
            f[i][i] = nums[i];
            g[i][i] = nums[i];
            for j in (i + 1)..n {
                f[i][j] = f[i][j - 1] ^ f[i + 1][j];
                g[i][j] = f[i][j].max(g[i][j - 1]).max(g[i + 1][j]);
            }
        }
        queries
            .into_iter()
            .map(|q| g[q[0] as usize][q[1] as usize])
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3277](https://leetcode.cn/problems/maximum-xor-score-subarray-queries/description/) · [LeetCode #3277](https://leetcode.com/problems/maximum-xor-score-subarray-queries/description/)。
