# [3748. 统计稳定子数组的数目 (Count Stable Subarrays)](https://leetcode.cn/problems/count-stable-subarrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-stable-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-stable-subarrays/description/) | 源码：[JavaScript](./3748%20Count%20Stable%20Subarrays.js) · [Go](./3748%20Count%20Stable%20Subarrays.go) · [Rust](./3748%20Count%20Stable%20Subarrays.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果 <code>nums</code> 的一个&nbsp;<strong>子数组&nbsp;</strong>中&nbsp;<strong>没有逆序对&nbsp;</strong>，即不存在满足 <code>i &lt; j</code> 且 <code>nums[i] &gt; nums[j]</code> 的下标对，则该子数组被称为&nbsp;<strong>稳定&nbsp;</strong>子数组。</p>

<p>同时给你一个长度为 <code>q</code> 的&nbsp;<strong>二维整数数组</strong> <code>queries</code>，其中每个 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code> 表示一个查询。对于每个查询 <code>[l<sub>i</sub>, r<sub>i</sub>]</code>，请你计算完全包含在 <code>nums[l<sub>i</sub>..r<sub>i</sub>]</code> 内的&nbsp;<strong>稳定子数组&nbsp;</strong>的数量。</p>

<p>返回一个长度为 <code>q</code> 的整数数组 <code>ans</code>，其中 <code>ans[i]</code> 是第 <code>i</code> 个查询的答案。</p>

<p><strong>注意</strong>：</p>

<ul>
	<li><strong>子数组&nbsp;</strong>是数组中一个连续且&nbsp;<strong>非空&nbsp;</strong>的元素序列。</li>
	<li>单个元素的子数组被认为是稳定的。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,1,2], queries = [[0,1],[1,2],[0,2]]</span></p>

<p><strong>输出：</strong><span class="example-io">[2,3,4]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>queries[0] = [0, 1]</code>，子数组为 <code>[nums[0], nums[1]] = [3, 1]</code>。
	<ul>
		<li>稳定子数组包括 <code>[3]</code> 和 <code>[1]</code>。稳定子数组的总数为 2。</li>
	</ul>
	</li>
	<li>对于 <code>queries[1] = [1, 2]</code>，子数组为 <code>[nums[1], nums[2]] = [1, 2]</code>。
	<ul>
		<li>稳定子数组包括 <code>[1]</code>、<code>[2]</code> 和 <code>[1, 2]</code>。稳定子数组的总数为 3。</li>
	</ul>
	</li>
	<li>对于 <code>queries[2] = [0, 2]</code>，子数组为 <code>[nums[0], nums[1], nums[2]] = [3, 1, 2]</code>。
	<ul>
		<li>稳定子数组包括 <code>[3]</code>、<code>[1]</code>、<code>[2]</code> 和 <code>[1, 2]</code>。稳定子数组的总数为 4。</li>
	</ul>
	</li>
</ul>

<p>因此，<code>ans = [2, 3, 4]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,2], queries = [[0,1],[0,0]]</span></p>

