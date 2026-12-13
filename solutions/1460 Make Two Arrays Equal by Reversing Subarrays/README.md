# [1460. 通过翻转子数组使两个数组相等 (Make Two Arrays Equal by Reversing Subarrays)](https://leetcode.cn/problems/make-two-arrays-equal-by-reversing-subarrays/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/make-two-arrays-equal-by-reversing-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/description/) | 源码：[JavaScript](./1460%20Make%20Two%20Arrays%20Equal%20by%20Reversing%20Subarrays.js) · [Go](./1460%20Make%20Two%20Arrays%20Equal%20by%20Reversing%20Subarrays.go) · [Rust](./1460%20Make%20Two%20Arrays%20Equal%20by%20Reversing%20Subarrays.rs)

## 题目描述

<p>给你两个长度相同的整数数组&nbsp;<code>target</code>&nbsp;和&nbsp;<code>arr</code>&nbsp;。每一步中，你可以选择&nbsp;<code>arr</code>&nbsp;的任意 <strong>非空子数组</strong>&nbsp;并将它翻转。你可以执行此过程任意次。</p>

<p><em>如果你能让 <code>arr</code>&nbsp;变得与 <code>target</code>&nbsp;相同，返回 True；否则，返回 False 。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>target = [1,2,3,4], arr = [2,4,1,3]
<strong>输出：</strong>true
<strong>解释：</strong>你可以按照如下步骤使 arr 变成 target：
1- 翻转子数组 [2,4,1] ，arr 变成 [1,4,2,3]
2- 翻转子数组 [4,2] ，arr 变成 [1,2,4,3]
3- 翻转子数组 [4,3] ，arr 变成 [1,2,3,4]
上述方法并不是唯一的，还存在多种将 arr 变成 target 的方法。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>target = [7], arr = [7]
<strong>输出：</strong>true
<strong>解释：</strong>arr 不需要做任何翻转已经与 target 相等。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>target = [3,7,9], arr = [3,7,11]
<strong>输出：</strong>false
<strong>解释：</strong>arr 没有数字 9 ，所以无论如何也无法变成 target 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>target.length == arr.length</code></li>
	<li><code>1 &lt;= target.length &lt;= 1000</code></li>
	<li><code>1 &lt;= target[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 任意子数组翻转等价于可以任意重排。 $n\le 1000$，两数组排序后相等当且仅当能互变。

如果两个数组排序后相等，那么它们可以通过翻转子数组变成相等的数组。

因此，我们只需要对两个数组进行排序，然后判断排序后的数组是否相等即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Reversing subarrays generates every permutation. $n\le 1000$, so the arrays can be equalized iff they match after sorting.

If two arrays are equal after sorting, then they can be made equal by reversing sub-arrays.

Therefore, we only need to sort the two arrays and then check if the sorted arrays are equal.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标数组 target 与数组 arr"]) --> A["对数组 target 执行升序排序"]
    A --> B["对数组 arr 执行升序排序"]
    B --> C{"排序后两数组逐位元素完全相等?"}
    C -->|"是"| D(["可通过若干次子数组翻转互变，返回 true"])
    C -->|"否"| E(["元素频次不同，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1460 Make Two Arrays Equal by Reversing Subarrays.js](./1460%20Make%20Two%20Arrays%20Equal%20by%20Reversing%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/description/
 */

/**
 * @param {number[]} target
 * @param {number[]} arr
 * @return {boolean}
 */
function canBeEqual(target, arr) {
    target.sort();
    arr.sort();
    return target.every((x, i) => x === arr[i]);
}
```

### Go

> 源码：[1460 Make Two Arrays Equal by Reversing Subarrays.go](./1460%20Make%20Two%20Arrays%20Equal%20by%20Reversing%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/description/

func canBeEqual(target []int, arr []int) bool {
	sort.Ints(target)
	sort.Ints(arr)
	return reflect.DeepEqual(target, arr)
}
```

### Rust

> 源码：[1460 Make Two Arrays Equal by Reversing Subarrays.rs](./1460%20Make%20Two%20Arrays%20Equal%20by%20Reversing%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/description/

impl Solution {
    pub fn can_be_equal(mut target: Vec<i32>, mut arr: Vec<i32>) -> bool {
        target.sort();
        arr.sort();
        target == arr
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1460](https://leetcode.cn/problems/make-two-arrays-equal-by-reversing-subarrays/description/) · [LeetCode #1460](https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/description/)。
