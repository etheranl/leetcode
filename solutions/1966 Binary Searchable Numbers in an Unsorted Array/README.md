# [1966. 未排序数组中的可被二分查找的数 (Binary Searchable Numbers in an Unsorted Array) 🔒](https://leetcode.cn/problems/binary-searchable-numbers-in-an-unsorted-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`二分查找`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-searchable-numbers-in-an-unsorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-searchable-numbers-in-an-unsorted-array/description/) | 源码：[JavaScript](./1966%20Binary%20Searchable%20Numbers%20in%20an%20Unsorted%20Array.js) · [Go](./1966%20Binary%20Searchable%20Numbers%20in%20an%20Unsorted%20Array.go) · [Rust](./1966%20Binary%20Searchable%20Numbers%20in%20an%20Unsorted%20Array.rs)

## 题目描述

<p>有一个 <strong>类似</strong> <a href="https://leetcode.com/explore/learn/card/binary-search/" target="_blank">二分查找</a>&nbsp;的方法。 这个方法有两个入参: <code>sequence</code> 是一个整数数组， <code>target</code> 是一个整数。 这个方法可以判断 <code>target</code> 是否存在 <code>sequence</code>中。</p>

<p>该方法的伪代码如下：</p>

<pre>
func(sequence, target)
  while sequence is not empty
    <strong>randomly</strong> choose an element from sequence as the pivot
    if pivot = target, return <strong>true</strong>
    else if pivot &lt; target, remove pivot and all elements to its left from the sequence
    else, remove pivot and all elements to its right from the sequence
  end while
  return <strong>false</strong></pre>

<p>当 <code>sequence</code> 是排好序时, 这个方法对 <strong>所有</strong> 值都可正常判断。如果&nbsp;<code>sequence</code>&nbsp;不是排好序的, 该方法并不是对所有值都可正常判断, 但对<strong>一些</strong> 值仍可正常判断。</p>

<p>给定一个仅包含<strong>不同</strong>数字的数组 <code>nums</code>表示 <code>sequence</code>， nums<strong>是否排序未知</strong>，对于 <strong>所有可能</strong>的选择, 返回通过这个方法<b>保证</b>能找到的值的数量。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> nums = [7]
<strong>输出:</strong> 1
<strong>解释</strong>: 
7 保证能被找到.
因为数组中只有一个数字, 7 一定会被选中. 因为选中的值等于target, 这个方法会返回 true.
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> nums = [-1,5,2]
<strong>输出:</strong> 1
<strong>解释</strong>: 
只有 -1 保证能被找到.
如果 -1 被选中, 这个方法就会返回 true.
如果 5 被选中, 5 和 2 会被移除。 在下一次循环时, 这个序列只有一个元素： -1 ，这个方法就会返回 true.
如果 2 被选中, 2 将会被移除。 在下次循环时, 这个序列里将会有 -1 和 5. 无论哪个数字被选中, 这个方法都会找到 -1 且返回 true.

5 不能保证被找到。
如果 2 被选中, -1, 5 和 2 将会被移除。 这个序列将会被清空且这个方法会返回 false。

2 不能保证被找到.
如果 5 被选中, 5 和 2 将会被移除。在下次循环时, 这个序列只会有一个元素： -1 且这个方法会返回 false。

因为只有-1 是保证能被找到的, 你应该返回 1.
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums</code>&nbsp;中所有值都&nbsp;<b>不同</b>.</li>
</ul>

<p>&nbsp;</p>

<p><strong>提升:</strong>&nbsp;如果&nbsp;<code>nums</code> 存在&nbsp;<strong>重复的值</strong>, 你会如何修改你的算法吗?&nbsp;</p>

## 解题思路（中文）

### 方法一：维护前缀最大值和后缀最小值

> **思考**
>
> 二分每次丢弃中点一侧。一个值能被搜到，必须大于左侧所有值且小于右侧所有值，否则错误的一半可能被丢掉。
>
> 从左维护前缀最大，从右维护后缀最小，两遍标记不满足者，最后统计仍合法的个数。

我们注意到，对于数组中的每个元素，如果它是可被二分搜索的，那么需要满足两个条件：

1. 这个元素大于它的左边所有元素，否则，如果左边存在比当前元素大的元素，那么就会被移除，导致无法找到当前元素；
2. 这个元素小于它的右边所有元素，否则，如果右边存在比当前元素小的元素，那么就会被移除，导致无法找到当前元素。

