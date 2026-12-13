# [3400. 右移后的最大匹配索引数 (Maximum Number of Matching Indices After Right Shifts) 🔒](https://leetcode.cn/problems/maximum-number-of-matching-indices-after-right-shifts/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-matching-indices-after-right-shifts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-matching-indices-after-right-shifts/description/) | 源码：[JavaScript](./3400%20Maximum%20Number%20of%20Matching%20Indices%20After%20Right%20Shifts.js) · [Go](./3400%20Maximum%20Number%20of%20Matching%20Indices%20After%20Right%20Shifts.go) · [Rust](./3400%20Maximum%20Number%20of%20Matching%20Indices%20After%20Right%20Shifts.rs)

## 题目描述

<p>给定两个长度相同的整数数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>。</p>

<p>如果&nbsp;<code>nums1[i] == nums2[i]</code>&nbsp;则认为下标&nbsp;<code>i</code> 是 <strong>匹配</strong> 的。</p>

<p>返回在&nbsp;<code>nums1</code>&nbsp;上进行任意次数 <strong>右移</strong>&nbsp;后 <strong>最大</strong>&nbsp;的 <strong>匹配&nbsp;</strong>下标数量。</p>

<p><strong>右移&nbsp;</strong>是对于所有下标，将位于下标&nbsp;<code>i</code>&nbsp;的元素移动到&nbsp;<code>(i + 1) % n</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums1 = [3,1,2,3,1,2], nums2 = [1,2,3,1,2,3]</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><strong>解释：</strong></p>

<p>如果我们右移&nbsp;<code>nums1</code> 2 次，它变为&nbsp;<code>[1, 2, 3, 1, 2, 3]</code>。每个下标都匹配，所以输出为 6。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums1 = [1,4,2,5,3,1], nums2 = [2,3,1,2,4,6]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>如果我们右移&nbsp;<code>nums1</code> 3 次，它变为&nbsp;<code>[5, 3, 1, 1, 4, 2]</code>。下标 1，2，4 匹配，所以输出为 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums1.length == nums2.length</code></li>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 3000</code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 题目要求对 $\textit{nums1}$ 做若干次循环右移后，统计与 $\textit{nums2}$ 同下标相等的位置数，并取最大值。若对每个偏移都物化一份新数组，额外的写入并不能改变比较次数。
>
> $n \le 3000$，枚举全部 $n$ 种偏移并逐位比较的时间约为 $O(n^2)$，可以接受。匹配只取决于相对错位，因此不必真正旋转。
>
> 注意到右移 $k$ 次后，原下标 $(i+k)\bmod n$ 的元素落到位置 $i$。为此枚举 $k$，用 $\textit{nums1}[(i+k)\bmod n]$ 与 $\textit{nums2}[i]$ 比较并累计，再取最大值即可。

我们可以枚举右移的次数 $k$，其中 $0 \leq k \lt n$。对于每一个 $k$，我们可以计算出右移 $k$ 次后的数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的匹配下标数量，取最大值作为答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums1}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> We need the maximum number of index-wise matches after some cyclic right shifts of $\textit{nums1}$. Materializing a rotated copy for every offset does not reduce the number of comparisons.
>
> With $n \le 3000$, enumerating all $n$ offsets and comparing element-wise is $O(n^2)$ and fits the limits. Matching depends only on the relative offset, so an explicit rotation is unnecessary.
>
> After $k$ right shifts, the value originally at $(i+k)\bmod n$ lands at index $i$. We therefore enumerate $k$, compare $\textit{nums1}[(i+k)\bmod n]$ with $\textit{nums2}[i]$, and keep the maximum count.

We can enumerate the number of right shifts $k$, where $0 \leq k < n$. For each $k$, we can calculate the number of matching indices between the array $\textit{nums1}$ after right shifting $k$ times and $\textit{nums2}$. The maximum value is taken as the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums1}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长数组 nums1 与 nums2"]) --> A["外层枚举右移次数 k ∈ [0, n-1]"]
    A --> B["初始化当前匹配数 t = 0"]
    B --> C["内层遍历下标 i 比较 nums1[(i+k)%n] 与 nums2[i]"]
    C --> D{"两位置元素相等?"}
    D -->|"是"| E["当前计数 t 加 1"]
    D -->|"否"| C
    E --> F["用 t 更新最大匹配数 ans"]
    F --> Z(["返回全局最大匹配索引数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3400 Maximum Number of Matching Indices After Right Shifts.js](./3400%20Maximum%20Number%20of%20Matching%20Indices%20After%20Right%20Shifts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-matching-indices-after-right-shifts/description/
 */

function maximumMatchingIndices(nums1, nums2) {
    const n = nums1.length;
    let ans = 0;
    for(let k = 0; k < n; ++k){
        let t = 0;
        for(let i = 0; i < n; ++i){
            if (nums1[(i + k) % n] === nums2[i]) {
                ++t;
            }
        }
        ans = Math.max(ans, t);
    }
    return ans;
}
```

### Go

> 源码：[3400 Maximum Number of Matching Indices After Right Shifts.go](./3400%20Maximum%20Number%20of%20Matching%20Indices%20After%20Right%20Shifts.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-matching-indices-after-right-shifts/description/

func maximumMatchingIndices(nums1 []int, nums2 []int) (ans int) {
	n := len(nums1)
	for k := range nums1 {
		t := 0
		for i, x := range nums2 {
			if nums1[(i+k)%n] == x {
				t++
			}
		}
		ans = max(ans, t)
	}
	return
}
```

### Rust

> 源码：[3400 Maximum Number of Matching Indices After Right Shifts.rs](./3400%20Maximum%20Number%20of%20Matching%20Indices%20After%20Right%20Shifts.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-matching-indices-after-right-shifts/description/

impl Solution {
    pub fn maximum_matching_indices(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let n = nums1.len();
        let mut ans = 0i32;
        for k in 0..n {
            let mut t = 0i32;
            for (i, &x) in nums2.iter().enumerate() {
                if nums1[(i + k) % n] == x {
                    t += 1;
                }
            }
            ans = ans.max(t);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3400](https://leetcode.cn/problems/maximum-number-of-matching-indices-after-right-shifts/description/) · [LeetCode #3400](https://leetcode.com/problems/maximum-number-of-matching-indices-after-right-shifts/description/)。
