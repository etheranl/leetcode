# [3801. 合并有序列表的最小成本 (Minimum Cost to Merge Sorted Lists)](https://leetcode.cn/problems/minimum-cost-to-merge-sorted-lists/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`双指针`、`二分查找`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-merge-sorted-lists/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-merge-sorted-lists/description/) | 源码：[JavaScript](./3801%20Minimum%20Cost%20to%20Merge%20Sorted%20Lists.js) · [Go](./3801%20Minimum%20Cost%20to%20Merge%20Sorted%20Lists.go) · [Rust](./3801%20Minimum%20Cost%20to%20Merge%20Sorted%20Lists.rs)

## 题目描述

<p>给你一个二维整数数组 <code>lists</code>，其中每个 <code>lists[i]</code> 是一个按照&nbsp;<strong>非递减顺序&nbsp;</strong>排序的非空整数数组。</p>

<p>你可以&nbsp;<strong>重复&nbsp;</strong>选择两个列表 <code>a = lists[i]</code> 和 <code>b = lists[j]</code>（<code>i != j</code>），并将它们合并。合并 <code>a</code> 和 <code>b</code> 的&nbsp;<strong>成本&nbsp;</strong>为：</p>

<p><code>len(a) + len(b) + abs(median(a) - median(b))</code>，其中 <code>len</code> 和 <code>median</code> 分别表示列表的长度和中位数。</p>

<p>合并 <code>a</code> 和 <code>b</code> 后，从 <code>lists</code> 中移除 <code>a</code> 和 <code>b</code>，并将新的合并后<strong>&nbsp;有序列表</strong>（元素按从小到大排列）插入到 <code>lists</code> 中的<strong>&nbsp;任意&nbsp;</strong>位置。重复此过程直到只剩下<strong>&nbsp;一个</strong>&nbsp;列表。</p>

<p>返回将所有列表合并为一个有序列表所需的<strong>&nbsp;最小总成本</strong>。</p>

<p>数组的&nbsp;<strong>中位数</strong>&nbsp;是指排序后位于中间的元素。如果数组元素数量为偶数，则取左侧中间元素。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">lists = [[1,3,5],[2,4],[6,7,8]]</span></p>

<p><strong>输出:</strong> <span class="example-io">18</span></p>

<p><strong>解释:</strong></p>

<p>合并 <code>a = [1, 3, 5]</code> 和 <code>b = [2, 4]</code>：</p>

<ul>
	<li><code>len(a) = 3</code>，<code>len(b) = 2</code></li>
	<li><code>median(a) = 3</code>，<code>median(b) = 2</code></li>
	<li><code>cost = len(a) + len(b) + abs(median(a) - median(b)) = 3 + 2 + abs(3 - 2) = 6</code></li>
</ul>

<p>此时 <code>lists</code> 变为 <code>[[1, 2, 3, 4, 5], [6, 7, 8]]</code>。</p>

<p>合并 <code>a = [1, 2, 3, 4, 5]</code> 和 <code>b = [6, 7, 8]</code>：</p>

<ul>
	<li><code>len(a) = 5</code>，<code>len(b) = 3</code></li>
	<li><code>median(a) = 3</code>，<code>median(b) = 7</code></li>
	<li><code>cost = len(a) + len(b) + abs(median(a) - median(b)) = 5 + 3 + abs(3 - 7) = 12</code></li>
</ul>

<p>此时 <code>lists</code> 变为 <code>[[1, 2, 3, 4, 5, 6, 7, 8]]</code>，总成本为 <code>6 + 12 = 18</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">lists = [[1,1,5],[1,4,7,8]]</span></p>

<p><strong>输出:</strong> <span class="example-io">10</span></p>

<p><strong>解释:</strong></p>

<p>合并 <code>a = [1, 1, 5]</code> 和 <code>b = [1, 4, 7, 8]</code>：</p>

<ul>
	<li><code>len(a) = 3</code>，<code>len(b) = 4</code></li>
	<li><code>median(a) = 1</code>，<code>median(b) = 4</code></li>
	<li><code>cost = len(a) + len(b) + abs(median(a) - median(b)) = 3 + 4 + abs(1 - 4) = 10</code></li>