<p><strong>输出：</strong><span class="example-io">[3,1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>queries[0] = [0, 1]</code>，子数组为 <code>[nums[0], nums[1]] = [2, 2]</code>。
	<ul>
		<li>稳定子数组包括 <code>[2]</code>、<code>[2]</code> 和 <code>[2, 2]</code>。稳定子数组的总数为 3。</li>
	</ul>
	</li>
	<li>对于 <code>queries[1] = [0, 0]</code>，子数组为 <code>[nums[0]] = [2]</code>。
	<ul>
		<li>稳定子数组包括 <code>[2]</code>。稳定子数组的总数为 1。</li>
	</ul>
	</li>
</ul>

<p>因此，<code>ans = [3, 1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt;= nums.length - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一： 分段计数

> **思考**
>
> 稳定子数组即非降序段，数组可预先切成若干单调段。询问很多，需 $O(\log n)$ 或 $O(1)$ 回答。记下每段起点与段内子数组个数的前缀和：询问整段落在一段内时用三角形数；跨越多段时，中间整段用前缀和，两端残段再各算一次。

根据题目描述，稳定子数组的定义是不存在逆序对的子数组，即子数组中的元素是非降序排列的。因此，我们可以将数组划分为若干个非降序的段，用一个数组 $\textit{seg}$ 来记录每个段的起始位置。同时，我们还需要一个前缀和数组 $\textit{text}{s}$ 来记录每个段内稳定子数组的数量。

然后，对于每个查询 $[l, r]$，可能存在 $3$ 种情况：

1. 查询区间 $[l, r]$ 完全包含在某个段内，此时稳定子数组的数量可以直接通过公式计算得到，数量为 $\frac{(k + 1) \cdot k}{2}$，其中 $k = r - l + 1$。
2. 查询区间 $[l, r]$ 跨越了多个段，此时我们需要分别计算左侧不完整段、右侧不完整段和中间完整段的稳定子数组数量，然后将它们相加得到最终结果。

时间复杂度 $O((n + q) \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度， $q$ 是查询的数量。

## Solution Explanation (English)

### Solution 1: Segmented Counting

> **Thinking**
>
> Stable subarrays are the nondecreasing ones, so the array splits into monotone runs. Many queries need a fast answer. We store each run's start and a prefix of in-run subarray counts: a query inside one run uses a triangular number; a query spanning several runs uses the prefix for whole runs and triangles for the two stubs.

According to the problem description, a stable subarray is defined as a subarray without inversion pairs, meaning the elements in the subarray are arranged in non-decreasing order. Therefore, we can divide the array into several non-decreasing segments, using an array $\textit{seg}$ to record the starting position of each segment. At the same time, we need a prefix sum array $s$ to record the number of stable subarrays within each segment.

Then, for each query $[l, r]$, there may be 3 cases:

1. The query interval $[l, r]$ is completely contained within a single segment. In this case, the number of stable subarrays can be directly calculated using the formula $\frac{(k + 1) \cdot k}{2}$, where $k = r - l + 1$.
2. The query interval $[l, r]$ spans multiple segments. In this case, we need to separately calculate the number of stable subarrays in the left incomplete segment, the right incomplete segment, and the complete segments in the middle, then add them together to get the final result.

The time complexity is $O((n + q) \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array and $q$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与查询区间 queries"]) --> A["切分极长非降序段记起点 seg，建段内子数组前缀和 s"]
    A --> B{"处理每个查询 [l, r]?"}
    B -->|"是"| C["二分确定 l 与 r 所在段下标 p 和 q"]
    C --> D{"p == q（同段内）?"}
    D -->|"是"| E["直接用三角形公式算长度 r-l+1 的子数组数"]
    E --> B
    D -->|"否"| F["左残段 + 中间整段前缀和差 s[q]-s[p+1] + 右残段"]
    F --> B
    B -->|"否"| Z(["返回全部查询结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3748 Count Stable Subarrays.js](./3748%20Count%20Stable%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-stable-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
function countStableSubarrays(nums, queries) {
    const n = nums.length;
    const seg = [];
    const s = [
        0
    ];
    let l = 0;
    for(let r = 0; r < n; r++){
        if (r === n - 1 || nums[r] > nums[r + 1]) {
            seg.push(l);
            const k = r - l + 1;
            s.push(s[s.length - 1] + k * (k + 1) / 2);
            l = r + 1;
        }
    }
    const ans = [];
    for (const [left, right] of queries){
        const i = _sortedIndex(seg, left + 1);
        const j = _sortedIndex(seg, right + 1) - 1;
        if (i > j) {
            const k = right - left + 1;
            ans.push(k * (k + 1) / 2);
        } else {
            const a = seg[i] - left;
            const b = right - seg[j] + 1;
            ans.push(a * (a + 1) / 2 + s[j] - s[i] + b * (b + 1) / 2);
        }
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
```

### Go

> 源码：[3748 Count Stable Subarrays.go](./3748%20Count%20Stable%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/count-stable-subarrays/description/

func countStableSubarrays(nums []int, queries [][]int) []int64 {
	n := len(nums)
	seg := []int{}
	s := []int64{0}

	l := 0
	for r := 0; r < n; r++ {
		if r == n-1 || nums[r] > nums[r+1] {
			seg = append(seg, l)
			k := int64(r - l + 1)
			s = append(s, s[len(s)-1]+k*(k+1)/2)
			l = r + 1
		}
	}

	ans := make([]int64, len(queries))
	for idx, q := range queries {
		left, right := q[0], q[1]

		i := sort.SearchInts(seg, left+1)
		j := sort.SearchInts(seg, right+1) - 1

		if i > j {
			k := int64(right - left + 1)
			ans[idx] = k * (k + 1) / 2
		} else {
			a := int64(seg[i] - left)
			b := int64(right - seg[j] + 1)
			ans[idx] = a*(a+1)/2 + s[j] - s[i] + b*(b+1)/2
		}
	}

	return ans
}
```

### Rust

> 源码：[3748 Count Stable Subarrays.rs](./3748%20Count%20Stable%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/count-stable-subarrays/description/

impl Solution {
    pub fn count_stable_subarrays(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i64> {
        let n = nums.len();
        let mut seg = Vec::new();
        let mut s = vec![0i64];

        let mut l = 0usize;
        for r in 0..n {
            if r == n - 1 || nums[r] > nums[r + 1] {
                seg.push(l);
                let k = (r - l + 1) as i64;
                s.push(s.last().unwrap() + k * (k + 1) / 2);
                l = r + 1;
            }
        }

        queries
            .into_iter()
            .map(|q| {
                let left = q[0] as usize;
                let right = q[1] as usize;
                let i = seg.partition_point(|&x| x < left + 1);
                let j = seg.partition_point(|&x| x < right + 1) - 1;
                if i > j {
                    let k = (right - left + 1) as i64;
                    k * (k + 1) / 2
                } else {
                    let a = (seg[i] - left) as i64;
                    let b = (right - seg[j] + 1) as i64;
                    a * (a + 1) / 2 + s[j] - s[i] + b * (b + 1) / 2
                }
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3748](https://leetcode.cn/problems/count-stable-subarrays/description/) · [LeetCode #3748](https://leetcode.com/problems/count-stable-subarrays/description/)。
