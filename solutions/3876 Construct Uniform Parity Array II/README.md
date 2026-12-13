# [3876. 构造奇偶一致的数组 II (Construct Uniform Parity Array II)](https://leetcode.cn/problems/construct-uniform-parity-array-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-uniform-parity-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-uniform-parity-array-ii/description/) | 源码：[JavaScript](./3876%20Construct%20Uniform%20Parity%20Array%20II.js) · [Go](./3876%20Construct%20Uniform%20Parity%20Array%20II.go) · [Rust](./3876%20Construct%20Uniform%20Parity%20Array%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的数组 <code>nums1</code>，其中包含 <strong>互不相同</strong> 的整数。</p>

<p>你需要构造另一个长度为 <code>n</code> 的数组 <code>nums2</code>，使得 <code>nums2</code> 中的元素要么全部为<strong>&nbsp;奇数</strong>，要么全部为<strong>&nbsp;偶数</strong>。</p>

<p>对于每个下标 <code>i</code>，你必须从以下两种选择中&nbsp;<strong>任选其一</strong>（顺序不限）：</p>

<ul>
	<li><code>nums2[i] = nums1[i]</code>​​​​​​​</li>
	<li><code>nums2[i] = nums1[i] - nums1[j]</code>，其中 <code>j != i</code>，且满足 <code>nums1[i] - nums1[j] &gt;= 1</code></li>
</ul>

<p>如果能够构造出满足条件的数组，则返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [1,4,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong>​​​​​​​​​​​​​​</p>

<ul>
	<li>设置 <code>nums2[0] = nums1[0] = 1</code>。</li>
	<li>设置 <code>nums2[1] = nums1[1] - nums1[0] = 4 - 1 = 3</code>。</li>
	<li>设置 <code>nums2[2] = nums1[2] = 7</code>。</li>
	<li><code>nums2 = [1, 3, 7]</code>，所有元素均为奇数。因此答案为 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>无法构造出满足所有元素奇偶性相同的 <code>nums2</code>。因此答案为 <code>false</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [4,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>设置 <code>nums2[0] = nums1[0] = 4</code>。</li>
	<li>设置 <code>nums2[1] = nums1[1] = 6</code>。</li>
	<li><code>nums2 = [4, 6]</code>，所有元素均为偶数。因此答案为 <code>true</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums1.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums1</code> 中的所有整数互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 与 I 类似，但差必须为正。全同奇偶仍可直接复制。
>
> 若要得到全奇，须用更大的相反奇偶元去减。最小奇数若小于某个偶数，则该偶数无法变成正的奇数差，也不能保持偶数而使全体变奇。
>
> 因此当存在偶数小于最小奇数时失败，否则可构造。
>
> 无奇数则已全偶，直接成功。

如果 $\textit{nums1}$ 中的所有元素全是奇数或者全是偶数，那么我们可以直接将 $\textit{nums2}$ 设为 $\textit{nums1}$，满足条件。

如果 $\textit{nums1}$ 中既有奇数又有偶数，我们需要找到一个最小的奇数 $mn$，并检查 $\textit{nums1}$ 中是否存在一个偶数 $x$，使得 $x < mn$。如果存在这样的偶数，那么我们无法构造出满足条件的 $\textit{nums2}$，返回 $\textit{false}$；否则返回 $\textit{true}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums1}$ 的长度。

相似题目：

- [3875. 构造奇偶一致的数组 I](https://github.com/doocs/leetcode/blob/main/solution/3800-3899/3875.Construct%20Uniform%20Parity%20Array%20I/README.md)

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> As in part I, except the difference must be positive. An all-same-parity array may still be copied.
>
> To obtain all odds we must subtract a larger opposite-parity value. If the smallest odd is less than some even, that even cannot become a positive odd difference, nor stay even while the rest become odd.
>
> Hence existence of an even smaller than the minimal odd fails; otherwise a construction exists.
>
> If there is no odd, the array is already all even and succeeds.

If all elements in $\textit{nums1}$ are either all odd or all even, we can directly set $\textit{nums2}$ equal to $\textit{nums1}$, which satisfies the condition.

If $\textit{nums1}$ contains both odd and even numbers, we need to find the minimum odd number $mn$, and check whether there exists an even number $x$ in $\textit{nums1}$ such that $x < mn$. If such an even number exists, we cannot construct a valid $\textit{nums2}$, so we return $\textit{false}$; otherwise we return $\textit{true}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums1}$.

Similar problems:

- [3875. Construct Uniform Parity Array I](https://github.com/doocs/leetcode/blob/main/solution/3800-3899/3875.Construct%20Uniform%20Parity%20Array%20I/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums1"]) --> A["遍历所有奇数，求最小奇数 mn"]
    A --> B{"数组中是否存在奇数?"}
    B -->|"否"| C(["全部为偶数，返回 true"])
    B -->|"是"| D["检查所有偶数 x: 是否存在 x 小于 mn?"]
    D -->|"是"| E(["无法通过减法得正奇数，返回 false"])
    D -->|"否"| Z(["所有偶数均可变奇或全偶，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3876 Construct Uniform Parity Array II.js](./3876%20Construct%20Uniform%20Parity%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-uniform-parity-array-ii/description/
 */

/**
 * @param {number[]} nums1
 * @return {boolean}
 */
function uniformArray(nums1) {
    let mn = Number.MAX_SAFE_INTEGER;
    for (const x of nums1){
        if (x % 2 === 1) {
            mn = Math.min(mn, x);
        }
    }
    for (const x of nums1){
        if (x % 2 === 0 && mn !== Number.MAX_SAFE_INTEGER && x < mn) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[3876 Construct Uniform Parity Array II.go](./3876%20Construct%20Uniform%20Parity%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/construct-uniform-parity-array-ii/description/

func uniformArray(nums1 []int) bool {
	mn := int(^uint(0) >> 1)
	for _, x := range nums1 {
		if x%2 == 1 && x < mn {
			mn = x
		}
	}
	for _, x := range nums1 {
		if x%2 == 0 && mn != int(^uint(0)>>1) && x < mn {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[3876 Construct Uniform Parity Array II.rs](./3876%20Construct%20Uniform%20Parity%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-uniform-parity-array-ii/description/

impl Solution {
    pub fn uniform_array(nums1: Vec<i32>) -> bool {
        match nums1.iter().filter(|&&x| x % 2 == 1).min() {
            None => true,
            Some(&mn) => !nums1.iter().any(|&x| x % 2 == 0 && x < mn),
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3876](https://leetcode.cn/problems/construct-uniform-parity-array-ii/description/) · [LeetCode #3876](https://leetcode.com/problems/construct-uniform-parity-array-ii/description/)。
