# [3636. 查询超过阈值频率最高元素 (Threshold Majority Queries)](https://leetcode.cn/problems/threshold-majority-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`分治`、`计数`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/threshold-majority-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/threshold-majority-queries/description/) | 源码：[JavaScript](./3636%20Threshold%20Majority%20Queries.js) · [Go](./3636%20Threshold%20Majority%20Queries.go) · [Rust](./3636%20Threshold%20Majority%20Queries.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个查询数组 <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>, threshold<sub>i</sub>]</code>。</p>

<p>返回一个整数数组 <code data-end="33" data-start="28">ans</code>，其中 <code data-end="48" data-start="40">ans[i]</code> 等于子数组 <code data-end="102" data-start="89">nums[l<sub>i</sub>...r<sub>i</sub>]</code> 中出现&nbsp;<strong>至少</strong> <code data-end="137" data-start="125">threshold<sub>i</sub></code> 次的元素，选择频率&nbsp;<strong>最高&nbsp;</strong>的元素（如果频率相同则选择&nbsp;<strong>最小&nbsp;</strong>的元素），如果不存在这样的元素则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,2,2,1,1], queries = [[0,5,4],[0,3,3],[2,3,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,-1,2]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="left" style="border: 1px solid black;">查询</th>
			<th align="left" style="border: 1px solid black;">子数组</th>
			<th align="left" style="border: 1px solid black;">阈值</th>
			<th align="left" style="border: 1px solid black;">频率表</th>
			<th align="left" style="border: 1px solid black;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="left" style="border: 1px solid black;">[0, 5, 4]</td>
			<td align="left" style="border: 1px solid black;">[1, 1, 2, 2, 1, 1]</td>
			<td align="left" style="border: 1px solid black;">4</td>
			<td align="left" style="border: 1px solid black;">1 → 4, 2 → 2</td>
			<td align="left" style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td align="left" style="border: 1px solid black;">[0, 3, 3]</td>
			<td align="left" style="border: 1px solid black;">[1, 1, 2, 2]</td>
			<td align="left" style="border: 1px solid black;">3</td>
			<td align="left" style="border: 1px solid black;">1 → 2, 2 → 2</td>
			<td align="left" style="border: 1px solid black;">-1</td>
		</tr>
		<tr>
			<td align="left" style="border: 1px solid black;">[2, 3, 2]</td>
			<td align="left" style="border: 1px solid black;">[2, 2]</td>
			<td align="left" style="border: 1px solid black;">2</td>
			<td align="left" style="border: 1px solid black;">2 → 2</td>
			<td align="left" style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,2,3,2,3,2,3], queries = [[0,6,4],[1,5,2],[2,4,1],[3,3,1]]</span></p>

