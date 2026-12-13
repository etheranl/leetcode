# [1874. 两个数组的最小乘积和 (Minimize Product Sum of Two Arrays) 🔒](https://leetcode.cn/problems/minimize-product-sum-of-two-arrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-product-sum-of-two-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-product-sum-of-two-arrays/description/) | 源码：[JavaScript](./1874%20Minimize%20Product%20Sum%20of%20Two%20Arrays.js) · [Go](./1874%20Minimize%20Product%20Sum%20of%20Two%20Arrays.go) · [Rust](./1874%20Minimize%20Product%20Sum%20of%20Two%20Arrays.rs)

## 题目描述

<p>给定两个<strong>长度相等</strong>的数组<code>a</code>和<code>b</code>，它们的<strong>乘积和</strong>为数组中所有的<code>a[i] * b[i]</code>之和，其中<code>0 &lt;= i &lt; a.length</code>。</p>

<ul>
	<li>比如<code>a = [1,2,3,4]</code>，<code>b = [5,2,3,1]</code>时，它们的<strong>乘积和</strong>为<code>1*5 + 2*2 + 3*3 + 4*1 = 22</code></li>
</ul>

<p>现有两个长度都为<code>n</code>的数组<code>nums1</code>和<code>nums2</code>，你可以以<strong>任意顺序排序</strong><code>nums1</code>，请返回它们的<strong>最小乘积和</strong>。</p>

<p><strong>示例 1:</strong></p>

<pre><strong>输入:</strong> nums1 = [5,3,4,2], nums2 = [4,2,2,5]
<strong>输出:</strong> 40
<strong>解释: </strong>将 num1 重新排列为 [3,5,4,2] 后，可由<b> </b>[3,5,4,2] 和 [4,2,2,5] 得到最小乘积和 3*4 + 5*2 + 4*2 + 2*5 = 40。
</pre>

<p><strong>示例 2:</strong></p>

<pre><strong>输入:</strong> nums1 = [2,1,4,5,7], nums2 = [3,2,4,8,6]
<strong>输出:</strong> 65
<strong>解释:</strong> 将 num1 重新排列为 [5,7,4,1,2] 后，可由<b> </b>[5,7,4,1,2] 和 [3,2,4,8,6] 得到最小乘积和 5*3 + 7*2 + 4*4 + 1*8 + 2*6 = 65。
</pre>

<p> </p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 两数组对应相乘再求和，其中一个可任意重排，求最小乘积和。正数情形下，大数应配小数。
>
> 将 $\textit{nums1}$ 升序、 $\textit{nums2}$ 降序后对应相乘累加，即重新排列中的最小点积。

由于两个数组都是正整数，要使得乘积和最小，我们可以将两个数组中的最大值和最小值相乘，次大值和次小值相乘，以此类推。

因此，我们将数组 $\textit{nums1}$ 按照升序排序，将数组 $\textit{nums2}$ 按照降序排序，然后将两个数组对应位置的元素相乘，累加即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums1}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> We may reorder one array and want the minimum of $\sum \textit{nums1}[i]\cdot \textit{nums2}[i]$. For positive numbers, large values should pair with small ones.
>
> Sort $\textit{nums1}$ ascending and $\textit{nums2}$ descending, then sum the pairwise products.

Since both arrays consist of positive integers, to minimize the sum of products, we can multiply the largest value in one array with the smallest value in the other array, the second largest with the second smallest, and so on.

Therefore, we sort the array $\textit{nums1}$ in ascending order and the array $\textit{nums2}$ in descending order. Then, we multiply the corresponding elements of the two arrays and sum the results.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums1}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["将 nums1 按升序排序"]
    A --> B["将 nums2 按降序排序"]
    B --> C["遍历下标 i 累加乘积 nums1[i] × nums2[i]"]
    C --> Z(["返回最小乘积和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1874 Minimize Product Sum of Two Arrays.js](./1874%20Minimize%20Product%20Sum%20of%20Two%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-product-sum-of-two-arrays/description/
 */

function minProductSum(nums1, nums2) {
    nums1.sort((a, b)=>a - b);
    nums2.sort((a, b)=>b - a);
    let ans = 0;
    for(let i = 0; i < nums1.length; ++i){
        ans += nums1[i] * nums2[i];
    }
    return ans;
}
```

### Go

> 源码：[1874 Minimize Product Sum of Two Arrays.go](./1874%20Minimize%20Product%20Sum%20of%20Two%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/minimize-product-sum-of-two-arrays/description/

func minProductSum(nums1 []int, nums2 []int) (ans int) {
	sort.Ints(nums1)
	sort.Ints(nums2)
	for i, x := range nums1 {
		ans += x * nums2[len(nums2)-1-i]
	}
	return
}
```

### Rust

> 源码：[1874 Minimize Product Sum of Two Arrays.rs](./1874%20Minimize%20Product%20Sum%20of%20Two%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-product-sum-of-two-arrays/description/

impl Solution {
    pub fn min_product_sum(mut nums1: Vec<i32>, mut nums2: Vec<i32>) -> i32 {
        nums1.sort_unstable();
        nums2.sort_unstable();
        nums1
            .iter()
            .zip(nums2.iter().rev())
            .map(|(&a, &b)| a * b)
            .sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1874](https://leetcode.cn/problems/minimize-product-sum-of-two-arrays/description/) · [LeetCode #1874](https://leetcode.com/problems/minimize-product-sum-of-two-arrays/description/)。
