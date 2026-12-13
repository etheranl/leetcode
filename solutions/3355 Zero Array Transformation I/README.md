# [3355. 零数组变换 I (Zero Array Transformation I)](https://leetcode.cn/problems/zero-array-transformation-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/zero-array-transformation-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/zero-array-transformation-i/description/) | 源码：[JavaScript](./3355%20Zero%20Array%20Transformation%20I.js) · [Go](./3355%20Zero%20Array%20Transformation%20I.go) · [Rust](./3355%20Zero%20Array%20Transformation%20I.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个二维数组 <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code>。</p>

<p>对于每个查询&nbsp;<code>queries[i]</code>：</p>

<ul>
	<li>在&nbsp;<code>nums</code>&nbsp;的下标范围&nbsp;<code>[l<sub>i</sub>, r<sub>i</sub>]</code>&nbsp;内选择一个下标 <span data-keyword="subset">子集</span>。</li>
	<li>将选中的每个下标对应的元素值减 1。</li>
</ul>

<p><strong>零数组&nbsp;</strong>是指所有元素都等于 0 的数组。</p>

<p>如果在按顺序处理所有查询后，可以将 <code>nums</code> 转换为&nbsp;<strong>零数组&nbsp;</strong>，则返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,0,1], queries = [[0,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>对于 i = 0：</strong>
    <ul>
    	<li>选择下标子集 <code>[0, 2]</code> 并将这些下标处的值减 1。</li>
    	<li>数组将变为 <code>[0, 0, 0]</code>，这是一个零数组。</li>
    </ul>
    </li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,3,2,1], queries = [[1,3],[0,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>对于 i = 0：</strong>&nbsp;
    <ul>
    	<li>选择下标子集 <code>[1, 2, 3]</code> 并将这些下标处的值减 1。</li>
    	<li>数组将变为 <code>[4, 2, 1, 0]</code>。</li>
    </ul>
    </li>
    <li><strong>对于 i = 1：</strong>
    <ul>
    	<li>选择下标子集 <code>[0, 1, 2]</code> 并将这些下标处的值减 1。</li>
    	<li>数组将变为 <code>[3, 1, 0, 0]</code>，这不是一个零数组。</li>
    </ul>
    </li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 每个询问把 $[l,r]$ 各减一（实际是提供一次覆盖），问全部询问用完后能否把 $\textit{nums}$ 盖到 $0$。 $n,m \le 10^5$，不能逐询问改数组。
>
> 覆盖次数是区间加，差分数组在 $l$ 加一、 $r+1$ 减一，前缀和即每位被覆盖次数。
>
> 若某位 $\textit{nums}[i]$ 大于覆盖次数，则无法归零。

我们可以使用差分数组来解决这个问题。

定义一个长度为 $n + 1$ 的数组 $d$，初始值全部为 $0$。对于每个查询 $[l, r]$，我们将 $d[l]$ 加 $1$，将 $d[r + 1]$ 减 $1$。

然后我们遍历数组 $d$ 在 $[0, n - 1]$ 范围内的每个元素，累加前缀和 $s$，如果 $\textit{nums}[i] > s$，说明 $\textit{nums}$ 不能转换为零数组，返回 $\textit{false}$。

遍历结束后，返回 $\textit{true}$。

时间复杂度 $O(n + m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别为数组 $\textit{nums}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> Each query covers $[l,r]$ once; we ask whether the queries can reduce $\textit{nums}$ to zero. With $n,m \le 10^5$ we cannot apply queries one by one.
>
> Coverage is a range add: $+1$ at $l$ and $-1$ at $r+1$. The prefix sum is the coverage of each index.
>
> If $\textit{nums}[i]$ exceeds that coverage, the array cannot become zero.

We can use a difference array to solve this problem.

Define an array $d$ of length $n + 1$, with all initial values set to $0$. For each query $[l, r]$, we add $1$ to $d[l]$ and subtract $1$ from $d[r + 1]$.

Then we traverse the array $d$ within the range $[0, n - 1]$, accumulating the prefix sum $s$. If $\textit{nums}[i] > s$, it means $\textit{nums}$ cannot be converted to a zero array, so we return $\textit{false}$.

After traversing, return $\textit{true}$.

The time complexity is $O(n + m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of the array $\textit{nums}$ and the number of queries, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["初始化长度为 n + 1 的差分数组 d"]
    A --> B["遍历每个查询 [l, r]，执行 d[l] += 1 与 d[r + 1] -= 1"]
    B --> C["从左到右累加差分值得到每位覆盖次数 s"]
    C --> D{"存在 nums[i] 大于 s?"}
    D -->|"是"| Z1(["无法归零，提前返回 false"])
    D -->|"否"| C
    C --> Z2(["全部位置可归零，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3355 Zero Array Transformation I.js](./3355%20Zero%20Array%20Transformation%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/zero-array-transformation-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {boolean}
 */
function isZeroArray(nums, queries) {
    const n = nums.length;
    const d = Array(n + 1).fill(0);
    for (const [l, r] of queries){
        ++d[l];
        --d[r + 1];
    }
    for(let i = 0, s = 0; i < n; ++i){
        s += d[i];
        if (nums[i] > s) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[3355 Zero Array Transformation I.go](./3355%20Zero%20Array%20Transformation%20I.go)

```go
// @desc see:https://leetcode.com/problems/zero-array-transformation-i/description/

func isZeroArray(nums []int, queries [][]int) bool {
	d := make([]int, len(nums)+1)
	for _, q := range queries {
		l, r := q[0], q[1]
		d[l]++
		d[r+1]--
	}
	s := 0
	for i, x := range nums {
		s += d[i]
		if x > s {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[3355 Zero Array Transformation I.rs](./3355%20Zero%20Array%20Transformation%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/zero-array-transformation-i/description/

impl Solution {
    pub fn is_zero_array(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> bool {
        let mut diffs = nums;
        let mut prev = 0;

        for num in &mut diffs {
            (prev, *num) = (*num, *num - prev);
        }

        for query in queries {
            let [left, right] = query.try_into().ok().unwrap();

            diffs[left.cast_unsigned() as usize] -= 1;

            if let Some(diff) = diffs.get_mut(right.cast_unsigned() as usize + 1) {
                *diff += 1;
            }
        }

        let mut sum = 0;

        diffs.iter().all(|&num| {
            sum += num;

            sum <= 0
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3355](https://leetcode.cn/problems/zero-array-transformation-i/description/) · [LeetCode #3355](https://leetcode.com/problems/zero-array-transformation-i/description/)。