</ul>

<p>此时 <code>lists</code> 变为 <code>[[1, 1, 1, 4, 5, 7, 8]]</code>，总成本为 10。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">lists = [[1],[3]]</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<p>合并 <code>a = [1]</code> 和 <code>b = [3]</code>：</p>

<ul>
	<li><code>len(a) = 1</code>，<code>len(b) = 1</code></li>
	<li><code>median(a) = 1</code>，<code>median(b) = 3</code></li>
	<li><code>cost = len(a) + len(b) + abs(median(a) - median(b)) = 1 + 1 + abs(1 - 3) = 4</code></li>
</ul>

<p>此时 <code>lists</code> 变为 <code>[[1, 3]]</code>，总成本为 4。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">lists = [[1],[1]]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>总成本为 <code>len(a) + len(b) + abs(median(a) - median(b)) = 1 + 1 + abs(1 - 1) = 2</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= lists.length &lt;= 12</code></li>
	<li><code>1 &lt;= lists[i].length &lt;= 500</code></li>
	<li><code>-10<sup>9</sup> &lt;= lists[i][j] &lt;= 10<sup>9</sup></code></li>
	<li><code>lists[i]</code> 按照非递减顺序排序。</li>
	<li><code>lists[i].length</code> 的总和不超过 2000。</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划

> **思考**
>
> 列表个数 $n \le 12$，穷举合并顺序对应卡特兰结构，直接递归会重复计算同一集合。元素总长不超过 $2000$，但顺序本身不可枚举。
>
> 合并代价中的长度与中位数只取决于参与合并的元素集合，与中间合并次序无关。因此一个子集对应唯一的长度与中位数。
>
> 为此用二进制位表示当前尚未合并完的列表集合，先预处理每个非空子集的元素个数与左中位数，再在子集上做区间式转移：把集合拆成两个非空真子集，代价为两边最优值加上中位数差与总长度。
>
> 状态压缩动态规划恰好覆盖全部 $2^n$ 个集合，答案为全集的最优值。

列表个数 $n \le 12$，可以用一个二进制数表示当前选中了哪些列表。

合并两个有序列表得到的仍是它们元素的有序合并，因此一个列表集合的长度和中位数只取决于集合本身，与合并顺序无关。中位数取排序后的左中位数，即第 $\lfloor (\textit{len} + 1)/2 \rfloor$ 小的元素。

预处理每个非空子集 $i$：

- $\textit{cnt}[i]$：子集中的元素个数；
- $\textit{med}[i]$：子集的中位数。对所有出现过的值二分，统计子集中不超过 $\textit{mid}$ 的元素个数是否达到所需排名。

定义 $f[i]$ 表示将子集 $i$ 中的列表全部合并成一个列表的最小代价。若 $i$ 只含一个列表，则 $f[i] = 0$。否则枚举 $i$ 的非空真子集 $j$，令 $k = i \oplus j$：

$$
f[i] = \min_{j \subset i} \big(f[j] + f[k] + |\textit{med}[j] - \textit{med}[k]|\big) + \textit{cnt}[i]
$$

最后一次合并的长度代价恒为 $\textit{cnt}[i]$。答案为 $f[2^n - 1]$。

时间复杂度 $O(3^n + 2^n n \log V \log L)$，空间复杂度 $O(2^n)$。其中 $n$ 是列表个数， $V$ 是不同元素的个数， $L$ 是单个列表的最大长度。

## Solution Explanation (English)

### Solution 1: State Compression DP

> **Thinking**
>
> There are at most $n \le 12$ lists, so enumerating merge orders as Catalan trees repeats the same subsets. Total length is modest, but the order itself cannot be searched.
>
> Length and median of a merge depend only on the multiset of values, not on the intermediate merge sequence. Each subset therefore has a unique length and median.
>
> We represent unused lists as a bit mask, precompute each nonempty subset's count and left median, then DP by splitting a set into two nonempty proper subsets, adding the median gap and the total length.
>
> The $2^n$ subset DP covers every collection; the answer is the cost of the full mask.

