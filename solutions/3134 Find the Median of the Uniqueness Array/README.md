# [3134. 找出唯一性数组的中位数 (Find the Median of the Uniqueness Array)](https://leetcode.cn/problems/find-the-median-of-the-uniqueness-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-median-of-the-uniqueness-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-median-of-the-uniqueness-array/description/) | 源码：[JavaScript](./3134%20Find%20the%20Median%20of%20the%20Uniqueness%20Array.js) · [Go](./3134%20Find%20the%20Median%20of%20the%20Uniqueness%20Array.go) · [Rust](./3134%20Find%20the%20Median%20of%20the%20Uniqueness%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。数组 <code>nums</code> 的<strong> 唯一性数组</strong> 是一个按元素从小到大排序的数组，包含了 <code>nums</code> 的所有非空 <span data-keyword="subarray-nonempty">子数组</span> 中不同元素的个数。</p>

<p>换句话说，这是由所有 <code>0 &lt;= i &lt;= j &lt; nums.length</code> 的 <code>distinct(nums[i..j])</code> 组成的递增数组。</p>

<p>其中，<code>distinct(nums[i..j])</code> 表示从下标 <code>i</code> 到下标 <code>j</code> 的子数组中不同元素的数量。</p>

<p>返回 <code>nums</code> <strong>唯一性数组 </strong>的 <strong>中位数 </strong>。</p>

<p><strong>注意</strong>，数组的 <strong>中位数 </strong>定义为有序数组的中间元素。如果有两个中间元素，则取值较小的那个。<!-- notionvc: 7e0f5178-4273-4a82-95ce-3395297921dc --></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 的唯一性数组为 <code>[distinct(nums[0..0]), distinct(nums[1..1]), distinct(nums[2..2]), distinct(nums[0..1]), distinct(nums[1..2]), distinct(nums[0..2])]</code>，即 <code>[1, 1, 1, 2, 2, 3]</code> 。唯一性数组的中位数为 1 ，因此答案是 1 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,4,3,4,5]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 的唯一性数组为 <code>[1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3]</code> 。唯一性数组的中位数为 2 ，因此答案是 2 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [4,3,5,4]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 的唯一性数组为 <code>[1, 1, 1, 1, 2, 2, 2, 3, 3, 3]</code> 。唯一性数组的中位数为 2 ，因此答案是 2 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + 双指针

> **思考**
>
> 唯一性数组含全部 $O(n^2)$ 个子数组的不同元素个数，显式构造后再取中位数不可行。
>
> 子数组不同元素个数 $\le x$ 的个数随 $x$ 单调，中位数即第一个使该个数达到一半的 $x$。滑动窗口可在线性时间内统计「不同元素 $\le mx$」的子数组数。
>
> 因此对 $x$ 二分，窗口右端纳入新值，当种类超过 $mx$ 时左端右移，累加 $r-l+1$。个数达到 $\lceil m/2\rceil$ 即合法。

我们记数组 $\textit{nums}$ 的长度为 $n$，那么唯一性数组的长度为 $m = \frac{(1 + n) \times n}{2}$，而唯一性数组的中位数就是这 $m$ 个数中的第 $\frac{m + 1}{2}$ 小的数字。

考虑唯一性数组中，有多少个数小于等于 $x$。随着 $x$ 的增大，只会有越来越多的数小于等于 $x$。这存在着单调性，因此，我们可以二分枚举 $x$，找到第一个 $x$，满足唯一性数组中小于等于 $x$ 的数的个数大于等于 $\frac{m + 1}{2}$，这个 $x$ 就是唯一性数组的中位数。

我们定义二分查找的左边界 $l = 0$，右边界 $r = n$，然后进行二分查找，对于每个 $\textit{mid}$，我们检查唯一性数组中小于等于 $\textit{mid}$ 的数的个数是否大于等于 $\frac{m + 1}{2}$。我们通过函数 $\textit{check}(mx)$ 来实现这一点。

函数 $\textit{check}(mx)$ 的实现思路如下：

由于子数组越长，不同元素的个数越多，因此，我们可以利用双指针维护一个滑动窗口，使得窗口中的子数组的不同元素的个数不超过 $mx$。具体地，我们维护一个哈希表 $\textit{cnt}$， $\textit{cnt}[x]$ 表示窗口中元素 $x$ 的个数。我们使用两个指针 $l$ 和 $r$，其中 $l$ 表示窗口的左边界，而 $r$ 表示窗口的右边界。初始时 $l = r = 0$。

我们枚举 $r$，对于每个 $r$，我们将 $\textit{nums}[r]$ 加入窗口中，并更新 $\textit{cnt}[\textit{nums}[r]]$。如果窗口中的不同元素的个数超过了 $mx$，我们需要将 $l$ 右移，直到窗口中的不同元素的个数不超过 $mx$。此时，右端点为 $r$，而左端点为 $[l,..r]$ 的子数组都是满足条件的，一共有 $r - l + 1$ 个子数组。我们将这个数量累加到 $k$ 中，如果 $k$ 大于等于 $\frac{m + 1}{2}$，那么说明唯一性数组中小于等于 $\textit{mid}$ 的数的个数大于等于 $\frac{m + 1}{2}$，我们返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search + Two Pointers

> **Thinking**
>
> The uniqueness array stores the distinct count of every subarray. Materializing $O(n^2)$ values to take a median is impossible.
>
> The number of subarrays with at most $x$ distinct values grows with $x$, so the median is the least $x$ whose count reaches half of $m=n(n+1)/2$. A sliding window counts those subarrays in linear time.
>
> Binary search $x$. Extend $r$, shrink $l$ while the window has more than $mx$ distinct values, and add $r-l+1$. The check succeeds once the count reaches $\lceil m/2\rceil$.

