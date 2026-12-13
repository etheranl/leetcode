# [3875. 构造奇偶一致的数组 I (Construct Uniform Parity Array I)](https://leetcode.cn/problems/construct-uniform-parity-array-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-uniform-parity-array-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-uniform-parity-array-i/description/) | 源码：[JavaScript](./3875%20Construct%20Uniform%20Parity%20Array%20I.js) · [Go](./3875%20Construct%20Uniform%20Parity%20Array%20I.go) · [Rust](./3875%20Construct%20Uniform%20Parity%20Array%20I.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的数组 <code>nums1</code>，其中包含 <strong>互不相同</strong> 的整数。</p>

<p>你需要构造另一个长度为 <code>n</code> 的数组 <code>nums2</code>，使得 <code>nums2</code> 中的元素要么全部为&nbsp;<strong>奇数</strong>，要么全部为<strong>&nbsp;偶数</strong>。</p>

<p>对于每个下标 <code>i</code>，你必须从以下两种选择中<strong>&nbsp;任选其一</strong>（顺序不限）：</p>

<ul>
	<li><code>nums2[i] = nums1[i]</code></li>
	<li><code>nums2[i] = nums1[i] - nums1[j]</code>，其中 <code>j != i</code></li>
</ul>

<p>如果能够构造出满足条件的数组，则返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择 <code>nums2[0] = nums1[0] - nums1[1] = 2 - 3 = -1</code>。</li>
	<li>选择 <code>nums2[1] = nums1[1] = 3</code>。</li>
	<li><code>nums2 = [-1, 3]</code>，两个元素均为奇数。因此答案为 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [4,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong>​​​​​​​</p>

<ul>
	<li>选择 <code>nums2[0] = nums1[0] = 4</code>。</li>
	<li>选择 <code>nums2[1] = nums1[1] = 6</code>。</li>
	<li><code>nums2 = [4, 6]</code>，两个元素均为偶数。因此答案为 <code>true</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums1.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums1[i] &lt;= 100</code></li>
	<li><code>nums1</code> 中的所有整数互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> $\textit{nums2}[i]$ 可取 $\textit{nums1}[i]$ 或 $\textit{nums1}[i]-\textit{nums1}[j]$（无正性约束），且 $\textit{nums2}$ 须全奇或全偶。
>
> 全同奇偶时可直接复制。若既有奇又有偶，用一个相反奇偶的元素去减，差恒为奇，可得到全奇数组。
>
> 两种情形都能构造，故恒为真。
>
> 无需查看具体数值。

如果 $\textit{nums1}$ 中的所有元素全是奇数或者全是偶数，那么我们可以直接将 $\textit{nums2}$ 设为 $\textit{nums1}$，满足条件。

如果 $\textit{nums1}$ 中既有奇数又有偶数，那么我们可以将 $\textit{nums2}$ 中的每个元素都设为 $\textit{nums1}$ 的当前元素减去 $\textit{nums1}$ 中的一个与当前元素奇偶性不同的元素。由于奇数减偶数和偶数减奇数的结果都是奇数，因此 $\textit{nums2}$ 中的所有元素都是奇数，满足条件。

因此，无论 $\textit{nums1}$ 中的元素是全奇数、全偶数，还是既有奇数又有偶数，我们都可以构造出满足条件的 $\textit{nums2}$。所以答案始终是 $\textit{true}$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> $\textit{nums2}[i]$ may be $\textit{nums1}[i]$ or $\textit{nums1}[i]-\textit{nums1}[j]$ with no positivity constraint, and $\textit{nums2}$ must be all odd or all even.
>
> If every entry already shares a parity, copy $\textit{nums1}$. If both parities appear, subtract an opposite-parity value; the difference is always odd, yielding an all-odd array.
>
> Both cases are constructible, so the answer is always true.
>
> The concrete values need not be inspected.

If all elements in $\textit{nums1}$ are either all odd or all even, we can directly set $\textit{nums2}$ equal to $\textit{nums1}$, which satisfies the condition.

If $\textit{nums1}$ contains both odd and even numbers, we can set each element of $\textit{nums2}$ to the current element of $\textit{nums1}$ minus some element in $\textit{nums1}$ with different parity. Since odd minus even and even minus odd both yield an odd number, all elements of $\textit{nums2}$ will be odd, satisfying the condition.

Therefore, regardless of whether the elements in $\textit{nums1}$ are all odd, all even, or a mix of both, we can always construct a valid $\textit{nums2}$. Thus the answer is always $\textit{true}$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1"]) --> A["全同奇偶时直接令 nums2 = nums1 即可满足"]
    A --> B["奇偶混合时任取奇数减另一相反奇偶元必得奇数"]
    B --> C["由于差值无正负要求，总能构造出全奇数组"]
    C --> Z(["恒返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3875 Construct Uniform Parity Array I.js](./3875%20Construct%20Uniform%20Parity%20Array%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-uniform-parity-array-i/description/
 */

/**
 * @param {number[]} nums1
 * @return {boolean}
 */
function uniformArray(nums1) {
    return true;
}
```

### Go

> 源码：[3875 Construct Uniform Parity Array I.go](./3875%20Construct%20Uniform%20Parity%20Array%20I.go)

```go
// @desc see:https://leetcode.com/problems/construct-uniform-parity-array-i/description/

func uniformArray(nums1 []int) bool {
	return true
}
```

### Rust

> 源码：[3875 Construct Uniform Parity Array I.rs](./3875%20Construct%20Uniform%20Parity%20Array%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-uniform-parity-array-i/description/

impl Solution {
    pub fn uniform_array(nums1: Vec<i32>) -> bool {
        drop(nums1);

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3875](https://leetcode.cn/problems/construct-uniform-parity-array-i/description/) · [LeetCode #3875](https://leetcode.com/problems/construct-uniform-parity-array-i/description/)。