The number of lists satisfies $n \le 12$, so a bitmask can represent any subset of lists.

Merging two sorted lists yields the sorted union of their elements, so the length and median of a set of lists depend only on the set itself, not on the merge order. The median is the left middle element after sorting, i.e. the $\lfloor (\textit{len} + 1)/2 \rfloor$-th smallest value.

Precompute for every nonempty subset $i$:

- $\textit{cnt}[i]$: the number of elements in the subset;
- $\textit{med}[i]$: the median of the subset. Binary search over distinct values and count how many elements in the subset are at most $\textit{mid}$.

Let $f[i]$ be the minimum cost to merge all lists in subset $i$ into one list. If $i$ contains a single list, $f[i] = 0$. Otherwise enumerate a nonempty proper subset $j$ of $i$ and let $k = i \oplus j$:

$$
f[i] = \min_{j \subset i} \big(f[j] + f[k] + |\textit{med}[j] - \textit{med}[k]|\big) + \textit{cnt}[i]
$$

The length part of the last merge is always $\textit{cnt}[i]$. The answer is $f[2^n - 1]$.

The time complexity is $O(3^n + 2^n n \log V \log L)$, and the space complexity is $O(2^n)$, where $n$ is the number of lists, $V$ is the number of distinct values, and $L$ is the maximum length of a single list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入至多 12 个有序列表 lists"]) --> A["枚举所有非空二进制掩码预处理总长度与左中位数"]
    A --> B["从小到大枚举子集掩码 mask"]
    B --> C["枚举 mask 的非空真子集划分 s 与 mask^s"]
    C --> D["转移 dp[mask] 取 min(dp[s]+dp[mask^s]+len+|medDiff|)"]
    D --> B
    B -->|"全集状态完成"| Z(["返回 dp[全集]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3801 Minimum Cost to Merge Sorted Lists.js](./3801%20Minimum%20Cost%20to%20Merge%20Sorted%20Lists.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-merge-sorted-lists/description/
 */

/**
 * @param {number[][]} lists
 * @return {number}
 */
var minMergeCost = function(lists) {
  const n = lists.length;
  const all = [];
  for (const list of lists) {
    for (const x of list) all.push(x);
  }
  all.sort((a, b) => a - b);
  const vals = [];
  for (let i = 0; i < all.length; i++) {
    if (i === 0 || all[i] !== all[i - 1]) vals.push(all[i]);
  }

  const upperBound = (arr, x) => {
    let l = 0, r = arr.length;
    while (l < r) {
      const mid = (l + r) >> 1;
      if (arr[mid] <= x) {
        l = mid + 1;
      } else {
        r = mid;
      }
    }
    return l;
  };

  const full = 1 << n;
  const cnt = new Int32Array(full);
  const med = new Int32Array(full);
  for (let mask = 1; mask < full; mask++) {
    const lsb = mask & -mask;
    const bit = 31 - Math.clz32(lsb);
    cnt[mask] = cnt[mask ^ lsb] + lists[bit].length;
    const need = (cnt[mask] + 1) >> 1;
    let l = 0, r = vals.length - 1;
    while (l < r) {
      const mid = (l + r) >> 1;
      const target = vals[mid];
      let le = 0;
      for (let b = mask; b > 0; b &= b - 1) {
        const id = 31 - Math.clz32(b & -b);
        le += upperBound(lists[id], target);
        if (le >= need) break;
      }
      if (le >= need) {
        r = mid;
      } else {
        l = mid + 1;
      }
    }
    med[mask] = vals[l];
  }

  const f = new Float64Array(full).fill(Infinity);
  for (let mask = 1; mask < full; mask++) {
    if ((mask & (mask - 1)) === 0) {
      f[mask] = 0;
      continue;
    }
    let best = Infinity;
    for (let sub = (mask - 1) & mask; sub > 0; sub = (sub - 1) & mask) {
      const other = mask ^ sub;
      if (sub < other) {
        const cand = f[sub] + f[other] + Math.abs(med[sub] - med[other]);
        if (cand < best) best = cand;
      }
    }
    f[mask] = best + cnt[mask];
  }
  return f[full - 1];
};
```

### Go

> 源码：[3801 Minimum Cost to Merge Sorted Lists.go](./3801%20Minimum%20Cost%20to%20Merge%20Sorted%20Lists.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-merge-sorted-lists/description/

func minMergeCost(lists [][]int) int64 {
	n := len(lists)
	set := map[int]struct{}{}
	for _, v := range lists {
		for _, x := range v {
			set[x] = struct{}{}
		}
	}
	vals := make([]int, 0, len(set))
	for x := range set {
		vals = append(vals, x)
	}
	sort.Ints(vals)

	cnt := make([]int, 1<<n)
	med := make([]int, 1<<n)
	for i := 1; i < 1<<n; i++ {
		for j, v := range lists {
			if i>>j&1 == 1 {
				cnt[i] += len(v)
			}
		}
		need := (cnt[i] + 1) / 2
		l, r := 0, len(vals)-1
		for l < r {
			mid := (l + r) >> 1
			le := 0
			for b := i; b > 0; b &= b - 1 {
				id := bits.TrailingZeros(uint(b))
				le += sort.Search(len(lists[id]), func(p int) bool { return lists[id][p] > vals[mid] })
				if le >= need {
					break
				}
			}
			if le >= need {
				r = mid
			} else {
				l = mid + 1
			}
		}
		med[i] = vals[l]
	}

	f := make([]int64, 1<<n)
	for i := range f {
		f[i] = 1e18
	}
	for i := 1; i < 1<<n; i++ {
		if bits.OnesCount(uint(i)) == 1 {
			f[i] = 0
			continue
		}
		for j := (i - 1) & i; j > 0; j = (j - 1) & i {
			k := i ^ j
			if j <= k {
				d := med[j] - med[k]
				if d < 0 {
					d = -d
				}
				f[i] = min(f[i], f[j]+f[k]+int64(d))
			}
		}
		f[i] += int64(cnt[i])
	}
	return f[1<<n-1]
}
```

### Rust

> 源码：[3801 Minimum Cost to Merge Sorted Lists.rs](./3801%20Minimum%20Cost%20to%20Merge%20Sorted%20Lists.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-merge-sorted-lists/description/

impl Solution {
    pub fn min_merge_cost(lists: Vec<Vec<i32>>) -> i64 {
        let n = lists.len();
        let mut vals: Vec<i32> = lists.iter().flatten().copied().collect();
        vals.sort_unstable();
        vals.dedup();

        let total = 1usize << n;
        let mut cnt = vec![0usize; total];
        let mut med = vec![0i32; total];
        for i in 1..total {
            for (j, v) in lists.iter().enumerate() {
                if (i >> j) & 1 == 1 {
                    cnt[i] += v.len();
                }
            }
            let need = (cnt[i] + 1) / 2;
            let (mut l, mut r) = (0, vals.len() - 1);
            while l < r {
                let mid = (l + r) >> 1;
                let mut le = 0;
                let mut b = i;
                while b > 0 {
                    let id = b.trailing_zeros() as usize;
                    le += lists[id].partition_point(|&x| x <= vals[mid]);
                    if le >= need {
                        break;
                    }
                    b &= b - 1;
                }
                if le >= need {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            med[i] = vals[l];
        }

        let mut f = vec![1_000_000_000_000_000_000i64; total];
        for i in 1..total {
            if i.count_ones() == 1 {
                f[i] = 0;
                continue;
            }
            let mut j = (i - 1) & i;
            while j > 0 {
                let k = i ^ j;
                if j <= k {
                    let d = (med[j] as i64 - med[k] as i64).abs();
                    f[i] = f[i].min(f[j] + f[k] + d);
                }
                j = (j - 1) & i;
            }
            f[i] += cnt[i] as i64;
        }
        f[total - 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3801](https://leetcode.cn/problems/minimum-cost-to-merge-sorted-lists/description/) · [LeetCode #3801](https://leetcode.com/problems/minimum-cost-to-merge-sorted-lists/description/)。