<p><strong>输出：</strong><span class="example-io">[3,2,3,2]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="left" style="border: 1px solid black;">查询</th>
			<th align="left" style="border: 1px solid black;">子数组</th>
			<th align="left" style="border: 1px solid black;">阈值</th>
			<th align="left" style="border: 1px solid black;">频率表</th>
			<th align="left" style="border: 1px solid black;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="left" style="border: 1px solid black;">[0, 6, 4]</td>
			<td align="left" style="border: 1px solid black;">[3, 2, 3, 2, 3, 2, 3]</td>
			<td align="left" style="border: 1px solid black;">4</td>
			<td align="left" style="border: 1px solid black;">3 → 4, 2 → 3</td>
			<td align="left" style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td align="left" style="border: 1px solid black;">[1, 5, 2]</td>
			<td align="left" style="border: 1px solid black;">[2, 3, 2, 3, 2]</td>
			<td align="left" style="border: 1px solid black;">2</td>
			<td align="left" style="border: 1px solid black;">2 → 3, 3 → 2</td>
			<td align="left" style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td align="left" style="border: 1px solid black;">[2, 4, 1]</td>
			<td align="left" style="border: 1px solid black;">[3, 2, 3]</td>
			<td align="left" style="border: 1px solid black;">1</td>
			<td align="left" style="border: 1px solid black;">3 → 2, 2 → 1</td>
			<td align="left" style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td align="left" style="border: 1px solid black;">[3, 3, 1]</td>
			<td align="left" style="border: 1px solid black;">[2]</td>
			<td align="left" style="border: 1px solid black;">1</td>
			<td align="left" style="border: 1px solid black;">2 → 1</td>
			<td align="left" style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li data-end="51" data-start="19"><code data-end="49" data-start="19">1 &lt;= nums.length == n &lt;= 10<sup>4</sup></code></li>
	<li data-end="82" data-start="54"><code data-end="80" data-start="54">1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li data-end="120" data-start="85"><code data-end="118" data-start="85">1 &lt;= queries.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li data-end="195" data-start="123"><code data-end="193" data-is-only-node="" data-start="155">queries[i] = [l<sub>i</sub>, r<sub>i</sub>, threshold<sub>i</sub>]</code></li>
	<li data-end="221" data-start="198"><code data-end="219" data-start="198">0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; n</code></li>
	<li data-end="259" data-is-last-node="" data-start="224"><code data-end="259" data-is-last-node="" data-start="224">1 &lt;= threshold<sub>i</sub> &lt;= r<sub>i</sub> - l<sub>i</sub> + 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次询问区间内出现次数不少于 $\textit{threshold}$ 的众数（并列取较大值）。 $n\le 10^4$、 $q\le 5\times 10^4$，暴力计数偏紧。
