# [3002. 移除后集合的最多元素数 (Maximum Size of a Set After Removals)](https://leetcode.cn/problems/maximum-size-of-a-set-after-removals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-size-of-a-set-after-removals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-size-of-a-set-after-removals/description/) | 源码：[JavaScript](./3002%20Maximum%20Size%20of%20a%20Set%20After%20Removals.js) · [Go](./3002%20Maximum%20Size%20of%20a%20Set%20After%20Removals.go) · [Rust](./3002%20Maximum%20Size%20of%20a%20Set%20After%20Removals.rs)

## 题目描述

<p>给你两个下标从 <code>0</code> 开始的整数数组 <code>nums1</code> 和 <code>nums2</code> ，它们的长度都是偶数<code> n</code> 。</p>

<p>你必须从 <code>nums1</code> 中移除 <code>n / 2</code> 个元素，同时从 <code>nums2</code> 中也移除 <code>n / 2</code> 个元素。移除之后，你将 <code>nums1</code> 和 <code>nums2</code> 中剩下的元素插入到集合 <code>s</code> 中。</p>

<p>返回集合 <code>s</code>可能的<strong> 最多 </strong>包含多少元素。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2,1,2], nums2 = [1,1,1,1]
<strong>输出：</strong>2
<strong>解释：</strong>从 nums1 和 nums2 中移除两个 1 。移除后，数组变为 nums1 = [2,2] 和 nums2 = [1,1] 。因此，s = {1,2} 。
可以证明，在移除之后，集合 s 最多可以包含 2 个元素。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2,3,4,5,6], nums2 = [2,3,2,3,2,3]
<strong>输出：</strong>5
<strong>解释：</strong>从 nums1 中移除 2、3 和 6 ，同时从 nums2 中移除两个 3 和一个 2 。移除后，数组变为 nums1 = [1,4,5] 和 nums2 = [2,3,2] 。因此，s = {1,2,3,4,5} 。
可以证明，在移除之后，集合 s 最多可以包含 5 个元素。 
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,1,2,2,3,3], nums2 = [4,4,5,5,6,6]
<strong>输出：</strong>6
<strong>解释：</strong>从 nums1 中移除 1、2 和 3 ，同时从 nums2 中移除 4、5 和 6 。移除后，数组变为 nums1 = [1,2,3] 和 nums2 = [4,5,6] 。因此，s = {1,2,3,4,5,6} 。
可以证明，在移除之后，集合 s 最多可以包含 6 个元素。 </pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>1 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>n</code>是偶数。</li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两数组等长 $n$ 且为偶数， $n \le 2 \times 10^4$，需各删去 $n/2$ 个元素后使并集最大。枚举删除方案不可行。
>
> 并集大小受三部分约束：仅出现在 $\textit{nums}_1$ 的值、仅出现在 $\textit{nums}_2$ 的值，以及交集。每边最多保留 $n/2$ 个位置。
>
> 因此先把两边的独有元素尽量填满配额，剩余空位再由交集填补，最后与 $n$ 取最小值。集合差与交一次性给出这三类计数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Both arrays have even length $n \le 2 \times 10^4$ and we must drop $n/2$ elements from each. Enumerating deletions is impossible.
>
> The union is built from values unique to $\textit{nums}_1$, unique to $\textit{nums}_2$, and the intersection. Each side has only $n/2$ slots.
>
> We therefore fill each quota with exclusive values first, then pad with the intersection, and cap the total by $n$. Set difference and intersection give the three counts in one pass.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长偶数数组 nums1 与 nums2"]) --> A["转集合 s1、s2，统计独有元素数 a、b 与交集数 c"]
    A --> B["两边最多各保留 n/2 个：先贪心取满独有元素 min(a,n/2) 与 min(b,n/2)"]
    B --> C["剩余配额由交集 c 填补，总和不超过 n"]
    C --> Z(["返回最大并集大小"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3002 Maximum Size of a Set After Removals.js](./3002%20Maximum%20Size%20of%20a%20Set%20After%20Removals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-size-of-a-set-after-removals/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function maximumSetSize(nums1, nums2) {
    const s1 = new Set(nums1);
    const s2 = new Set(nums2);
    const n = nums1.length;
    let [a, b, c] = [
        0,
        0,
        0
    ];
    for (const x of s1){
        if (!s2.has(x)) {
            ++a;
        }
    }
    for (const x of s2){
        if (!s1.has(x)) {
            ++b;
        } else {
            ++c;
        }
    }
    a = Math.min(a, n >> 1);
    b = Math.min(b, n >> 1);
    return Math.min(a + b + c, n);
}
```

### Go

> 源码：[3002 Maximum Size of a Set After Removals.go](./3002%20Maximum%20Size%20of%20a%20Set%20After%20Removals.go)

```go
// @desc see:https://leetcode.com/problems/maximum-size-of-a-set-after-removals/description/

func maximumSetSize(nums1 []int, nums2 []int) int {
	s1 := map[int]bool{}
	s2 := map[int]bool{}
	for _, x := range nums1 {
		s1[x] = true
	}
	for _, x := range nums2 {
		s2[x] = true
	}
	a, b, c := 0, 0, 0
	for x := range s1 {
		if !s2[x] {
			a++
		}
	}
	for x := range s2 {
		if !s1[x] {
			b++
		} else {
			c++
		}
	}
	n := len(nums1)
	a = min(a, n/2)
	b = min(b, n/2)
	return min(a+b+c, n)
}
```

### Rust

> 源码：[3002 Maximum Size of a Set After Removals.rs](./3002%20Maximum%20Size%20of%20a%20Set%20After%20Removals.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-size-of-a-set-after-removals/description/

use std::collections::HashSet;

impl Solution {
    pub fn maximum_set_size(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let n = nums1.len();
        let s1: HashSet<i32> = nums1.into_iter().collect();
        let s2: HashSet<i32> = nums2.into_iter().collect();
        let mut a = 0usize;
        for &x in &s1 {
            if !s2.contains(&x) {
                a += 1;
            }
        }
        let mut b = 0usize;
        let mut c = 0usize;
        for &x in &s2 {
            if !s1.contains(&x) {
                b += 1;
            } else {
                c += 1;
            }
        }
        a = a.min(n / 2);
        b = b.min(n / 2);
        (a + b + c).min(n) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3002](https://leetcode.cn/problems/maximum-size-of-a-set-after-removals/description/) · [LeetCode #3002](https://leetcode.com/problems/maximum-size-of-a-set-after-removals/description/)。
