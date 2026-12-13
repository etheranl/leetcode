# [3572. 选择不同 X 值三元组使 Y 值之和最大 (Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values)](https://leetcode.cn/problems/maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/description/) | 源码：[JavaScript](./3572%20Maximize%20Y%E2%80%91Sum%20by%20Picking%20a%20Triplet%20of%20Distinct%20X%E2%80%91Values.js) · [Go](./3572%20Maximize%20Y%E2%80%91Sum%20by%20Picking%20a%20Triplet%20of%20Distinct%20X%E2%80%91Values.go) · [Rust](./3572%20Maximize%20Y%E2%80%91Sum%20by%20Picking%20a%20Triplet%20of%20Distinct%20X%E2%80%91Values.rs)

## 题目描述

<p>给你两个整数数组 <code>x</code> 和 <code>y</code>，长度均为 <code>n</code>。你必须选择三个&nbsp;<strong>不同&nbsp;</strong>的下标&nbsp;<code>i</code>&nbsp;，<code>j</code> 和 <code>k</code>，满足以下条件：</p>

<ul>
	<li><code>x[i] != x[j]</code></li>
	<li><code>x[j] != x[k]</code></li>
	<li><code>x[k] != x[i]</code></li>
</ul>

<p>你的目标是在满足这些条件下&nbsp;<strong>最大化</strong> <code>y[i] + y[j] + y[k]</code> 的值。返回通过选择这样一组三元组下标所能获得的&nbsp;<strong>最大&nbsp;</strong>可能和。</p>

<p>如果不存在这样的三元组，返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">x = [1,2,1,3,2], y = [5,3,4,6,2]</span></p>

<p><strong>输出：</strong><span class="example-io">14</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择 <code>i = 0</code>（<code>x[i] = 1</code>，<code>y[i] = 5</code>），<code>j = 1</code>（<code>x[j] = 2</code>，<code>y[j] = 3</code>），<code>k = 3</code>（<code>x[k] = 3</code>，<code>y[k] = 6</code>）。</li>
	<li>选出的三个 <code>x</code> 中的值互不相同。<code>5 + 3 + 6 = 14</code> 是我们能获得的最大值。因此输出为 14。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">x = [1,2,1,2], y = [4,5,6,7]</span></p>

<p><strong>输出：</strong><span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>x</code> 中只有两个不同的值。因此输出为 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == x.length == y.length</code></li>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= x[i], y[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心 + 哈希表

> **思考**
>
> 三个下标的 $x$ 必须互异，目标和是对应 $y$ 之和，应选各 $x$ 下最大的 $y$。按 $y$ 降序扫描，用集合记下用过的 $x$，取前三个不同 $x$ 的 $y$ 相加。
>
> 不足三个不同 $x$ 则返回 $-1$。排序加一次扫描即可。

我们将数组 $x$ 和 $y$ 中的元素配对成一个二维数组 $\textit{arr}$，然后按照 $y$ 的值从大到小对 $\textit{arr}$ 进行排序。接下来，我们使用一个哈希表来记录已经选择的 $x$ 值，并遍历 $\textit{arr}$，每次选择一个未被选择的 $x$ 值和对应的 $y$ 值，直到选择了三个不同的 $x$ 值为止。

如果在遍历过程中选择了三个不同的 $x$ 值，则返回这三个 $y$ 值的和；如果遍历结束后仍未选择三个不同的 $x$ 值，则返回 -1。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $x$ 和 $y$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy + Hash Table

> **Thinking**
>
> The three $x$ values must be distinct and the objective is the sum of their $y$’s, so each chosen $x$ should contribute its best $y$. Sort pairs by $y$ descending, record used $x$ in a set, and add the first three new $x$ values.
>
> If fewer than three distinct $x$ appear, return $-1$. One sort and one scan suffice.

We pair the elements of arrays $x$ and $y$ into a 2D array $\textit{arr}$, and then sort $\textit{arr}$ in descending order by the value of $y$. Next, we use a hash table to record the $x$ values that have already been selected, and iterate through $\textit{arr}$, each time selecting an $x$ value and its corresponding $y$ value that has not been chosen yet, until we have selected three distinct $x$ values.

If we manage to select three different $x$ values during the iteration, we return the sum of their corresponding $y$ values; if we finish iterating without selecting three distinct $x$ values, we return -1.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of arrays $x$ and $y$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 x, y"]) --> A["配对 (x[i], y[i]) 并按 y 降序排列"]
    A --> B["初始化集合 vis 与累加和 ans"]
    B --> C["扫描下一个元素 (a, b)"]
    C --> D{"a 不在 vis 中?"}
    D -->|"是"| E["加入 vis 且 ans += b"]
    D -->|"否"| C
    E --> F{"已选满 3 个不同 x?"}
    F -->|"是"| Z(["返回 ans"])
    F -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3572 Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values.js](./3572%20Maximize%20Y%E2%80%91Sum%20by%20Picking%20a%20Triplet%20of%20Distinct%20X%E2%80%91Values.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/description/
 */

/**
 * @param {number[]} x
 * @param {number[]} y
 * @return {number}
 */
function maxSumDistinctTriplet(x, y) {
    const n = x.length;
    const arr = [];
    for(let i = 0; i < n; i++){
        arr.push([
            x[i],
            y[i]
        ]);
    }
    arr.sort((a, b)=>b[1] - a[1]);
    const vis = new Set();
    let ans = 0;
    for(let i = 0; i < n; i++){
        const [a, b] = arr[i];
        if (!vis.has(a)) {
            vis.add(a);
            ans += b;
            if (vis.size === 3) {
                return ans;
            }
        }
    }
    return -1;
}
```

### Go

> 源码：[3572 Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values.go](./3572%20Maximize%20Y%E2%80%91Sum%20by%20Picking%20a%20Triplet%20of%20Distinct%20X%E2%80%91Values.go)

```go
// @desc see:https://leetcode.com/problems/maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/description/

func maxSumDistinctTriplet(x []int, y []int) int {
	n := len(x)
	arr := make([][2]int, n)
	for i := 0; i < n; i++ {
		arr[i] = [2]int{x[i], y[i]}
	}
	sort.Slice(arr, func(i, j int) bool {
		return arr[i][1] > arr[j][1]
	})
	ans := 0
	vis := make(map[int]bool)
	for i := 0; i < n; i++ {
		a, b := arr[i][0], arr[i][1]
		if !vis[a] {
			vis[a] = true
			ans += b
			if len(vis) == 3 {
				return ans
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[3572 Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values.rs](./3572%20Maximize%20Y%E2%80%91Sum%20by%20Picking%20a%20Triplet%20of%20Distinct%20X%E2%80%91Values.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/description/

impl Solution {
    pub fn max_sum_distinct_triplet(x: Vec<i32>, y: Vec<i32>) -> i32 {
        let n = x.len();
        let mut arr: Vec<(i32, i32)> = (0..n).map(|i| (x[i], y[i])).collect();
        arr.sort_by(|a, b| b.1.cmp(&a.1));
        let mut vis = std::collections::HashSet::new();
        let mut ans = 0;
        for (a, b) in arr {
            if vis.insert(a) {
                ans += b;
                if vis.len() == 3 {
                    return ans;
                }
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3572](https://leetcode.cn/problems/maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/description/) · [LeetCode #3572](https://leetcode.com/problems/maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/description/)。