>
> 值域离散化后，可用莫队按左右端点分块，在移动窗口时维护频次数组与「达到阈值的候选」。阈值随询问变化，需按阈值再分桶或在块内回滚。
>
> 另一种实现是对每个询问在值域上二分「出现次数」，用主席树查区间第 $k$ 大的频率；但莫队更贴近阈值比较。移动指针时增减频次并更新答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each query asks for the mode of a range among values that occur at least $\textit{threshold}$ times, breaking ties toward the larger value. $n\le 10^4$ and $q\le 5\times 10^4$ make a naive recount tight.
>
> After compressing values, Mo's algorithm moves a window while maintaining frequencies and the candidates that meet the threshold. Thresholds differ per query, so bucket by threshold or roll back inside a block.
>
> A Fenwick/chairman-tree alternative binary-searches a frequency cutoff. Either way, answers are produced by incrementing and decrementing frequencies as the pointers move.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与区间阈值查询"]) --> A["离散化 nums 值域并按莫队分块规则排序查询"]
    A --> B["移动左右指针增减元素频次数组 cnt"]
    B --> C["维护当前区间最大频次及对应元素候选"]
    C --> D["处理完当前查询若最大频次 ≥ threshold 则记录众数"]
    D --> E{"所有查询处理完毕?"}
    E -->|"否"| A
    E -->|"是"| Z(["按原查询顺序返回结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3636 Threshold Majority Queries.js](./3636%20Threshold%20Majority%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/threshold-majority-queries/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var subarrayMajority = function(nums, queries) {
  const n = nums.length;
  const qLen = queries.length;

  const sortedNums = Array.from(new Set(nums)).sort((a, b) => a - b);
  const valToIdx = new Map();
  for (let i = 0; i < sortedNums.length; i++) {
    valToIdx.set(sortedNums[i], i);
  }

  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    arr[i] = valToIdx.get(nums[i]);
  }

  const B = Math.max(1, Math.floor(n / Math.sqrt(qLen)));
  const numBlocks = Math.floor((n - 1) / B) + 1;
  const buckets = Array.from({ length: numBlocks }, () => []);
  const ans = new Array(qLen).fill(-1);
  const cnt = new Int32Array(sortedNums.length);

  for (let qi = 0; qi < qLen; qi++) {
    const l = queries[qi][0];
    const r = queries[qi][1];
    const t = queries[qi][2];
    const bl = Math.floor(l / B);
    const br = Math.floor(r / B);
    if (bl === br) {
      let bestFreq = 0;
      let bestIdx = 0;
      for (let i = l; i <= r; i++) {
        const v = arr[i];
        const c = ++cnt[v];
        if (c > bestFreq || (c === bestFreq && v < bestIdx)) {
          bestFreq = c;
          bestIdx = v;
        }
      }
      ans[qi] = bestFreq >= t ? sortedNums[bestIdx] : -1;
      for (let i = l; i <= r; i++) cnt[arr[i]] = 0;
    } else {
      buckets[bl].push(qi);
    }
  }

  for (let b = 0; b < numBlocks; b++) {
    const bucket = buckets[b];
    if (bucket.length === 0) continue;
    bucket.sort((a, c) => queries[a][1] - queries[c][1]);

    const blockEnd = (b + 1) * B;
    let rPtr = blockEnd;
    let bestFreq = 0;
    let bestIdx = 0;

    for (let k = 0; k < bucket.length; k++) {
      const qi = bucket[k];
      const l = queries[qi][0];
      const r = queries[qi][1];
      const t = queries[qi][2];

      while (rPtr <= r) {
        const v = arr[rPtr++];
        const c = ++cnt[v];
        if (c > bestFreq || (c === bestFreq && v < bestIdx)) {
          bestFreq = c;
          bestIdx = v;
        }
      }

      const savedFreq = bestFreq;
      const savedIdx = bestIdx;

      for (let i = blockEnd - 1; i >= l; i--) {
        const v = arr[i];
        const c = ++cnt[v];
        if (c > bestFreq || (c === bestFreq && v < bestIdx)) {
          bestFreq = c;
          bestIdx = v;
        }
      }

      ans[qi] = bestFreq >= t ? sortedNums[bestIdx] : -1;

      for (let i = l; i < blockEnd; i++) {
        cnt[arr[i]]--;
      }
      bestFreq = savedFreq;
      bestIdx = savedIdx;
    }

    for (let i = blockEnd; i < rPtr; i++) {
      cnt[arr[i]] = 0;
    }
  }

  return ans;
};
```

### Go

> 源码：[3636 Threshold Majority Queries.go](./3636%20Threshold%20Majority%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/threshold-majority-queries/description/

import (
	"cmp"
	"math"
	"slices"
	"sort"
)
func subarrayMajority(nums []int, queries [][]int) []int {
	n, m := len(nums), len(queries)

	a := slices.Clone(nums)
	slices.Sort(a)
	a = slices.Compact(a)
	indexToValue := make([]int, n)
	for i, x := range nums {
		indexToValue[i] = sort.SearchInts(a, x)
	}

	cnt := make([]int, len(a)+1)
	maxCnt, minVal := 0, 0
	add := func(i int) {
		v := indexToValue[i]
		cnt[v]++
		c := cnt[v]
		x := nums[i]
		if c > maxCnt {
			maxCnt, minVal = c, x
		} else if c == maxCnt {
			minVal = min(minVal, x)
		}
	}

	ans := make([]int, m)
	blockSize := int(math.Ceil(float64(n) / math.Sqrt(float64(m*2))))
	type query struct{ bid, l, r, threshold, qid int } // [l,r) 左闭右开
	qs := []query{}
	for i, q := range queries {
		l, r, threshold := q[0], q[1]+1, q[2] // 左闭右开
		// 大区间离线（保证 l 和 r 不在同一个块中）
		if r-l > blockSize {
			qs = append(qs, query{l / blockSize, l, r, threshold, i})
			continue
		}
		// 小区间暴力
		for j := l; j < r; j++ {
			add(j)
		}
		if maxCnt >= threshold {
			ans[i] = minVal
		} else {
			ans[i] = -1
		}
		// 重置数据
		for _, v := range indexToValue[l:r] {
			cnt[v]--
		}
		maxCnt = 0
	}

	slices.SortFunc(qs, func(a, b query) int { return cmp.Or(a.bid-b.bid, a.r-b.r) })

	var r int
	for i, q := range qs {
		l0 := (q.bid + 1) * blockSize
		if i == 0 || q.bid > qs[i-1].bid { // 遍历到一个新的块
			r = l0 // 右端点移动的起点
			// 重置数据
			clear(cnt)
			maxCnt = 0
		}

		// 右端点从 r 移动到 q.r（q.r 不计入）
		for ; r < q.r; r++ {
			add(r)
		}

		// 左端点从 l0 移动到 q.l（l0 不计入）
		tmpMaxCnt, tmpMinVal := maxCnt, minVal
		for l := q.l; l < l0; l++ {
			add(l)
		}
		if maxCnt >= q.threshold {
			ans[q.qid] = minVal
		} else {
			ans[q.qid] = -1
		}

		// 回滚
		maxCnt, minVal = tmpMaxCnt, tmpMinVal
		for _, v := range indexToValue[q.l:l0] {
			cnt[v]--
		}
	}
	return ans
}
```