Let the length of the array $\textit{nums}$ be $n$. The length of the uniqueness array is $m = \frac{(1 + n) \times n}{2}$, and the median of the uniqueness array is the $\frac{m + 1}{2}$-th smallest number among these $m$ numbers.

Consider how many numbers in the uniqueness array are less than or equal to $x$. As $x$ increases, there will be more and more numbers less than or equal to $x$. This property is monotonic, so we can use binary search to enumerate $x$ and find the first $x$ such that the number of elements in the uniqueness array less than or equal to $x$ is greater than or equal to $\frac{m + 1}{2}$. This $x$ is the median of the uniqueness array.

We define the left boundary of the binary search as $l = 0$ and the right boundary as $r = n$. Then we perform binary search. For each $\textit{mid}$, we check whether the number of elements in the uniqueness array less than or equal to $\textit{mid}$ is greater than or equal to $\frac{m + 1}{2}$. We achieve this through the function $\textit{check}(mx)$.

The implementation idea of the function $\textit{check}(mx)$ is as follows:

Since the longer the subarray, the more different elements it contains, we can use two pointers to maintain a sliding window such that the number of different elements in the window does not exceed $mx$. Specifically, we maintain a hash table $\textit{cnt}$, where $\textit{cnt}[x]$ represents the number of occurrences of element $x$ in the window. We use two pointers $l$ and $r$, where $l$ represents the left boundary of the window and $r$ represents the right boundary. Initially, $l = r = 0$.

We enumerate $r$. For each $r$, we add $\textit{nums}[r]$ to the window and update $\textit{cnt}[\textit{nums}[r]]$. If the number of different elements in the window exceeds $mx$, we need to move $l$ to the right until the number of different elements in the window does not exceed $mx$. At this point, the subarrays with the right endpoint $r$ and left endpoints in the range $[l, .., r]$ all meet the condition, and there are $r - l + 1$ such subarrays. We accumulate this count into $k$. If $k$ is greater than or equal to $\frac{m + 1}{2}$, it means that the number of elements in the uniqueness array less than or equal to $\textit{mid}$ is greater than or equal to $\frac{m + 1}{2}$, and we return $\textit{true}$; otherwise, we return $\textit{false}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["计算总子数组数与中位排名 half"]
    A --> B["二分不同元素上限 mx 范围 [1, n]"]
    B --> C["check(mx): 双指针滑动窗口统计种类 ≤ mx 子数组数"]
    C --> D{"窗口内种类数大于 mx?"}
    D -->|"是"| E["左移指针减少计数直到种类达标"]
    E --> F["累加合法子数组个数 r - l + 1"]
    D -->|"否"| F
    F --> Z(["按是否 ≥ half 收缩二分并返回中位数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3134 Find the Median of the Uniqueness Array.js](./3134%20Find%20the%20Median%20of%20the%20Uniqueness%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-median-of-the-uniqueness-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function medianOfUniquenessArray(nums) {
    const n = nums.length;
    const m = Math.floor((1 + n) * n / 2);
    let [l, r] = [
        0,
        n
    ];
    const check = (mx)=>{
        const cnt = new Map();
        let [l, k] = [
            0,
            0
        ];
        for(let r = 0; r < n; ++r){
            const x = nums[r];
            cnt.set(x, (cnt.get(x) || 0) + 1);
            while(cnt.size > mx){
                const y = nums[l++];
                cnt.set(y, cnt.get(y) - 1);
                if (cnt.get(y) === 0) {
                    cnt.delete(y);
                }
            }
            k += r - l + 1;
            if (k >= Math.floor((m + 1) / 2)) {
                return true;
            }
        }
        return false;
    };
    while(l < r){
        const mid = l + r >> 1;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
}
```

### Go

> 源码：[3134 Find the Median of the Uniqueness Array.go](./3134%20Find%20the%20Median%20of%20the%20Uniqueness%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-the-median-of-the-uniqueness-array/description/

func medianOfUniquenessArray(nums []int) int {
	n := len(nums)
	m := (1 + n) * n / 2
	return sort.Search(n, func(mx int) bool {
		cnt := map[int]int{}
		l, k := 0, 0
		for r, x := range nums {
			cnt[x]++
			for len(cnt) > mx {
				y := nums[l]
				cnt[y]--
				if cnt[y] == 0 {
					delete(cnt, y)
				}
				l++
			}
			k += r - l + 1
			if k >= (m+1)/2 {
				return true
			}
		}
		return false
	})
}
```

### Rust

> 源码：[3134 Find the Median of the Uniqueness Array.rs](./3134%20Find%20the%20Median%20of%20the%20Uniqueness%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-median-of-the-uniqueness-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn median_of_uniqueness_array(nums: Vec<i32>) -> i32 {
        let n = nums.len() as i64;
        let target = (n * (n + 1) / 2 + 1) / 2;

        let mut l = 1usize;
        let mut r = nums.len();
        while l < r {
            let mid = l + (r - l) / 2;
            let mut cnt: HashMap<i32, i32> = HashMap::new();
            let mut left = 0usize;
            let mut k = 0i64;
            let mut ok = false;
            for (right, &x) in nums.iter().enumerate() {
                *cnt.entry(x).or_insert(0) += 1;
                while cnt.len() > mid {
                    let y = nums[left];
                    let e = cnt.get_mut(&y).unwrap();
                    *e -= 1;
                    if *e == 0 {
                        cnt.remove(&y);
                    }
                    left += 1;
                }
                k += (right - left + 1) as i64;
                if k >= target {
                    ok = true;
                    break;
                }
            }
            if ok {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3134](https://leetcode.cn/problems/find-the-median-of-the-uniqueness-array/description/) · [LeetCode #3134](https://leetcode.com/problems/find-the-median-of-the-uniqueness-array/description/)。
