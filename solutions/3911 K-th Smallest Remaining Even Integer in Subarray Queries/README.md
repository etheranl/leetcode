# [3911. 移除子数组元素后第 K 小偶数 (K-th Smallest Remaining Even Integer in Subarray Queries)](https://leetcode.cn/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/description/) | 源码：[JavaScript](./3911%20K-th%20Smallest%20Remaining%20Even%20Integer%20in%20Subarray%20Queries.js) · [Go](./3911%20K-th%20Smallest%20Remaining%20Even%20Integer%20in%20Subarray%20Queries.go) · [Rust](./3911%20K-th%20Smallest%20Remaining%20Even%20Integer%20in%20Subarray%20Queries.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，其中 <code>nums</code> 是 <strong>严格递增</strong> 的。</p>

<p>另给你一个二维整数数组 <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>, k<sub>i</sub>]</code>。</p>

<p>对于每个查询 <code>[l<sub>i</sub>, r<sub>i</sub>, k<sub>i</sub>]</code>：</p>

<ul>
	<li>考虑 <strong>子数组</strong> <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code></li>
	<li>从 <strong>无限</strong> 的所有 <strong>正偶数</strong> 序列中：<code>2, 4, 6, 8, 10, 12, 14, ...</code></li>
	<li><strong>移除</strong> 所有出现在 <strong>子数组</strong> <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code> 中的元素。</li>
	<li>找到移除后序列中剩余的第 <code>k<sub>i</sub></code> 个 <strong>最小整数</strong>。</li>
</ul>

<p>返回一个整数数组 <code>ans</code>，其中 <code>ans[i]</code> 是第 <code>i</code> 个查询的结果。</p>

<p><strong>子数组</strong> 是数组中连续的 <b>非空</b> 元素序列。</p>

