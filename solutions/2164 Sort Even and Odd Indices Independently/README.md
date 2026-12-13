# [2164. 对奇偶下标分别排序 (Sort Even and Odd Indices Independently)](https://leetcode.cn/problems/sort-even-and-odd-indices-independently/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-even-and-odd-indices-independently/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-even-and-odd-indices-independently/description/) | 源码：[JavaScript](./2164%20Sort%20Even%20and%20Odd%20Indices%20Independently.js) · [Go](./2164%20Sort%20Even%20and%20Odd%20Indices%20Independently.go) · [Rust](./2164%20Sort%20Even%20and%20Odd%20Indices%20Independently.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。根据下述规则重排 <code>nums</code> 中的值：</p>

<ol>
	<li>按 <strong>非递增</strong> 顺序排列 <code>nums</code> <strong>奇数下标</strong> 上的所有值。
    <ul>
    	<li>举个例子，如果排序前 <code>nums = [4,<em><strong>1</strong></em>,2,<em><strong>3</strong></em>]</code> ，对奇数下标的值排序后变为 <code>[4,<em><strong>3</strong></em>,2,<em><strong>1</strong></em>]</code> 。奇数下标 <code>1</code> 和 <code>3</code> 的值按照非递增顺序重排。</li>
    </ul>
    </li>
    <li>按 <strong>非递减</strong> 顺序排列 <code>nums</code> <strong>偶数下标</strong> 上的所有值。
    <ul>
    	<li>举个例子，如果排序前 <code>nums = [<em><strong>4</strong></em>,1,<em><strong>2</strong></em>,3]</code> ，对偶数下标的值排序后变为 <code>[<em><strong>2</strong></em>,1,<em><strong>4</strong></em>,3]</code> 。偶数下标 <code>0</code> 和 <code>2</code> 的值按照非递减顺序重排。</li>
    </ul>
    </li>
</ol>

<p>返回重排 <code>nums</code> 的值之后形成的数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,1,2,3]
<strong>输出：</strong>[2,3,4,1]
<strong>解释：</strong>
首先，按非递增顺序重排奇数下标（1 和 3）的值。
所以，nums 从 [4,<em><strong>1</strong></em>,2,<em><strong>3</strong></em>] 变为 [4,<em><strong>3</strong></em>,2,<em><strong>1</strong></em>] 。
然后，按非递减顺序重排偶数下标（0 和 2）的值。
所以，nums 从 [<em><strong>4</strong></em>,1,<em><strong>2</strong></em>,3] 变为 [<em><strong>2</strong></em>,3,<em><strong>4</strong></em>,1] 。
因此，重排之后形成的数组是 [2,3,4,1] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1]
<strong>输出：</strong>[2,1]
<strong>解释：</strong>
由于只有一个奇数下标和一个偶数下标，所以不会发生重排。
形成的结果数组是 [2,1] ，和初始数组一样。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 偶数下标升序、奇数下标降序，两组互不干扰。分别取出排序再写回即可。
>
> 切片 $\textit{nums}[::2]$ 与 $\textit{nums}[1::2]$ 排序后赋回。
>
> 时间由排序主导。

我们可以将奇数下标和偶数下标分别取出来，然后对奇数下标的数组进行非递增排序，对偶数下标的数组进行非递减排序，最后再将两个数组合并即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Even indices sort ascending and odd indices descending; the two groups do not interact. Extract, sort, and write back.
>
> Assign sorted $\textit{nums}[::2]$ and reverse-sorted $\textit{nums}[1::2]$.
>
> Sorting dominates the running time.

We can extract the elements at odd and even indices separately, then sort the array of odd indices in non-increasing order and the array of even indices in non-decreasing order. Finally, merge the two arrays back together.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["按奇偶下标拆分进偶数位数组 a 与奇数位数组 b"]
    A --> B["对数组 a 升序排序, 对数组 b 降序排序"]
    B --> C["依次从 a 和 b 交错取出元素填回新数组 ans"]
    C --> Z(["返回按奇偶分别排序后的数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2164 Sort Even and Odd Indices Independently.js](./2164%20Sort%20Even%20and%20Odd%20Indices%20Independently.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-even-and-odd-indices-independently/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function sortEvenOdd(nums) {
    const n = nums.length;
    const a = [];
    const b = [];
    for(let i = 0; i < n; ++i){
        if (i % 2 === 0) {
            a.push(nums[i]);
        } else {
            b.push(nums[i]);
        }
    }
    a.sort((x, y)=>x - y);
    b.sort((x, y)=>y - x);
    const ans = [];
    for(let i = 0, j = 0; j < a.length; i += 2, ++j){
        ans[i] = a[j];
    }
    for(let i = 1, j = 0; j < b.length; i += 2, ++j){
        ans[i] = b[j];
    }
    return ans;
}
```

### Go

> 源码：[2164 Sort Even and Odd Indices Independently.go](./2164%20Sort%20Even%20and%20Odd%20Indices%20Independently.go)

```go
// @desc see:https://leetcode.com/problems/sort-even-and-odd-indices-independently/description/

func sortEvenOdd(nums []int) []int {
	n := len(nums)
	var a []int
	var b []int
	for i, v := range nums {
		if i%2 == 0 {
			a = append(a, v)
		} else {
			b = append(b, v)
		}
	}
	ans := make([]int, n)
	sort.Ints(a)
	sort.Slice(b, func(i, j int) bool {
		return b[i] > b[j]
	})
	for i, j := 0, 0; j < len(a); i, j = i+2, j+1 {
		ans[i] = a[j]
	}
	for i, j := 1, 0; j < len(b); i, j = i+2, j+1 {
		ans[i] = b[j]
	}
	return ans
}
```

### Rust

> 源码：[2164 Sort Even and Odd Indices Independently.rs](./2164%20Sort%20Even%20and%20Odd%20Indices%20Independently.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-even-and-odd-indices-independently/description/

use std::cmp::Reverse;

impl Solution {
    pub fn sort_even_odd(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums;
        let mut buffer = Vec::<i32>::with_capacity(nums.len().div_ceil(2));

        buffer.extend(nums.iter().step_by(2));
        buffer.sort_unstable();

        for (target, &source) in nums.iter_mut().step_by(2).zip(&buffer) {
            *target = source;
        }

        buffer.clear();

        let nums_1 = &mut nums[1..];

        buffer.extend(nums_1.iter().step_by(2));
        buffer.sort_unstable_by_key(|&num| Reverse(num));

        for (target, &source) in nums_1.iter_mut().step_by(2).zip(&buffer) {
            *target = source;
        }

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2164](https://leetcode.cn/problems/sort-even-and-odd-indices-independently/description/) · [LeetCode #2164](https://leetcode.com/problems/sort-even-and-odd-indices-independently/description/)。
