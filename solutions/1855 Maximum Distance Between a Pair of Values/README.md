# [1855. 下标对中的最大距离 (Maximum Distance Between a Pair of Values)](https://leetcode.cn/problems/maximum-distance-between-a-pair-of-values/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-distance-between-a-pair-of-values/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/description/) | 源码：[JavaScript](./1855%20Maximum%20Distance%20Between%20a%20Pair%20of%20Values.js) · [Go](./1855%20Maximum%20Distance%20Between%20a%20Pair%20of%20Values.go) · [Rust](./1855%20Maximum%20Distance%20Between%20a%20Pair%20of%20Values.rs)

## 题目描述

<p>给你两个 <strong>非递增</strong> 的整数数组 <code>nums1</code>​​​​​​ 和 <code>nums2</code>​​​​​​ ，数组下标均 <strong>从 0 开始</strong> 计数。</p>

<p>下标对 <code>(i, j)</code> 中 <code>0 &lt;= i &lt; nums1.length</code> 且 <code>0 &lt;= j &lt; nums2.length</code> 。如果该下标对同时满足 <code>i &lt;= j</code> 且 <code>nums1[i] &lt;= nums2[j]</code> ，则称之为 <strong>有效</strong> 下标对，该下标对的 <strong>距离</strong> 为 <code>j - i</code>​​ 。​​</p>

<p>返回所有 <strong>有效</strong> 下标对<em> </em><code>(i, j)</code><em> </em>中的 <strong>最大距离</strong> 。如果不存在有效下标对，返回 <code>0</code> 。</p>

<p>一个数组 <code>arr</code> ，如果每个 <code>1 &lt;= i &lt; arr.length</code> 均有 <code>arr[i-1] &gt;= arr[i]</code> 成立，那么该数组是一个 <strong>非递增</strong> 数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [55,30,5,4,2], nums2 = [100,20,10,10,5]
<strong>输出：</strong>2
<strong>解释：</strong>有效下标对是 (0,0), (2,2), (2,3), (2,4), (3,3), (3,4) 和 (4,4) 。
最大距离是 2 ，对应下标对 (2,4) 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [2,2,2], nums2 = [10,10,1]
<strong>输出：</strong>1
<strong>解释：</strong>有效下标对是 (0,0), (0,1) 和 (1,1) 。
最大距离是 1 ，对应下标对 (0,1) 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [30,29,19,5], nums2 = [25,25,25,25,25]
<strong>输出：</strong>2
<strong>解释：</strong>有效下标对是 (2,2), (2,3), (2,4), (3,3) 和 (3,4) 。
最大距离是 2 ，对应下标对 (2,4) 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[j] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums1</code> 和 <code>nums2</code> 都是 <strong>非递增</strong> 数组</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 两数组均非递增，求满足 $i\le j$ 且 $\textit{nums1}[i]\le \textit{nums2}[j]$ 的最大 $j-i$。枚举全部下标对为 $O(mn)$， $n\le 10^5$ 不可行。
>
> 对固定 $i$，最远的合法 $j$ 是 $\textit{nums2}[i:]$ 中最后一个不小于 $\textit{nums1}[i]$ 的位置。将 $\textit{nums2}$ 反转后可用二分查找该位置。

假设 $\textit{nums1}$, $\textit{nums2}$ 的长度分别为 $m$ 和 $n$。

遍历数组 $\textit{nums1}$，对于每个数字 $\textit{nums1}[i]$，二分查找 $\textit{nums2}$ 在 $[i,n)$ 范围内的数字，找到**最后一个**大于等于 $\textit{nums1}[i]$ 的位置 $j$，计算此位置与 $i$ 的距离，并更新最大距离值 $\textit{ans}$。

时间复杂度 $O(m \log n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Both arrays are nonincreasing; we want the largest $j-i$ with $i\le j$ and $\textit{nums1}[i]\le \textit{nums2}[j]$. Trying every pair is $O(mn)$ and too slow for $n\le 10^5$.
>
> For a fixed $i$, the farthest legal $j$ is the last index in $\textit{nums2}[i:]$ that is at least $\textit{nums1}[i]$. Reversing $\textit{nums2}$ lets us find that index by binary search.

Assume the lengths of $\textit{nums1}$ and $\textit{nums2}$ are $m$ and $n$ respectively.

Traverse array $\textit{nums1}$, for each number $\textit{nums1}[i]$, perform a binary search for numbers in $\textit{nums2}$ in the range $[i,n)$, find the **last** position $j$ that is greater than or equal to $\textit{nums1}[i]$, calculate the distance between this position and $i$, and update the maximum distance value $\textit{ans}$.

The time complexity is $O(m \log n)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of $\textit{nums1}$ and $\textit{nums2}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 ans = 0, 遍历 nums1 下标 i"]) --> A["在 nums2[i..n-1] 设二分边界 left = i, right = n-1"]
    A --> B{"nums2[mid] ≥ nums1[i]?"}
    B -->|"是"| C["收缩左界 left = mid 向右找最远"]
    B -->|"否"| D["收缩右界 right = mid - 1"]
    C --> A
    D --> A
    A -->|"二分结束"| E["若 nums2[left] ≥ nums1[i] 更新 ans = max(ans, left - i)"]
    E --> Z(["遍历完所有 i 后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1855 Maximum Distance Between a Pair of Values.js](./1855%20Maximum%20Distance%20Between%20a%20Pair%20of%20Values.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maxDistance = function (nums1, nums2) {
    let ans = 0;
    let m = nums1.length;
    let n = nums2.length;
    for (let i = 0; i < m; ++i) {
        let left = i;
        let right = n - 1;
        while (left < right) {
            const mid = (left + right + 1) >> 1;
            if (nums2[mid] >= nums1[i]) {
                left = mid;
            } else {
                right = mid - 1;
            }
        }
        ans = Math.max(ans, left - i);
    }
    return ans;
};
```

### Go

> 源码：[1855 Maximum Distance Between a Pair of Values.go](./1855%20Maximum%20Distance%20Between%20a%20Pair%20of%20Values.go)

```go
// @desc see:https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/description/

func maxDistance(nums1 []int, nums2 []int) int {
	ans, n := 0, len(nums2)
	for i, num := range nums1 {
		left, right := i, n-1
		for left < right {
			mid := (left + right + 1) >> 1
			if nums2[mid] >= num {
				left = mid
			} else {
				right = mid - 1
			}
		}
		if ans < left-i {
			ans = left - i
		}
	}
	return ans
}
```

### Rust

> 源码：[1855 Maximum Distance Between a Pair of Values.rs](./1855%20Maximum%20Distance%20Between%20a%20Pair%20of%20Values.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/description/

impl Solution {
    pub fn max_distance(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let m = nums1.len();
        let n = nums2.len();
        let mut res = 0;
        for i in 0..m {
            let mut left = i;
            let mut right = n;
            while left < right {
                let mid = left + (right - left) / 2;
                if nums2[mid] >= nums1[i] {
                    left = mid + 1;
                } else {
                    right = mid;
                }
            }
            res = res.max(left as i32 - i as i32 - 1);
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1855](https://leetcode.cn/problems/maximum-distance-between-a-pair-of-values/description/) · [LeetCode #1855](https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/description/)。