### Rust

> 源码：[3636 Threshold Majority Queries.rs](./3636%20Threshold%20Majority%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/threshold-majority-queries/description/

impl Solution {
    pub fn subarray_majority(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        let m = queries.len();

        let mut a = nums.clone();
        a.sort_unstable();
        a.dedup();
        let index_to_value: Vec<usize> = nums
            .iter()
            .map(|&x| a.binary_search(&x).unwrap())
            .collect();

        let mut cnt = vec![0i32; a.len() + 1];
        let mut max_cnt = 0i32;
        let mut min_val = 0i32;

        let add = |i: usize, cnt: &mut [i32], max_cnt: &mut i32, min_val: &mut i32| {
            let v = index_to_value[i];
            cnt[v] += 1;
            let c = cnt[v];
            let x = nums[i];
            if c > *max_cnt {
                *max_cnt = c;
                *min_val = x;
            } else if c == *max_cnt {
                *min_val = (*min_val).min(x);
            }
        };

        let mut ans = vec![0i32; m];
        let block_size = ((n as f64) / ((m * 2) as f64).sqrt()).ceil().max(1.0) as usize;

        #[derive(Clone, Copy)]
        struct Query {
            bid: usize,
            l: usize,
            r: usize,
            threshold: i32,
            qid: usize,
        }

        let mut qs = Vec::new();
        for (i, q) in queries.iter().enumerate() {
            let l = q[0] as usize;
            let r = q[1] as usize + 1;
            let threshold = q[2];
            if r - l > block_size {
                qs.push(Query {
                    bid: l / block_size,
                    l,
                    r,
                    threshold,
                    qid: i,
                });
                continue;
            }
            for j in l..r {
                add(j, &mut cnt, &mut max_cnt, &mut min_val);
            }
            ans[i] = if max_cnt >= threshold { min_val } else { -1 };
            for &v in &index_to_value[l..r] {
                cnt[v] -= 1;
            }
            max_cnt = 0;
        }

        qs.sort_unstable_by_key(|q| (q.bid, q.r));

        let mut r = 0usize;
        for i in 0..qs.len() {
            let q = qs[i];
            let l0 = (q.bid + 1) * block_size;
            if i == 0 || q.bid > qs[i - 1].bid {
                r = l0;
                cnt.fill(0);
                max_cnt = 0;
            }
            while r < q.r {
                add(r, &mut cnt, &mut max_cnt, &mut min_val);
                r += 1;
            }
            let (tmp_max_cnt, tmp_min_val) = (max_cnt, min_val);
            for l in q.l..l0 {
                add(l, &mut cnt, &mut max_cnt, &mut min_val);
            }
            ans[q.qid] = if max_cnt >= q.threshold { min_val } else { -1 };
            max_cnt = tmp_max_cnt;
            min_val = tmp_min_val;
            for &v in &index_to_value[q.l..l0] {
                cnt[v] -= 1;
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
- 题目来源：[力扣中文 #3636](https://leetcode.cn/problems/threshold-majority-queries/description/) · [LeetCode #3636](https://leetcode.com/problems/threshold-majority-queries/description/)。
