# [4128. 查询子数组加权和 (Weighted Range Sum Queries)](https://leetcode.cn/problems/weighted-range-sum-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`树状数组`
>
> [力扣中文题面](https://leetcode.cn/problems/weighted-range-sum-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/weighted-range-sum-queries/description/) | 源码：[JavaScript](./4128%20Weighted%20Range%20Sum%20Queries.js) · [Go](./4128%20Weighted%20Range%20Sum%20Queries.go) · [Rust](./4128%20Weighted%20Range%20Sum%20Queries.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个二维整数数组 <code>queries</code>。</p>

<p>按顺序处理这些查询：</p>

<ul>
	<li><code>[1, idx<sub>i</sub>, val<sub>i</sub>]</code>：将 <code>nums[idx<sub>i</sub>]</code> 设置为 <code>val<sub>i</sub></code>。</li>
	<li><code>[2, l<sub>i</sub>, r<sub>i</sub>]</code>：计算从 <code>l<sub>i</sub></code> 到 <code>r<sub>i</sub></code>（闭区间）的&nbsp;<strong>子数组&nbsp;</strong>的&nbsp;<strong>加权和&nbsp;</strong>：<br />
	<code>nums[l<sub>i</sub>] + 2 * nums[l<sub>i</sub> + 1] + ... + (r<sub>i</sub> - l<sub>i</sub> + 1) * nums[r<sub>i</sub>]</code>。</li>
</ul>

<p>返回一个整数数组，按顺序包含所有类型 2 查询的结果。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续的&nbsp;<strong>非空&nbsp;</strong>元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3,4,5], queries = [[2,0,2],[1,2,6],[2,1,3],[2,3,4]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[14,26,14]</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">queries[i]</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">nums</th>
			<th style="border: 1px solid black;">结果</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[2, 0, 2]</td>
			<td style="border: 1px solid black;">1*1 + 2*2 + 3*3 = 14</td>
			<td style="border: 1px solid black;">[1, 2, 3, 4, 5]</td>
			<td style="border: 1px solid black;">14</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1, 2, 6]</td>
			<td style="border: 1px solid black;">更新 nums[2] = 6</td>
			<td style="border: 1px solid black;">[1, 2, 6, 4, 5]</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[2, 1, 3]</td>
			<td style="border: 1px solid black;">1*2 + 2*6 + 3*4 = 26</td>
			<td style="border: 1px solid black;">[1, 2, 6, 4, 5]</td>
			<td style="border: 1px solid black;">26</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[2, 3, 4]</td>
			<td style="border: 1px solid black;">1*4 + 2*5 = 14</td>
			<td style="border: 1px solid black;">[1, 2, 6, 4, 5]</td>
			<td style="border: 1px solid black;">14</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>answer = [14, 26, 14]</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [10,20], queries = [[1,0,5],[1,1,15]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[]</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">queries[i]</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">nums</th>
			<th style="border: 1px solid black;">结果</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[1, 0, 5]</td>
			<td style="border: 1px solid black;">更新 nums[0] = 5</td>
			<td style="border: 1px solid black;">[5, 20]</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1, 1, 15]</td>
			<td style="border: 1px solid black;">更新 nums[1] = 15</td>
			<td style="border: 1px solid black;">[5, 15]</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>answer = []</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,3,3,6], queries = [[2,0,3],[2,3,3],[1,3,4],[2,0,3],[2,1,3]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[41,6,33,21]</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">queries[i]</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">nums</th>
			<th style="border: 1px solid black;">结果</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[2, 0, 3]</td>
			<td style="border: 1px solid black;">1*2 + 2*3 + 3*3 + 4*6 = 41</td>
			<td style="border: 1px solid black;">[2, 3, 3, 6]</td>
			<td style="border: 1px solid black;">41</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[2, 3, 3]</td>
			<td style="border: 1px solid black;">1*6 = 6</td>
			<td style="border: 1px solid black;">[2, 3, 3, 6]</td>
			<td style="border: 1px solid black;">6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[1, 3, 4]</td>
			<td style="border: 1px solid black;">更新 nums[3] = 4</td>
			<td style="border: 1px solid black;">[2, 3, 3, 4]</td>
			<td style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[2, 0, 3]</td>
			<td style="border: 1px solid black;">1*2 + 2*3 + 3*3 + 4*4 = 33</td>
			<td style="border: 1px solid black;">[2, 3, 3, 4]</td>
			<td style="border: 1px solid black;">33</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">[2, 1, 3]</td>
			<td style="border: 1px solid black;">1*3 + 2*3 + 3*4 = 21</td>
			<td style="border: 1px solid black;">[2, 3, 3, 4]</td>
			<td style="border: 1px solid black;">21</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>answer = [41, 6, 33, 21]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] = [1, idx<sub>i</sub>, val<sub>i</sub>]</code> 或 <code>queries[i] = [2, l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= idx<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>1 &lt;= val<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：双树状数组（线性拆项）

> **思考**
>
> 查询系数 $(i - l + 1)$ 依赖于查询左端点 $l$，无法直接维护静态前缀和，但它是关于下标 $i$ 的一次函数。
>
> 将 $(i - l + 1) \cdot \textit{nums}[i]$ 拆成 $i \cdot \textit{nums}[i] - (l - 1) \cdot \textit{nums}[i]$，系数 $l - 1$ 就被提到了求和号外面，剩下两项的权重都只和下标 $i$ 自身有关。
>
> 因此只需用两棵树状数组分别支持单点修改与区间查询 $\sum \textit{nums}[i]$ 和 $\sum i \cdot \textit{nums}[i]$，并在 $O(n)$ 内线性建树即可。

对类型 2 查询 $[l, r]$，将加权和展开：

$$
\sum_{i=l}^{r} (i - l + 1) \cdot \textit{nums}[i] = \sum_{i=l}^{r} i \cdot \textit{nums}[i] - (l - 1) \sum_{i=l}^{r} \textit{nums}[i]
$$

据此维护两棵树状数组（使用 `Float64Array` 防止 $O(n^2 \cdot \max \textit{nums}) \approx 5 \times 10^{14}$ 超出 32 位整数范围，且在 IEEE-754 双精度 53 位安全整数范围内无精度损失）：

- `bit1` 维护原序列 $\textit{nums}[i]$ 的前缀和；
- `bit2` 维护加权序列 $i \cdot \textit{nums}[i]$ 的前缀和；
- 同时用数组 `cur` 记录当前各下标元素值，以便单点修改时求增量。

具体操作如下：

1. **线性建树**：先令 `bit1[i + 1] = nums[i]`、`bit2[i + 1] = i * nums[i]`，再从小到大枚举 $i = 1 \dots n$，将节点 $i$ 的值累加到其直接父节点 $p = i + (i \ \& \ -i)$（若 $p \le n$），$O(n)$ 完成初始化。
2. **类型 1（单点更新）**：计算增量 $\textit{diff} = \textit{val} - \textit{cur}[i]$，若 $\textit{diff} \ne 0$，更新 `cur[i] = val`，并分别对 `bit1` 在下标 $i$ 处加 `diff`、对 `bit2` 在下标 $i$ 处加 `i * diff`。
3. **类型 2（区间查询）**：求出 $\textit{sum}_1 = \text{query}(\textit{bit}_1, r) - \text{query}(\textit{bit}_1, l - 1)$ 与 $\textit{sum}_2 = \text{query}(\textit{bit}_2, r) - \text{query}(\textit{bit}_2, l - 1)$，答案即为 $\textit{sum}_2 - (l - 1) \cdot \textit{sum}_1$。

时间复杂度 $O(n + q \log n)$，空间复杂度 $O(n)$（不计返回结果数组）。其中 $n$ 是数组 `nums` 的长度，$q$ 是查询数组 `queries` 的长度。

## Solution Explanation (English)

### Solution 1: Dual Fenwick Trees (Linear Term Splitting)

> **Thinking**
>
> The query coefficient $(i - l + 1)$ depends on the query's left endpoint $l$, so static prefix sums cannot be maintained directly; however, it is a linear function of index $i$.
>
> Splitting $(i - l + 1) \cdot \textit{nums}[i]$ into $i \cdot \textit{nums}[i] - (l - 1) \cdot \textit{nums}[i]$ factors $(l - 1)$ out of the summation, leaving two terms whose weights depend only on index $i$ itself.
>
> Therefore, we only need two Fenwick trees (Binary Indexed Trees) supporting point updates and range sum queries for $\sum \textit{nums}[i]$ and $\sum i \cdot \textit{nums}[i]$, which can also be built in $O(n)$ time.

For a type-2 query $[l, r]$, expand the weighted sum:

$$
\sum_{i=l}^{r} (i - l + 1) \cdot \textit{nums}[i] = \sum_{i=l}^{r} i \cdot \textit{nums}[i] - (l - 1) \sum_{i=l}^{r} \textit{nums}[i]
$$

Maintain two Fenwick trees accordingly (using `Float64Array` because values up to $O(n^2 \cdot \max \textit{nums}) \approx 5 \times 10^{14}$ exceed the 32-bit integer range while remaining exact within IEEE-754 double-precision 53-bit safe integers):

- `bit1` maintains prefix sums of the original sequence $\textit{nums}[i]$;
- `bit2` maintains prefix sums of the weighted sequence $i \cdot \textit{nums}[i]$;
- Meanwhile, maintain an array `cur` storing the current value at each index to compute deltas on point updates.

The operations work as follows:

1. **Linear-time construction**: Initialize `bit1[i + 1] = nums[i]` and `bit2[i + 1] = i * nums[i]`, then iterate $i = 1 \dots n$ in increasing order and add node $i$'s value to its immediate parent $p = i + (i \ \& \ -i)$ (if $p \le n$), completing initialization in $O(n)$ time.
2. **Type 1 (Point update)**: Compute the delta $\textit{diff} = \textit{val} - \textit{cur}[i]$. If $\textit{diff} \ne 0$, set `cur[i] = val`, add `diff` at index $i$ in `bit1`, and add `i * diff` at index $i$ in `bit2`.
3. **Type 2 (Range query)**: Compute $\textit{sum}_1 = \text{query}(\textit{bit}_1, r) - \text{query}(\textit{bit}_1, l - 1)$ and $\textit{sum}_2 = \text{query}(\textit{bit}_2, r) - \text{query}(\textit{bit}_2, l - 1)$; the answer is $\textit{sum}_2 - (l - 1) \cdot \textit{sum}_1$.

The time complexity is $O(n + q \log n)$, and the space complexity is $O(n)$ (excluding the output array), where $n$ is the length of `nums` and $q$ is the length of `queries`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与查询操作 queries"]) --> A["将加权和拆项为 ∑ i×nums[i] - (l-1)×∑ nums[i]"]
    A --> B["建立两棵树状数组 bit1 维护 nums[i]、bit2 维护 i×nums[i]"]
    B --> C{"当前操作是修改还是查询?"}
    C -->|"单点修改"| D["按差值 delta 与 i×delta 同步更新 bit1 和 bit2"]
    C -->|"区间查询"| E["查询 [l, r] 两树状数组前缀和并按公式组合输出"]
    D --> C
    E --> C
    C -->|"处理完毕"| Z(["返回全部查询答案"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4128 Weighted Range Sum Queries.js](./4128%20Weighted%20Range%20Sum%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/weighted-range-sum-queries/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var rangeWeightedSum = function(nums, queries) {
  const n = nums.length;
  const cur = Int32Array.from(nums);
  const bit1 = new Float64Array(n + 1);
  const bit2 = new Float64Array(n + 1);

  for (let i = 0; i < n; i++) {
    bit1[i + 1] = nums[i];
    bit2[i + 1] = i * nums[i];
  }
  for (let i = 1; i <= n; i++) {
    const p = i + (i & -i);
    if (p <= n) {
      bit1[p] += bit1[i];
      bit2[p] += bit2[i];
    }
  }

  function add(bit, i, val) {
    for (i++; i <= n; i += i & -i) bit[i] += val;
  }

  function query(bit, i) {
    let sum = 0;
    for (i++; i > 0; i -= i & -i) sum += bit[i];
    return sum;
  }

  const result = [];
  for (let q = 0; q < queries.length; q++) {
    const queryItem = queries[q];
    if (queryItem[0] === 2) {
      const l = queryItem[1], r = queryItem[2];
      const sum1 = query(bit1, r) - query(bit1, l - 1);
      const sum2 = query(bit2, r) - query(bit2, l - 1);
      result.push(sum2 - (l - 1) * sum1);
    } else {
      const i = queryItem[1], val = queryItem[2];
      const diff = val - cur[i];
      if (diff !== 0) {
        cur[i] = val;
        add(bit1, i, diff);
        add(bit2, i, i * diff);
      }
    }
  }
  return result;
};
```

### Go

> 源码：[4128 Weighted Range Sum Queries.go](./4128%20Weighted%20Range%20Sum%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/weighted-range-sum-queries/description/

type fenwick [][2]int

func (t fenwick) update(i, v int) {
	iv := i * v
	for ; i < len(t); i += i & -i {
		t[i][0] += v
		t[i][1] += iv
	}
}

func (t fenwick) pre(i int) (res [2]int) {
	for ; i > 0; i &= i - 1 {
		res[0] += t[i][0]
		res[1] += t[i][1]
	}
	return
}

func rangeWeightedSum(nums []int, queries [][]int) (ans []int64) {
	t := make(fenwick, len(nums)+1)
	for i, x := range nums {
		t.update(i+1, x)
	}

	for _, q := range queries {
		if q[0] == 1 {
			i, v := q[1], q[2]
			t.update(i+1, v-nums[i])
			nums[i] = v
		} else {
			l, r := q[1], q[2]
			sl := t.pre(l)
			sr := t.pre(r + 1)
			ans = append(ans, int64(sr[1]-sl[1]-l*(sr[0]-sl[0])))
		}
	}

	return
}
```

### Rust

> 源码：[4128 Weighted Range Sum Queries.rs](./4128%20Weighted%20Range%20Sum%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/weighted-range-sum-queries/description/

struct Fenwick {
    tree: Vec<[i64; 2]>,
}

impl Fenwick {
    fn new(n: usize) -> Self {
        Self {
            tree: vec![[0; 2]; n + 1],
        }
    }

    fn update(&mut self, mut i: usize, v: i64) {
        let iv = (i as i64) * v;
        while i < self.tree.len() {
            self.tree[i][0] += v;
            self.tree[i][1] += iv;
            i += i & i.wrapping_neg();
        }
    }

    fn pre(&self, mut i: usize) -> [i64; 2] {
        let mut res = [0i64; 2];
        while i > 0 {
            res[0] += self.tree[i][0];
            res[1] += self.tree[i][1];
            i &= i - 1;
        }
        res
    }
}

impl Solution {
    pub fn range_weighted_sum(mut nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i64> {
        let mut bit = Fenwick::new(nums.len());
        for (i, &x) in nums.iter().enumerate() {
            bit.update(i + 1, x as i64);
        }

        let mut ans = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let i = q[1] as usize;
                let v = q[2];
                bit.update(i + 1, v as i64 - nums[i] as i64);
                nums[i] = v;
            } else {
                let l = q[1] as usize;
                let r = q[2] as usize;
                let sl = bit.pre(l);
                let sr = bit.pre(r + 1);
                ans.push(sr[1] - sl[1] - (l as i64) * (sr[0] - sl[0]));
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #4128](https://leetcode.cn/problems/weighted-range-sum-queries/description/) · [LeetCode #4128](https://leetcode.com/problems/weighted-range-sum-queries/description/)。
