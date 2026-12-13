# [3762. 使数组元素相等的最小操作次数 (Minimum Operations to Equalize Subarrays)](https://leetcode.cn/problems/minimum-operations-to-equalize-subarrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`数学`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-equalize-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-equalize-subarrays/description/) | 源码：[JavaScript](./3762%20Minimum%20Operations%20to%20Equalize%20Subarrays.js) · [Go](./3762%20Minimum%20Operations%20to%20Equalize%20Subarrays.go) · [Rust](./3762%20Minimum%20Operations%20to%20Equalize%20Subarrays.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>在一次操作中，你可以恰好将 <code>nums</code> 中的某个元素&nbsp;<strong>增加或减少</strong>&nbsp;<code>k</code>&nbsp;。</p>

<p>还给定一个二维整数数组 <code>queries</code>，其中每个 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code>。</p>

<p>对于每个查询，找到将&nbsp;<strong>子数组</strong> <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code> 中的&nbsp;<strong>所有&nbsp;</strong>元素变为相等所需的&nbsp;<strong>最小&nbsp;</strong>操作次数。如果无法实现，返回 <code>-1</code>。</p>

<p>返回一个数组 <code>ans</code>，其中 <code>ans[i]</code> 是第 <code>i</code> 个查询的答案。</p>

<p><strong>子数组&nbsp;</strong>是数组中一个连续、<strong>非空&nbsp;</strong>的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,7], k = 3, queries = [[0,1],[0,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,2]</span></p>

<p><strong>解释：</strong></p>

<p>一种最优操作方式：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>[l<sub>i</sub>, r<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;"><code>nums[l<sub>i</sub>..r<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;">可行性</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">最终<br />
			<code>nums[l<sub>i</sub>..r<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;"><code>ans[i]</code></th>
		</tr>
	</tbody>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[0, 1]</td>
			<td style="border: 1px solid black;">[1, 4]</td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;"><code>nums[0] + k = 1 + 3 = 4 = nums[1]</code></td>
			<td style="border: 1px solid black;">[4, 4]</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0, 2]</td>
			<td style="border: 1px solid black;">[1, 4, 7]</td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;"><code>nums[0] + k = 1 + 3 = 4 = nums[1]</code><br />
			<code>nums[2] - k = 7 - 3 = 4 = nums[1]</code></td>
			<td style="border: 1px solid black;">[4, 4, 4]</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [1, 2]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,4], k = 2, queries = [[0,2],[0,0],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,0,1]</span></p>

<p><strong>解释：</strong></p>

<p>一种最优操作方式：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>[l<sub>i</sub>, r<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;"><code>nums[l<sub>i</sub>..r<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;">可行性</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">最终<br />
			<code>nums[l<sub>i</sub>..r<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;"><code>ans[i]</code></th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[0, 2]</td>
			<td style="border: 1px solid black;">[1, 2, 4]</td>
			<td style="border: 1px solid black;">否</td>
			<td style="border: 1px solid black;">-</td>
			<td style="border: 1px solid black;">[1, 2, 4]</td>
			<td style="border: 1px solid black;">-1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0, 0]</td>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">已相等</td>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[1, 2]</td>
			<td style="border: 1px solid black;">[2, 4]</td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;"><code>nums[1] + k = 2 + 2 = 4 = nums[2]</code></td>
			<td style="border: 1px solid black;">[4, 4]</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [-1, 0, 1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 4 × 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 4 × 10<sup>4</sup></code></li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次把某个数加减 $k$，能变成相等当且仅当区间内所有数模 $k$ 相同；目标值应取中位数以使操作次数最少。询问较多，可按模 $k$ 分组后，在每组的有序位置上用前缀和回答「把区间都改到某个值」的代价。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Adding or subtracting $k$ can equalize a range iff every value shares the same residue modulo $k$; the cheapest target is a median. With many queries we group indices by residue, then answer each range with prefix sums on the sorted values of that group.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, k 与查询 queries"]) --> A["预处理相邻同余前缀和以 O(1) 判定区间同余"]
    A --> B["建立主席树/划分结构维护区间元素个数与总和"]
    B --> C{"处理查询 [l, r]?"}
    C -->|"是"| D{"区间内所有数模 k 同余?"}
    D -->|"否"| E["记录答案 -1 无法相等"]
    E --> C
    D -->|"是"| F["查区间中位数及左右两侧和，算最小操作次数"]
    F --> C
    C -->|"否"| Z(["返回所有查询答案"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3762 Minimum Operations to Equalize Subarrays.js](./3762%20Minimum%20Operations%20to%20Equalize%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} queries
 * @return {number[]}
 */
var minOperations = function(nums, k, queries) {
    const n = nums.length;
    const prefix = new Int32Array(n + 1);
    const vals = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + (i > 0 && nums[i] % k !== nums[i - 1] % k ? 1 : 0);
        vals[i] = Math.floor(nums[i] / k);
    }

    const sorted = Array.from(vals).sort((a, b) => a - b);
    const uniq = [];
    for (let i = 0; i < n; i++) {
        if (i === 0 || sorted[i] !== sorted[i - 1]) uniq.push(sorted[i]);
    }
    const m = uniq.length;
    const valToIdx = new Map();
    for (let i = 0; i < m; i++) valToIdx.set(uniq[i], i);

    const depth = m > 1 ? Math.ceil(Math.log2(m)) + 2 : 2;
    const maxNodes = n * depth + 2;
    const leftChild = new Int32Array(maxNodes);
    const rightChild = new Int32Array(maxNodes);
    const cnt = new Int32Array(maxNodes);
    const total = new Float64Array(maxNodes);
    const roots = new Int32Array(n + 1);
    let nodeCnt = 1;

    const copyNode = (old) => {
        const nc = nodeCnt++;
        leftChild[nc] = leftChild[old];
        rightChild[nc] = rightChild[old];
        cnt[nc] = cnt[old];
        total[nc] = total[old];
        return nc;
    };

    for (let i = 0; i < n; i++) {
        const x = vals[i];
        const targetIdx = valToIdx.get(x);
        const root = copyNode(roots[i]);
        roots[i + 1] = root;
        let curr = root;
        let l = 0, r = m - 1;
        while (l < r) {
            cnt[curr]++;
            total[curr] += x;
            const mid = (l + r) >> 1;
            if (targetIdx <= mid) {
                const nc = copyNode(leftChild[curr]);
                leftChild[curr] = nc;
                curr = nc;
                r = mid;
            } else {
                const nc = copyNode(rightChild[curr]);
                rightChild[curr] = nc;
                curr = nc;
                l = mid + 1;
            }
        }
        cnt[curr]++;
        total[curr] += x;
    }

    const query = (ql, qr) => {
        let a = roots[ql];
        let b = roots[qr + 1];
        const len = qr - ql + 1;
        let medCnt = (len >> 1) + 1;
        let leftCnt = 0;
        let leftTotal = 0;
        let l = 0, r = m - 1;
        while (l < r) {
            const mid = (l + r) >> 1;
            const c = cnt[leftChild[b]] - cnt[leftChild[a]];
            if (medCnt <= c) {
                a = leftChild[a];
                b = leftChild[b];
                r = mid;
            } else {
                medCnt -= c;
                leftCnt += c;
                leftTotal += total[leftChild[b]] - total[leftChild[a]];
                a = rightChild[a];
                b = rightChild[b];
                l = mid + 1;
            }
        }
        const med = uniq[l];
        const subTotal = total[roots[qr + 1]] - total[roots[ql]];
        return (med * leftCnt - leftTotal) + ((subTotal - leftTotal) - med * (len - leftCnt));
    };

    const qLen = queries.length;
    const ans = new Array(qLen);
    for (let i = 0; i < qLen; i++) {
        const s = queries[i][0];
        const t = queries[i][1];
        ans[i] = prefix[t + 1] - prefix[s + 1] === 0 ? query(s, t) : -1;
    }
    return ans;
};
```

### Go

> 源码：[3762 Minimum Operations to Equalize Subarrays.go](./3762%20Minimum%20Operations%20to%20Equalize%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-subarrays/description/

import (
	"math/bits"
	"slices"
)

func minOperations(nums []int, k int, queries [][]int) []int64 {
	n := len(nums)
	prefix := make([]int, n+1)
	vals := make([]int, n)
	for i := 0; i < n; i++ {
		diff := 0
		if i > 0 && nums[i]%k != nums[i-1]%k {
			diff = 1
		}
		prefix[i+1] = prefix[i] + diff
		vals[i] = nums[i] / k
	}

	sorted := slices.Clone(vals)
	slices.Sort(sorted)
	uniq := make([]int, 0, n)
	for i := 0; i < n; i++ {
		if i == 0 || sorted[i] != sorted[i-1] {
			uniq = append(uniq, sorted[i])
		}
	}
	m := len(uniq)
	valToIdx := make(map[int]int, m)
	for i, v := range uniq {
		valToIdx[v] = i
	}

	depth := 2
	if m > 1 {
		depth = bits.Len(uint(m-1)) + 3
	}
	maxNodes := n*depth + 2
	leftChild := make([]int32, maxNodes)
	rightChild := make([]int32, maxNodes)
	cnt := make([]int32, maxNodes)
	total := make([]int64, maxNodes)
	roots := make([]int32, n+1)
	var nodeCnt int32 = 1

	copyNode := func(old int32) int32 {
		nc := nodeCnt
		nodeCnt++
		leftChild[nc] = leftChild[old]
		rightChild[nc] = rightChild[old]
		cnt[nc] = cnt[old]
		total[nc] = total[old]
		return nc
	}

	for i := 0; i < n; i++ {
		x := vals[i]
		targetIdx := valToIdx[x]
		root := copyNode(roots[i])
		roots[i+1] = root
		curr := root
		l, r := 0, m-1
		for l < r {
			cnt[curr]++
			total[curr] += int64(x)
			mid := (l + r) >> 1
			if targetIdx <= mid {
				nc := copyNode(leftChild[curr])
				leftChild[curr] = nc
				curr = nc
				r = mid
			} else {
				nc := copyNode(rightChild[curr])
				rightChild[curr] = nc
				curr = nc
				l = mid + 1
			}
		}
		cnt[curr]++
		total[curr] += int64(x)
	}

	query := func(ql, qr int) int64 {
		a := roots[ql]
		b := roots[qr+1]
		length := qr - ql + 1
		medCnt := (length >> 1) + 1
		leftCnt := 0
		var leftTotal int64
		l, r := 0, m-1
		for l < r {
			mid := (l + r) >> 1
			c := int(cnt[leftChild[b]] - cnt[leftChild[a]])
			if medCnt <= c {
				a = leftChild[a]
				b = leftChild[b]
				r = mid
			} else {
				medCnt -= c
				leftCnt += c
				leftTotal += total[leftChild[b]] - total[leftChild[a]]
				a = rightChild[a]
				b = rightChild[b]
				l = mid + 1
			}
		}
		med := int64(uniq[l])
		subTotal := total[roots[qr+1]] - total[roots[ql]]
		return (med*int64(leftCnt) - leftTotal) + ((subTotal - leftTotal) - med*int64(length-leftCnt))
	}

	ans := make([]int64, len(queries))
	for i, q := range queries {
		s, t := q[0], q[1]
		if prefix[t+1]-prefix[s+1] == 0 {
			ans[i] = query(s, t)
		} else {
			ans[i] = -1
		}
	}
	return ans
}
```

### Rust

> 源码：[3762 Minimum Operations to Equalize Subarrays.rs](./3762%20Minimum%20Operations%20to%20Equalize%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-subarrays/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32, queries: Vec<Vec<i32>>) -> Vec<i64> {
        #[derive(Clone, Copy, Default)]
        struct Node {
            left: usize,
            right: usize,
            cnt: i32,
            total: i64,
        }

        fn update(
            prev: usize,
            l: usize,
            r: usize,
            idx: usize,
            val: i64,
            nodes: &mut Vec<Node>,
        ) -> usize {
            let cur = nodes.len();
            let p_node = nodes[prev];
            nodes.push(Node {
                left: p_node.left,
                right: p_node.right,
                cnt: p_node.cnt + 1,
                total: p_node.total + val,
            });
            if l < r {
                let mid = (l + r) / 2;
                if idx <= mid {
                    let nl = update(p_node.left, l, mid, idx, val, nodes);
                    nodes[cur].left = nl;
                } else {
                    let nr = update(p_node.right, mid + 1, r, idx, val, nodes);
                    nodes[cur].right = nr;
                }
            }
            cur
        }

        let n = nums.len();
        let mut prefix = vec![0i32; n + 1];
        let mut vals = Vec::with_capacity(n);
        for i in 0..n {
            prefix[i + 1] = prefix[i] + i32::from(i > 0 && nums[i] % k != nums[i - 1] % k);
            vals.push(nums[i] / k);
        }

        let mut uniq = vals.clone();
        uniq.sort_unstable();
        uniq.dedup();
        let m = uniq.len();

        let depth = if m > 1 { m.ilog2() as usize + 3 } else { 2 };
        let mut nodes = Vec::with_capacity(n * depth + 2);
        nodes.push(Node::default());

        let mut roots = vec![0usize; n + 1];
        for i in 0..n {
            let idx = uniq.binary_search(&vals[i]).unwrap();
            roots[i + 1] = update(roots[i], 0, m - 1, idx, vals[i] as i64, &mut nodes);
        }

        queries
            .into_iter()
            .map(|q| {
                let ql = q[0] as usize;
                let qr = q[1] as usize;
                if prefix[qr + 1] - prefix[ql + 1] > 0 {
                    return -1;
                }
                let len = (qr - ql + 1) as i32;
                let mut med_cnt = (len / 2) + 1;
                let mut a = roots[ql];
                let mut b = roots[qr + 1];
                let all_total = nodes[b].total - nodes[a].total;
                let mut left_cnt = 0i64;
                let mut left_total = 0i64;
                let (mut l, mut r) = (0usize, m - 1);
                while l < r {
                    let mid = (l + r) / 2;
                    let la = nodes[a].left;
                    let lb = nodes[b].left;
                    let c = nodes[lb].cnt - nodes[la].cnt;
                    if med_cnt <= c {
                        a = la;
                        b = lb;
                        r = mid;
                    } else {
                        left_cnt += c as i64;
                        left_total += nodes[lb].total - nodes[la].total;
                        med_cnt -= c;
                        a = nodes[a].right;
                        b = nodes[b].right;
                        l = mid + 1;
                    }
                }
                let med_val = uniq[l] as i64;
                let right_cnt = len as i64 - left_cnt;
                let right_total = all_total - left_total;
                (left_cnt * med_val - left_total) + (right_total - right_cnt * med_val)
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3762](https://leetcode.cn/problems/minimum-operations-to-equalize-subarrays/description/) · [LeetCode #3762](https://leetcode.com/problems/minimum-operations-to-equalize-subarrays/description/)。
