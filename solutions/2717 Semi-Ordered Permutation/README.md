# [2717. 半有序排列 (Semi-Ordered Permutation)](https://leetcode.cn/problems/semi-ordered-permutation/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/semi-ordered-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/semi-ordered-permutation/description/) | 源码：[JavaScript](./2717%20Semi-Ordered%20Permutation.js) · [Go](./2717%20Semi-Ordered%20Permutation.go) · [Rust](./2717%20Semi-Ordered%20Permutation.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的整数排列 <code>nums</code> 。</p>

<p>如果排列的第一个数字等于 <code>1</code> 且最后一个数字等于 <code>n</code> ，则称其为 <strong>半有序排列</strong> 。你可以执行多次下述操作，直到将 <code>nums</code> 变成一个 <strong>半有序排列</strong> ：</p>

<ul>
	<li>选择 <code>nums</code> 中相邻的两个元素，然后交换它们。</li>
</ul>

<p>返回使 <code>nums</code> 变成 <strong>半有序排列</strong> 所需的最小操作次数。</p>

<p><strong>排列</strong> 是一个长度为 <code>n</code> 的整数序列，其中包含从 <code>1</code> 到 <code>n</code> 的每个数字恰好一次。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1,4,3]
<strong>输出：</strong>2
<strong>解释：</strong>可以依次执行下述操作得到半有序排列：
1 - 交换下标 0 和下标 1 对应元素。排列变为 [1,2,4,3] 。
2 - 交换下标 2 和下标 3 对应元素。排列变为 [1,2,3,4] 。
可以证明，要让 nums 成为半有序排列，不存在执行操作少于 2 次的方案。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,1,3]
<strong>输出：</strong>3
<strong>解释：
</strong>可以依次执行下述操作得到半有序排列：
1 - 交换下标 1 和下标 2 对应元素。排列变为 [2,1,4,3] 。
2 - 交换下标 0 和下标 1 对应元素。排列变为 [1,2,4,3] 。
3 - 交换下标 2 和下标 3 对应元素。排列变为 [1,2,3,4] 。
可以证明，要让 nums 成为半有序排列，不存在执行操作少于 3 次的方案。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,4,2,5]
<strong>输出：</strong>0
<strong>解释：</strong>这个排列已经是一个半有序排列，无需执行任何操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length == n &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i]&nbsp;&lt;= 50</code></li>
	<li><code>nums</code> 是一个 <strong>排列</strong></li>
</ul>

## 解题思路（中文）

### 方法一：寻找 1 和 n 的位置

> **思考**
>
> 相邻交换把 $1$ 换到最左、 $n$ 换到最右，求最少次数。任意排列可用相邻交换排序，但我们只关心这两个键的位移。
>
> $1$ 左移 $i$ 步， $n$ 右移 $n-1-j$ 步。若 $1$ 最初在 $n$ 右侧，两者相向经过时少算一次交换，故再减 $1$。一次遍历记下两个下标即可。

我们可以先找到 $1$ 和 $n$ 的下标 $i$ 和 $j$，然后根据 $i$ 和 $j$ 的相对位置，判断需要交换的次数。

如果 $i \lt j$，那么需要交换的次数为 $i + n - j - 1$；如果 $i \gt j$，那么需要交换的次数为 $i + n - j - 2$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Find the Positions of 1 and n

> **Thinking**
>
> Adjacent swaps should send $1$ to the left end and $n$ to the right end. A full sort is unnecessary; only those two keys move.
>
> $1$ needs $i$ left swaps and $n$ needs $n-1-j$ right swaps. If $1$ starts to the right of $n$, their crossing shares one swap, so we subtract one more. A single scan records the two indices.

We can first find the indices $i$ and $j$ of $1$ and $n$, respectively. Then, based on the relative positions of $i$ and $j$, we can determine the number of swaps required.

If $i < j$, the number of swaps required is $i + n - j - 1$. If $i > j$, the number of swaps required is $i + n - j - 2$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 nums"]) --> A["定位最小值 1 的下标 i 与最大值 n 的下标 j"]
    A --> B{"1 在 n 左侧 (i 小于 j)?"}
    B -->|"是"| C["交换总次数 = i + (n - 1 - j)"]
    B -->|"否"| D["两者交叉会省一步，总次数 = i + (n - 1 - j) - 1"]
    C --> Z(["返回最少相邻交换次数"])
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2717 Semi-Ordered Permutation.js](./2717%20Semi-Ordered%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/semi-ordered-permutation/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function semiOrderedPermutation(nums) {
    const n = nums.length;
    const i = nums.indexOf(1);
    const j = nums.indexOf(n);
    const k = i < j ? 1 : 2;
    return i + n - j - k;
}
```

### Go

> 源码：[2717 Semi-Ordered Permutation.go](./2717%20Semi-Ordered%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/semi-ordered-permutation/description/

func semiOrderedPermutation(nums []int) int {
	n := len(nums)
	var i, j int
	for k, x := range nums {
		if x == 1 {
			i = k
		}
		if x == n {
			j = k
		}
	}
	k := 1
	if i > j {
		k = 2
	}
	return i + n - j - k
}
```

### Rust

> 源码：[2717 Semi-Ordered Permutation.rs](./2717%20Semi-Ordered%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/semi-ordered-permutation/description/

impl Solution {
    pub fn semi_ordered_permutation(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let (mut i, mut j) = (0, 0);

        for k in 0..n {
            if nums[k] == 1 {
                i = k;
            }
            if nums[k] == (n as i32) {
                j = k;
            }
        }

        let k = if i < j { 1 } else { 2 };
        (i + n - j - k) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2717](https://leetcode.cn/problems/semi-ordered-permutation/description/) · [LeetCode #2717](https://leetcode.com/problems/semi-ordered-permutation/description/)。
