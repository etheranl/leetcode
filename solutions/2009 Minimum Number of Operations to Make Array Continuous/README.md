# [2009. 使数组连续的最少操作数 (Minimum Number of Operations to Make Array Continuous)](https://leetcode.cn/problems/minimum-number-of-operations-to-make-array-continuous/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-make-array-continuous/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/description/) | 源码：[JavaScript](./2009%20Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Continuous.js) · [Go](./2009%20Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Continuous.go) · [Rust](./2009%20Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Continuous.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;。每一次操作中，你可以将&nbsp;<code>nums</code>&nbsp;中&nbsp;<strong>任意</strong>&nbsp;一个元素替换成 <strong>任意&nbsp;</strong>整数。</p>

<p>如果&nbsp;<code>nums</code>&nbsp;满足以下条件，那么它是 <strong>连续的</strong>&nbsp;：</p>

<ul>
	<li><code>nums</code>&nbsp;中所有元素都是 <b>互不相同</b>&nbsp;的。</li>
	<li><code>nums</code>&nbsp;中 <strong>最大</strong>&nbsp;元素与&nbsp;<strong>最小</strong>&nbsp;元素的差等于&nbsp;<code>nums.length - 1</code>&nbsp;。</li>
</ul>

<p>比方说，<code>nums = [4, 2, 5, 3]</code>&nbsp;是 <strong>连续的</strong>&nbsp;，但是&nbsp;<code>nums = [1, 2, 3, 5, 6]</code> <strong>不是连续的</strong>&nbsp;。</p>

<p>请你返回使 <code>nums</code>&nbsp;<strong>连续</strong>&nbsp;的 <strong>最少</strong>&nbsp;操作次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [4,2,5,3]
<b>输出：</b>0
<b>解释：</b>nums 已经是连续的了。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,2,3,5,6]
<b>输出：</b>1
<b>解释：</b>一个可能的解是将最后一个元素变为 4 。
结果数组为 [1,2,3,5,4] ，是连续数组。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [1,10,100,1000]
<b>输出：</b>3
<b>解释：</b>一个可能的解是：
- 将第二个元素变为 2 。
- 将第三个元素变为 3 。
- 将第四个元素变为 4 。
结果数组为 [1,2,3,4] ，是连续数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 去重 + 二分查找

> **思考**
>
> 连续数组的值域长度为 $n$，重复元素必须改掉。 $n \le 10^5$，不能枚举每个目标区间。去重排序后，合法窗口是「最大值与最小值之差 $\le n-1$」的一段原有数。
>
> 枚举窗口左端 $\textit{nums}[i]$，则右端不得超过 $\textit{nums}[i]+n-1$。二分找到第一个越界位置 $j$， $j-i$ 即保留个数，操作为 $n-(j-i)$。
>
> 排序决定复杂度，查询为 $O(\log n)$。

我们先将数组排序，去重。

然后遍历数组，枚举以当前元素 $\textit{nums}[i]$ 作为连续数组的最小值，通过二分查找找到第一个大于 $\textit{nums}[i] + n - 1$ 的位置 $j$，那么 $j-i$ 就是当前元素作为最小值时，连续数组的长度，更新答案，即 $\textit{ans} = \min(\textit{ans}, n - (j - i))$。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Sorting + Deduplication + Binary Search

> **Thinking**
>
> A continuous array spans $n$ distinct values, so duplicates must change. With $n \le 10^5$ we cannot try every target range. After sorting unique values, a valid window is a stretch whose max–min is at most $n-1$.
>
> For left endpoint $\textit{nums}[i]$, the right cannot exceed $\textit{nums}[i]+n-1$. Binary search finds the first overflow $j$; we keep $j-i$ numbers and perform $n-(j-i)$ operations.
>
> Sorting dominates; each query is $O(\log n)$.

First, we sort the array and remove duplicates.

Then, we traverse the array, enumerating the current element $\textit{nums}[i]$ as the minimum value of the consecutive array. We use binary search to find the first position $j$ that is greater than $\textit{nums}[i] + n - 1$. Then, $j-i$ is the length of the consecutive array when the current element is the minimum value. We update the answer, i.e., $\textit{ans} = \min(\textit{ans}, n - (j - i))$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["记录原长 n，对 nums 排序并原地去重得到长度 m"]
    A --> B["初始化最小操作数 ans = n，枚举窗口左端下标 i"]
    B --> C["设定右端上限 target = nums[i] + n - 1"]
    C --> D["在 [i, m) 中二分查找首个大于 target 的下标 j"]
    D --> E["窗口可保留元素数为 j - i，更新 ans = min(ans, n - (j - i))"]
    E --> B
    B -->|"枚举结束"| Z(["返回最少操作次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2009 Minimum Number of Operations to Make Array Continuous.js](./2009%20Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Continuous.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    const n = nums.length;
    nums.sort((a, b)=>a - b);
    let m = 1;
    for(let i = 1; i < n; ++i){
        if (nums[i] !== nums[i - 1]) {
            nums[m++] = nums[i];
        }
    }
    let ans = n;
    for(let i = 0; i < m; ++i){
        const j = search(nums, nums[i] + n - 1, i, m);
        ans = Math.min(ans, n - (j - i));
    }
    return ans;
}
function search(nums, x, left, right) {
    while(left < right){
        const mid = left + right >> 1;
        if (nums[mid] > x) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}
```

### Go

> 源码：[2009 Minimum Number of Operations to Make Array Continuous.go](./2009%20Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Continuous.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/description/

func minOperations(nums []int) int {
	sort.Ints(nums)
	n := len(nums)
	m := 1
	for i := 1; i < n; i++ {
		if nums[i] != nums[i-1] {
			nums[m] = nums[i]
			m++
		}
	}
	ans := n
	for i := 0; i < m; i++ {
		j := sort.Search(m, func(k int) bool { return nums[k] > nums[i]+n-1 })
		ans = min(ans, n-(j-i))
	}
	return ans
}
```

### Rust

> 源码：[2009 Minimum Number of Operations to Make Array Continuous.rs](./2009%20Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Continuous.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/description/

use std::collections::BTreeSet;

impl Solution {
    #[allow(dead_code)]
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let nums = nums.into_iter().collect::<BTreeSet<i32>>();

        let m = nums.len();
        let nums = nums.into_iter().collect::<Vec<i32>>();

        let mut ans = n;

        for i in 0..m {
            let j = match nums.binary_search(&(nums[i] + (n as i32))) {
                Ok(idx) => idx,
                Err(idx) => idx,
            };
            ans = std::cmp::min(ans, n - (j - i));
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2009](https://leetcode.cn/problems/minimum-number-of-operations-to-make-array-continuous/description/) · [LeetCode #2009](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/description/)。