<p>如果数组中的每个元素都 <strong>严格大于</strong> 它的 <strong>前一个</strong> 元素（如果存在），则称该数组是 <strong>严格递增</strong> 的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,7], queries = [[0,2,1],[1,1,2],[0,0,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,6,6]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>queries[i]</code></th>
			<th style="border: 1px solid black;"><code>nums[l<sub>i</sub>..r<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;">移除的<br />
			偶数</th>
			<th style="border: 1px solid black;">剩余的<br />
			偶数</th>
			<th style="border: 1px solid black;"><code>k<sub>i</sub></code></th>
			<th style="border: 1px solid black;"><code>ans[i]</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[0, 2, 1]</td>
			<td style="border: 1px solid black;">[1, 4, 7]</td>
			<td style="border: 1px solid black;">[4]</td>
			<td style="border: 1px solid black;">2, 6, 8, ...</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1, 1, 2]</td>
			<td style="border: 1px solid black;">[4]</td>
			<td style="border: 1px solid black;">[4]</td>
			<td style="border: 1px solid black;">2, 6, 8, ...</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[0, 0, 3]</td>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">2, 4, 6, ...</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">6</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [2, 6, 6]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,5,8], queries = [[0,1,2],[1,2,1],[0,2,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[6,2,12]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>queries[i]</code></th>
			<th style="border: 1px solid black;"><code>nums[l<sub>i</sub>..r<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;">移除的<br />
			偶数</th>
			<th style="border: 1px solid black;">剩余的<br />
			偶数</th>
			<th style="border: 1px solid black;"><code>k<sub>i</sub></code></th>
			<th style="border: 1px solid black;"><code>ans[i]</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[0, 1, 2]</td>
			<td style="border: 1px solid black;">[2, 5]</td>
			<td style="border: 1px solid black;">[2]</td>
			<td style="border: 1px solid black;">4, 6, 8, ...</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1, 2, 1]</td>
			<td style="border: 1px solid black;">[5, 8]</td>
			<td style="border: 1px solid black;">[8]</td>
			<td style="border: 1px solid black;">2, 4, 6, ...</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[0, 2, 4]</td>
			<td style="border: 1px solid black;">[2, 5, 8]</td>
			<td style="border: 1px solid black;">[2, 8]</td>
			<td style="border: 1px solid black;">4, 6, 10, 12, ...</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">12</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [6, 2, 12]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,6], queries = [[0,1,1],[1,1,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,8]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>queries[i]</code></th>
			<th style="border: 1px solid black;"><code>nums[l<sub>i</sub>..r<sub>i</sub>]</code></th>
			<th style="border: 1px solid black;">移除的<br />
			偶数</th>
			<th style="border: 1px solid black;">剩余的<br />
			偶数</th>
			<th style="border: 1px solid black;"><code>k<sub>i</sub></code></th>
			<th style="border: 1px solid black;"><code>ans[i]</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[0, 1, 1]</td>
			<td style="border: 1px solid black;">[3, 6]</td>
			<td style="border: 1px solid black;">[6]</td>
			<td style="border: 1px solid black;">2, 4, 8, ...</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1, 1, 3]</td>
			<td style="border: 1px solid black;">[6]</td>
			<td style="border: 1px solid black;">[6]</td>
			<td style="border: 1px solid black;">2, 4, 8, ...</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">8</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [2, 8]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code> 是严格递增的</li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>, k<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; nums.length</code></li>
	<li><code>1 &lt;= k<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 对每个询问枚举正偶数并检查是否落在子数组中，在 $n,q\le 10^5$ 且 $k_i$ 可达 $10^9$ 时不可行。 $\textit{nums}$ 严格递增，子数组内被移除的偶数是一段有序集合。
>
> 第 $k$ 个剩余正偶数等于在序列 $2,4,6,\ldots$ 中跳过该段偶数后的第 $k$ 项。因此关键在于快速统计区间内偶数的个数，并据此把 $2k$ 向右平移相应位置。
>
> 仓库中该题尚无实现代码，思考止于上述归约，具体结构需在线性对数时间内支持区间偶数计数与定位。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Listing positive evens and testing membership in each query subarray fails for $n,q\le 10^5$ and $k_i$ up to $10^9$. Because $\textit{nums}$ is strictly increasing, the evens removed from a subarray form a contiguous ordered set.
>
> The $k$-th remaining positive even is $2k$ shifted right by the number of removed evens that are at most that candidate. The problem therefore reduces to counting evens inside an index range and adjusting the rank accordingly.
>
> This directory has no implemented solution yet, so the walkthrough stops at that reduction; any concrete structure must answer those range counts in near-logarithmic time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入递增数组 nums 与查询 [l, r, k]"]) --> A["预处理偶数个数前缀和数组 prefix"]
    A --> B["对每次查询计算区间内可能被移走的偶数，定位第 k 个剩余正偶数"]
    B --> C["在值域或区间下标上二分，统计 ≤ 候选值的区间内偶数个数 c"]
    C --> D["比较候选偶数位置与 k + c，确定第 k 个未被移除正偶数"]
    D --> Z(["汇总所有查询答案返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3911 K-th Smallest Remaining Even Integer in Subarray Queries.js](./3911%20K-th%20Smallest%20Remaining%20Even%20Integer%20in%20Subarray%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var kthRemainingInteger = function(nums, queries) {
  const n = nums.length;
  const prefix = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + ((nums[i] & 1) === 0 ? 1 : 0);
  }
  const ans = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const l = queries[i][0];
    const r = queries[i][1];
    const k = queries[i][2];
    const base = prefix[l];
    let left = l, right = r;
    while (left <= right) {
      const mid = (left + right) >> 1;
      if ((nums[mid] >> 1) < k + (prefix[mid + 1] - base)) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    ans[i] = 2 * (k + (prefix[right + 1] - base));
  }
  return ans;
};
```

### Go

> 源码：[3911 K-th Smallest Remaining Even Integer in Subarray Queries.go](./3911%20K-th%20Smallest%20Remaining%20Even%20Integer%20in%20Subarray%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/description/

import "sort"
func kthRemainingInteger1(nums []int, queries [][]int) []int {
	// 记录所有偶数的下标
	evenPos := []int{}
	for i, x := range nums {
		if x%2 == 0 {
			evenPos = append(evenPos, i)
		}
	}

	ans := make([]int, len(queries))
	for i, q := range queries {
		// 找到询问对应的 evenPos 的子数组
		l := sort.SearchInts(evenPos, q[0])
		r := sort.SearchInts(evenPos, q[1]+1)
		pos := evenPos[l:r]
		k := q[2]

		// 二分答案是第几个正偶数
		// 二分下界：至少是第 k 个正偶数
		// 二分上界：至多是第 k+len(pos) 个正偶数
		left, right := k, k+len(pos)
		res := left + sort.Search(right-left, func(x int) bool {
			x += left
			// 计算子数组中的 <= x*2 的偶数个数
			j := sort.Search(len(pos), func(j int) bool { return nums[pos[j]] > x*2 })
			return x-j >= k
		})
		ans[i] = res * 2 // 答案是第 res 个正偶数
	}
	return ans
}

func kthRemainingInteger(nums []int, queries [][]int) []int {
	// 记录所有偶数的下标
	evenPos := []int{}
	for i, x := range nums {
		if x%2 == 0 {
			evenPos = append(evenPos, i)
		}
	}

	ans := make([]int, len(queries))
	for i, q := range queries {
		// 找到询问对应的 evenPos 的子数组
		l := sort.SearchInts(evenPos, q[0])
		r := sort.SearchInts(evenPos, q[1]+1)
		pos := evenPos[l:r]
		k := q[2]

		// 推导过程见 1539 题解
		j := sort.Search(len(pos), func(j int) bool {
			return nums[pos[j]]/2-1-j >= k
		})
		ans[i] = (j + k) * 2
	}
	return ans
}
```

### Rust

> 源码：[3911 K-th Smallest Remaining Even Integer in Subarray Queries.rs](./3911%20K-th%20Smallest%20Remaining%20Even%20Integer%20in%20Subarray%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/description/

impl Solution {
    pub fn kth_remaining_integer(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let even_pos: Vec<usize> = nums
            .iter()
            .enumerate()
            .filter_map(|(i, &x)| if x % 2 == 0 { Some(i) } else { None })
            .collect();

        let mut ans = Vec::with_capacity(queries.len());
        for q in queries {
            let l = even_pos.partition_point(|&idx| idx < q[0] as usize);
            let r = even_pos.partition_point(|&idx| idx <= q[1] as usize);
            let pos = &even_pos[l..r];
            let k = q[2] as i64;

            let mut lo = 0usize;
            let mut hi = pos.len();
            while lo < hi {
                let mid = lo + (hi - lo) / 2;
                if (nums[pos[mid]] as i64) / 2 - 1 - (mid as i64) >= k {
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }
            ans.push(((lo as i64 + k) * 2) as i32);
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
- 题目来源：[力扣中文 #3911](https://leetcode.cn/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/description/) · [LeetCode #3911](https://leetcode.com/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/description/)。
