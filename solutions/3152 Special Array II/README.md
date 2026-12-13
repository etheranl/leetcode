# [3152. 特殊数组 II (Special Array II)](https://leetcode.cn/problems/special-array-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/special-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/special-array-ii/description/) | 源码：[JavaScript](./3152%20Special%20Array%20II.js) · [Go](./3152%20Special%20Array%20II.go) · [Rust](./3152%20Special%20Array%20II.rs)

## 题目描述

<p>如果数组的每一对相邻元素都是两个奇偶性不同的数字，则该数组被认为是一个 <strong>特殊数组</strong> 。</p>

<p>你有一个整数数组 <code>nums</code> 和一个二维整数矩阵 <code>queries</code>，对于 <code>queries[i] = [from<sub>i</sub>, to<sub>i</sub>]</code>，请你帮助你检查 <span data-keyword="subarray">子数组</span> <code>nums[from<sub>i</sub>..to<sub>i</sub>]</code> 是不是一个 <strong>特殊数组 </strong>。</p>

<p>返回布尔数组 <code>answer</code>，如果 <code>nums[from<sub>i</sub>..to<sub>i</sub>]</code> 是特殊数组，则 <code>answer[i]</code> 为 <code>true</code> ，否则，<code>answer[i]</code> 为 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,4,1,2,6], queries = [[0,4]]</span></p>

<p><strong>输出：</strong><span class="example-io">[false]</span></p>

<p><strong>解释：</strong></p>

<p>子数组是 <code>[3,4,1,2,6]</code>。2 和 6 都是偶数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [4,3,1,6], queries = [[0,2],[2,3]]</span></p>

<p><strong>输出：</strong><span class="example-io">[false,true]</span></p>

<p><strong>解释：</strong></p>

<ol>
	<li>子数组是 <code>[4,3,1]</code>。3 和 1 都是奇数。因此这个查询的答案是 <code>false</code>。</li>
	<li>子数组是 <code>[1,6]</code>。只有一对：<code>(1,6)</code>，且包含了奇偶性不同的数字。因此这个查询的答案是 <code>true</code>。</li>
</ol>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>0 &lt;= queries[i][0] &lt;= queries[i][1] &lt;= nums.length - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：记录每个位置的最左特殊数组位置

> **思考**
>
> 多次询问一段是否特殊。每次再扫区间会达到 $O(nq)$。
>
> 一段特殊当且仅当其中每对相邻都变号。令 $d[i]$ 为 $i$ 能向左延伸到的最远特殊起点，则询问 $[f,t]$ 合法当且仅当 $d[t]\le f$。
>
> 一次从左扫描：相邻变号则 $d[i]=d[i-1]$，否则 $d[i]=i$。每个询问 $O(1)$ 判定。

我们可以定义一个数组 $d$ 来记录每个位置的最左特殊数组位置，初始时 $d[i] = i$。然后我们从左到右遍历数组 $\textit{nums}$，如果 $\textit{nums}[i]$ 和 $\textit{nums}[i - 1]$ 的奇偶性不同，那么 $d[i] = d[i - 1]$。

最后我们遍历每个查询，判断 $d[to] \le \textit{from}$ 是否成立即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Record the Leftmost Special Array Position for Each Position

> **Thinking**
>
> Many queries ask whether a subarray is special. Scanning each range is $O(nq)$.
>
> A range is special iff every adjacent pair flips parity. If $d[i]$ is the leftmost start of the special run covering $i$, query $[f,t]$ holds iff $d[t]\le f$.
>
> One left-to-right pass sets $d[i]=d[i-1]$ on a flip and $d[i]=i$ otherwise. Each query is then $O(1)$.

We can define an array $d$ to record the leftmost special array position for each position, initially $d[i] = i$. Then we traverse the array $\textit{nums}$ from left to right. If $\textit{nums}[i]$ and $\textit{nums}[i - 1]$ have different parities, then $d[i] = d[i - 1]$.

Finally, we traverse each query and check whether $d[to] \le \textit{from}$ holds.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["初始化 d[i] = i"]
    A --> B{"i从1遍历: 相邻奇偶不同?"}
    B -->|"是"| C["更新 d[i] = d[i-1]"]
    B -->|"否"| D["保持 d[i] = i"]
    C --> E["遍历询问 [from, to]"]
    D --> E
    E --> Z(["判定 d[to] ≤ from 写入答案"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3152 Special Array II.js](./3152%20Special%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/special-array-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {boolean[]}
 */
function isArraySpecial(nums, queries) {
    const n = nums.length;
    const d = Array.from({
        length: n
    }, (_, i)=>i);
    for(let i = 1; i < n; ++i){
        if (nums[i] % 2 !== nums[i - 1] % 2) {
            d[i] = d[i - 1];
        }
    }
    return queries.map(([from, to])=>d[to] <= from);
}
```

### Go

> 源码：[3152 Special Array II.go](./3152%20Special%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/special-array-ii/description/

func isArraySpecial(nums []int, queries [][]int) (ans []bool) {
	n := len(nums)
	d := make([]int, n)
	for i := range d {
		d[i] = i
	}
	for i := 1; i < len(nums); i++ {
		if nums[i]%2 != nums[i-1]%2 {
			d[i] = d[i-1]
		}
	}
	for _, q := range queries {
		ans = append(ans, d[q[1]] <= q[0])
	}
	return
}
```

### Rust

> 源码：[3152 Special Array II.rs](./3152%20Special%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/special-array-ii/description/

use std::mem;

impl Solution {
    pub fn is_array_special(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<bool> {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut iter = nums.iter_mut();
        let mut sum = 0;
        let mut prev = mem::take(iter.next().unwrap());

        iter.for_each(|num| {
            sum += !(prev ^ *num) & 1;
            prev = mem::replace(num, sum);
        });

        queries
            .into_iter()
            .map(|query| {
                let [from, to] = query.try_into().ok().unwrap();

                nums[to.cast_unsigned() as usize] == nums[from.cast_unsigned() as usize]
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3152](https://leetcode.cn/problems/special-array-ii/description/) · [LeetCode #3152](https://leetcode.com/problems/special-array-ii/description/)。
