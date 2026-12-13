# [2971. 找到最大周长的多边形 (Find Polygon With the Largest Perimeter)](https://leetcode.cn/problems/find-polygon-with-the-largest-perimeter/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`多边形`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-polygon-with-the-largest-perimeter/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-polygon-with-the-largest-perimeter/description/) | 源码：[JavaScript](./2971%20Find%20Polygon%20With%20the%20Largest%20Perimeter.js) · [Go](./2971%20Find%20Polygon%20With%20the%20Largest%20Perimeter.go) · [Rust](./2971%20Find%20Polygon%20With%20the%20Largest%20Perimeter.rs)

## 题目描述

<p>给你一个长度为&nbsp;<code>n</code>&nbsp;的&nbsp;<strong>正</strong>&nbsp;整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p><strong>多边形</strong>&nbsp;指的是一个至少有 <code>3</code>&nbsp;条边的封闭二维图形。多边形的 <strong>最长边</strong>&nbsp;一定 <strong>小于</strong>&nbsp;所有其他边长度之和。</p>

<p>如果你有&nbsp;<code>k</code>&nbsp;（<code>k &gt;= 3</code>）个&nbsp;<strong>正</strong>&nbsp;数&nbsp;<code>a<sub>1</sub></code>，<code>a<sub>2</sub></code>，<code>a<sub>3</sub></code>, ...，<code>a<sub>k</sub></code> 满足&nbsp;<code>a<sub>1</sub> &lt;= a<sub>2</sub> &lt;= a<sub>3</sub> &lt;= ... &lt;= a<sub>k</sub></code> <strong>且</strong> <code>a<sub>1</sub> + a<sub>2</sub> + a<sub>3</sub> + ... + a<sub>k-1</sub> &gt; a<sub>k</sub></code><sub>&nbsp;</sub>，那么 <strong>一定</strong>&nbsp;存在一个&nbsp;<code>k</code>&nbsp;条边的多边形，每条边的长度分别为&nbsp;<code>a<sub>1</sub></code>&nbsp;，<code>a<sub>2</sub></code>&nbsp;，<code>a<sub>3</sub></code>&nbsp;，&nbsp;...，<code>a<sub>k</sub></code>&nbsp;。</p>

<p>一个多边形的 <strong>周长</strong>&nbsp;指的是它所有边之和。</p>

<p>请你返回从 <code>nums</code>&nbsp;中可以构造的 <strong>多边形&nbsp;</strong>的 <strong>最大周长</strong>&nbsp;。如果不能构造出任何多边形，请你返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [5,5,5]
<b>输出：</b>15
<b>解释：</b>nums 中唯一可以构造的多边形为三角形，每条边的长度分别为 5 ，5 和 5 ，周长为 5 + 5 + 5 = 15 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,12,1,2,5,50,3]
<b>输出：</b>12
<b>解释：</b>最大周长多边形为五边形，每条边的长度分别为 1 ，1 ，2 ，3 和 5 ，周长为 1 + 1 + 2 + 3 + 5 = 12 。
我们无法构造一个包含变长为 12 或者 50 的多边形，因为其他边之和没法大于两者中的任何一个。
所以最大周长为 12 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [5,5,50]
<b>输出：</b>-1
<b>解释：</b>无法构造任何多边形，因为多边形至少要有 3 条边且 50 &gt; 5 + 5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 前缀和

> **思考**
>
> 多边形条件是最长边小于其余边之和。排序后最长边若取 $a_k$，其余边应取更小的 $k-1$ 条才能尽量构成且周长更大，故只需检查前 $k$ 项。
>
> 前缀和 $s[k-1]>\textit{nums}[k-1]$ 则更新周长 $s[k]$。从 $k=3$ 扫到 $n$， $n \le 10^5$。

我们可以将数组 $\textit{nums}$ 排序，然后定义一个答案变量 $\textit{ans}$，初始值为 $-1$。

接下来，我们在 $[3, n]$ 的范围内枚举最长边 $a_k$，如果 $a_1 + a_2 + \cdots + a_{k-1} > a_k$，那么就可以构成一个周长为 $a_1 + a_2 + \cdots + a_k$ 的多边形。这里，我们可以使用前缀和数组 $s$，其中 $s_i = a_1 + a_2 + \cdots + a_i$，那么 $a_1 + a_2 + \cdots + a_{k-1} = s_{k-1}$，判断是否 $s_{k-1} > a_k$，如果是，那么更新答案 $\textit{ans} = \max(\textit{ans}, s_k)$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A polygon needs the longest side shorter than the sum of the others. After sorting, if the longest side is $a_k$, the other sides should be the smaller $k-1$ values, so only prefixes matter.
>
> When $s[k-1]>\textit{nums}[k-1]$, update the perimeter $s[k]$. Scan $k$ from $3$ to $n$ for $n \le 10^5$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入边长数组 nums"]) --> A["升序排序 nums 并计算前缀和 s，ans=-1"]
    A --> B["枚举边数 k 从 3 到 n"]
    B --> C{"前 k-1 边之和 s[k-1] 大于最长边 nums[k-1]?"}
    C -->|"是"| D["更新 ans = max(ans, s[k])"]
    C -->|"否"| E{"k ≤ n?"}
    D --> E
    E -->|"是"| B
    E -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2971 Find Polygon With the Largest Perimeter.js](./2971%20Find%20Polygon%20With%20the%20Largest%20Perimeter.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-polygon-with-the-largest-perimeter/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function largestPerimeter(nums) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    const s = Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + nums[i];
    }
    let ans = -1;
    for(let k = 3; k <= n; ++k){
        if (s[k - 1] > nums[k - 1]) {
            ans = Math.max(ans, s[k]);
        }
    }
    return ans;
}
```

### Go

> 源码：[2971 Find Polygon With the Largest Perimeter.go](./2971%20Find%20Polygon%20With%20the%20Largest%20Perimeter.go)

```go
// @desc see:https://leetcode.com/problems/find-polygon-with-the-largest-perimeter/description/

func largestPerimeter(nums []int) int64 {
	sort.Ints(nums)
	n := len(nums)
	s := make([]int, n+1)
	for i, x := range nums {
		s[i+1] = s[i] + x
	}
	ans := -1
	for k := 3; k <= n; k++ {
		if s[k-1] > nums[k-1] {
			ans = max(ans, s[k])
		}
	}
	return int64(ans)
}
```

### Rust

> 源码：[2971 Find Polygon With the Largest Perimeter.rs](./2971%20Find%20Polygon%20With%20the%20Largest%20Perimeter.rs)

```rust
// @desc see:https://leetcode.com/problems/find-polygon-with-the-largest-perimeter/description/

use std::collections::BinaryHeap;
use std::collections::binary_heap::PeekMut;

impl Solution {
    pub fn largest_perimeter(nums: Vec<i32>) -> i64 {
        let mut heap = nums.into_iter().map(i32::cast_unsigned).collect::<BinaryHeap<_>>();
        let mut sum = heap.iter().copied().map(u64::from).sum::<u64>();

        loop {
            if heap.len() > 2 {
                let peek_mut = heap.peek_mut().unwrap();
                let top = u64::from(*peek_mut);

                if top * 2 < sum {
                    return sum.cast_signed();
                }

                PeekMut::pop(peek_mut);

                sum -= top;
            } else {
                return -1;
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2971](https://leetcode.cn/problems/find-polygon-with-the-largest-perimeter/description/) · [LeetCode #2971](https://leetcode.com/problems/find-polygon-with-the-largest-perimeter/description/)。