我们创建一个数组 $ok$，其中 $ok[i]$ 表示 $\textit{nums}[i]$ 是否是可被二分搜索的。初始时 $ok[i]$ 都为 $1$。

我们先从左到右遍历数组，维护前缀最大值 $mx$，如果当前元素 $x$ 比 $mx$ 小，那么 $x$ 就不是可被二分搜索的，我们将 $ok[i]$ 置为 $0$，否则，我们将 $mx$ 更新为 $x$。

然后我们从右到左遍历数组，维护后缀最小值 $mi$，如果当前元素 $x$ 比 $mi$ 大，那么 $x$ 就不是可被二分搜索的，我们将 $ok[i]$ 置为 $0$，否则，我们将 $mi$ 更新为 $x$。

最后我们统计 $ok$ 中的 $1$ 的个数，即为可被二分搜索的元素的个数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Binary search discards one side of the midpoint. A value is searchable only if it exceeds every left neighbor and is below every right neighbor; otherwise the wrong half may be dropped.
>
> A left-to-right prefix-max pass and a right-to-left suffix-min pass mark failures; the remaining ones are counted.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["从左到右计算前缀最大值数组 leftMax"]
    A --> B["从右到左计算后缀最小值数组 rightMin"]
    B --> C["遍历下标 i，初始化计数 ans = 0"]
    C --> D{"leftMax[i] == nums[i] 且 rightMin[i] == nums[i]?"}
    D -->|"是"| E["满足大于左侧且小于右侧，ans 加 1"]
    D -->|"否"| C
    E --> C
    C -->|"遍历结束"| Z(["返回可被二分查找的个数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1966 Binary Searchable Numbers in an Unsorted Array.js](./1966%20Binary%20Searchable%20Numbers%20in%20an%20Unsorted%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-searchable-numbers-in-an-unsorted-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var binarySearchableNumbers = function(nums) {
  const n = nums.length;
  const leftMax = new Array(n);
  const rightMin = new Array(n);

  leftMax[0] = nums[0];
  for (let i = 1; i < n; i++) {
    leftMax[i] = Math.max(leftMax[i - 1], nums[i]);
  }

  rightMin[n - 1] = nums[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    rightMin[i] = Math.min(rightMin[i + 1], nums[i]);
  }

  let count = 0;

  for (let i = 0; i < n; i++) {
    const leftMaxVal = i > 0 ? leftMax[i - 1] : -Infinity;
    const rightMinVal = i < n - 1 ? rightMin[i + 1] : Infinity;

    if (leftMaxVal < nums[i] && nums[i] < rightMinVal) {
      count++;
    }
  }

  return count;
};
```

### Go

> 源码：[1966 Binary Searchable Numbers in an Unsorted Array.go](./1966%20Binary%20Searchable%20Numbers%20in%20an%20Unsorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/binary-searchable-numbers-in-an-unsorted-array/description/

func binarySearchableNumbers(nums []int) (ans int) {
	n := len(nums)
	ok := make([]int, n)
	for i := range ok {
		ok[i] = 1
	}
	mx, mi := -1000000, 1000000
	for i, x := range nums {
		if x < mx {
			ok[i] = 0
		} else {
			mx = x
		}
	}
	for i := n - 1; i >= 0; i-- {
		if nums[i] > mi {
			ok[i] = 0
		} else {
			mi = nums[i]
		}
		ans += ok[i]
	}
	return
}
```

### Rust

> 源码：[1966 Binary Searchable Numbers in an Unsorted Array.rs](./1966%20Binary%20Searchable%20Numbers%20in%20an%20Unsorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-searchable-numbers-in-an-unsorted-array/description/

impl Solution {
    pub fn binary_searchable_numbers(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ok = vec![true; n];
        let mut mx = i32::MIN;
        for (i, &x) in nums.iter().enumerate() {
            if x < mx {
                ok[i] = false;
            } else {
                mx = x;
            }
        }
        let mut mi = i32::MAX;
        let mut ans = 0;
        for i in (0..n).rev() {
            if nums[i] > mi {
                ok[i] = false;
            } else {
                mi = nums[i];
            }
            if ok[i] {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1966](https://leetcode.cn/problems/binary-searchable-numbers-in-an-unsorted-array/description/) · [LeetCode #1966](https://leetcode.com/problems/binary-searchable-numbers-in-an-unsorted-array/description/)。
