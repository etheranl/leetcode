# [3356. 零数组变换 II (Zero Array Transformation II)](https://leetcode.cn/problems/zero-array-transformation-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/zero-array-transformation-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/zero-array-transformation-ii/description/) | 源码：[JavaScript](./3356%20Zero%20Array%20Transformation%20II.js) · [Go](./3356%20Zero%20Array%20Transformation%20II.go) · [Rust](./3356%20Zero%20Array%20Transformation%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个二维数组 <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>, val<sub>i</sub>]</code>。</p>

<p>每个 <code>queries[i]</code>&nbsp;表示在&nbsp;<code>nums</code> 上执行以下操作：</p>

<ul>
	<li>将 <code>nums</code> 中 <code>[l<sub>i</sub>, r<sub>i</sub>]</code> 范围内的每个下标对应元素的值&nbsp;<strong>最多&nbsp;</strong>减少 <code>val<sub>i</sub></code>。</li>
	<li>每个下标的减少的数值可以<strong>独立</strong>选择。</li>
</ul>

<p><strong>零数组&nbsp;</strong>是指所有元素都等于 0 的数组。</p>

<p>返回&nbsp;<code>k</code>&nbsp;可以取到的&nbsp;<strong>最小</strong><strong>非负&nbsp;</strong>值，使得在&nbsp;<strong>顺序&nbsp;</strong>处理前 <code>k</code> 个查询后，<code>nums</code>&nbsp;变成&nbsp;<strong>零数组</strong>。如果不存在这样的 <code>k</code>，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,0,2], queries = [[0,2,1],[0,2,1],[1,1,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>对于 i = 0（l = 0, r = 2, val = 1）：</strong>
	<ul>
		<li>在下标&nbsp;<code>[0, 1, 2]</code> 处分别减少 <code>[1, 0, 1]</code>。</li>
		<li>数组将变为 <code>[1, 0, 1]</code>。</li>
	</ul>
	</li>
	<li><strong>对于 i = 1（l = 0, r = 2, val = 1）：</strong>
	<ul>
		<li>在下标&nbsp;<code>[0, 1, 2]</code> 处分别减少 <code>[1, 0, 1]</code>。</li>
		<li>数组将变为 <code>[0, 0, 0]</code>，这是一个零数组。因此，<code>k</code> 的最小值为 2。</li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,3,2,1], queries = [[1,3,2],[0,2,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>对于 i = 0（l = 1, r = 3, val = 2）：</strong>
	<ul>
		<li>在下标&nbsp;<code>[1, 2, 3]</code> 处分别减少 <code>[2, 2, 1]</code>。</li>
		<li>数组将变为 <code>[4, 1, 0, 0]</code>。</li>
	</ul>
	</li>
	<li><strong>对于 i = 1（l = 0, r = 2, val = 1）：</strong>
	<ul>
		<li>在下标&nbsp;<code>[0, 1, 2]</code> 处分别减少 <code>[1, 1, 0]</code>。</li>
		<li>数组将变为 <code>[3, 0, 0, 0]</code>，这不是一个零数组。</li>
	</ul>
	</li>
</ul>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 3</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; nums.length</code></li>
	<li><code>1 &lt;= val<sub>i</sub> &lt;= 5</code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组 + 二分查找

> **思考**
>
> 与 I 不同，询问带权且必须取前缀中最短的一段。前缀越长越容易归零，存在单调性。
>
> 对长度 $k$ 做可行性判定时，仍用差分数组写入前 $k$ 个 $[l,r,\textit{val}]$，再检查覆盖是否处处足够。
>
> 二分最小可行 $k$；若 $m$ 个仍不够则返回 $-1$。

我们注意到，查询的个数越多，越容易使得数组变成零数组，这存在单调性。因此，我们可以二分枚举查询的个数，判断在前 k 个查询下，是否可以将数组变成零数组。

我们定义二分查找的左边界 $l$ 和右边界 $r$，初始时 $l = 0$, $r = m + 1$，其中 $m$ 是查询的个数。我们定义一个函数 $\textit{check}(k)$，表示在前 $k$ 个查询下，是否可以将数组变成零数组。我们可以使用差分数组来维护每个元素的值。

定义一个长度为 $n + 1$ 的数组 $d$，初始值全部为 $0$。对于前 $k$ 个查询的每个查询 $[l, r]$，我们将 $d[l]$ 加 $1$，将 $d[r + 1]$ 减 $1$。

然后我们遍历数组 $d$ 在 $[0, n - 1]$ 范围内的每个元素，累加前缀和 $s$，如果 $\textit{nums}[i] > s$，说明 $\textit{nums}$ 不能转换为零数组，返回 $\textit{false}$。

我们在二分查找的过程中，如果 $\textit{check}(k)$ 返回 $\textit{true}$，说明可以将数组变成零数组，我们就将右边界 $r$ 更新为 $k$，否则将左边界 $l$ 更新为 $k + 1$。

最后，我们判断 $l$ 是否大于 $m$，如果是，则返回 -1，否则返回 $l$。

时间复杂度 $O((n + m) \log m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别为数组 $\textit{nums}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Difference Array + Binary Search

> **Thinking**
>
> Queries now have weights and must be taken as a prefix. Longer prefixes are easier, so the feasible length is monotone.
>
> A check for $k$ writes the first $k$ weighted ranges into a difference array and tests whether every index is covered.
>
> Binary search yields the smallest feasible $k$, or $-1$ if even $m$ queries are not enough.

We notice that the more queries we use, the easier it is to turn the array into a zero array, which shows monotonicity. Therefore, we can use binary search to enumerate the number of queries and check whether the array can be turned into a zero array after the first $k$ queries.

We define the left boundary $l$ and right boundary $r$ for binary search, initially $l = 0$, $r = m + 1$, where $m$ is the number of queries. We define a function $\textit{check}(k)$ to indicate whether the array can be turned into a zero array after the first $k$ queries. We can use a difference array to maintain the value of each element.

Define an array $d$ of length $n + 1$, initialized to all $0$. For each of the first $k$ queries $[l, r, \textit{val}]$, we add $\textit{val}$ to $d[l]$ and subtract $\textit{val}$ from $d[r + 1]$.

Then we iterate through the array $d$ in the range $[0, n - 1]$, accumulating the prefix sum $s$. If $\textit{nums}[i] > s$, it means $\textit{nums}$ cannot be transformed into a zero array, so we return $\textit{false}$.

During the binary search, if $\textit{check}(k)$ returns $\textit{true}$, it means the array can be turned into a zero array, so we update the right boundary $r$ to $k$; otherwise, we update the left boundary $l$ to $k + 1$.

Finally, we check whether $l > m$. If so, return -1; otherwise, return $l$.

The time complexity is $O((n + m) \log m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of the array $\textit{nums}$ and $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与带权询问 queries"]) --> A["设定二分前 k 个询问范围 l = 0, r = m + 1"]
    A --> B["check(mid)：用差分数组写入前 mid 个 [l, r, val]"]
    B --> C["扫描差分前缀和 s，检查是否处处满足 s ≥ nums[i]"]
    C --> D{"前 mid 个询问可使数组归零?"}
    D -->|"是"| E["收缩右边界 r = mid"]
    D -->|"否"| F["增大左边界 l = mid + 1"]
    E --> G{"l 小于 r?"}
    F --> G
    G -->|"是"| B
    G -->|"否"| Z(["若 l 大于 m 返回 -1，否则返回 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3356 Zero Array Transformation II.js](./3356%20Zero%20Array%20Transformation%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/zero-array-transformation-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
function minZeroArray(nums, queries) {
    const [n, m] = [
        nums.length,
        queries.length
    ];
    const d = Array(n + 1);
    let [l, r] = [
        0,
        m + 1
    ];
    const check = (k)=>{
        d.fill(0);
        for(let i = 0; i < k; ++i){
            const [l, r, val] = queries[i];
            d[l] += val;
            d[r + 1] -= val;
        }
        for(let i = 0, s = 0; i < n; ++i){
            s += d[i];
            if (nums[i] > s) {
                return false;
            }
        }
        return true;
    };
    while(l < r){
        const mid = l + r >> 1;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l > m ? -1 : l;
}
```

### Go

> 源码：[3356 Zero Array Transformation II.go](./3356%20Zero%20Array%20Transformation%20II.go)

```go
// @desc see:https://leetcode.com/problems/zero-array-transformation-ii/description/

func minZeroArray(nums []int, queries [][]int) int {
	n, m := len(nums), len(queries)
	l := sort.Search(m+1, func(k int) bool {
		d := make([]int, n+1)
		for _, q := range queries[:k] {
			l, r, val := q[0], q[1], q[2]
			d[l] += val
			d[r+1] -= val
		}
		s := 0
		for i, x := range nums {
			s += d[i]
			if x > s {
				return false
			}
		}
		return true
	})
	if l > m {
		return -1
	}
	return l
}
```

### Rust

> 源码：[3356 Zero Array Transformation II.rs](./3356%20Zero%20Array%20Transformation%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/zero-array-transformation-ii/description/

impl Solution {
    pub fn min_zero_array(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> i32 {
        let n = nums.len();
        let m = queries.len();
        let mut d: Vec<i64> = vec![0; n + 1];
        let (mut l, mut r) = (0_usize, m + 1);

        let check = |k: usize, d: &mut Vec<i64>| -> bool {
            d.fill(0);
            for i in 0..k {
                let (l, r, val) = (
                    queries[i][0] as usize,
                    queries[i][1] as usize,
                    queries[i][2] as i64,
                );
                d[l] += val;
                d[r + 1] -= val;
            }
            let mut s: i64 = 0;
            for i in 0..n {
                s += d[i];
                if nums[i] as i64 > s {
                    return false;
                }
            }
            true
        };

        while l < r {
            let mid = (l + r) >> 1;
            if check(mid, &mut d) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        if l > m {
            -1
        } else {
            l as i32
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3356](https://leetcode.cn/problems/zero-array-transformation-ii/description/) · [LeetCode #3356](https://leetcode.com/problems/zero-array-transformation-ii/description/)。
