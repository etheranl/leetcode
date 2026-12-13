# [1885. 统计数对 (Count Pairs in Two Arrays) 🔒](https://leetcode.cn/problems/count-pairs-in-two-arrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-pairs-in-two-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-pairs-in-two-arrays/description/) | 源码：[JavaScript](./1885%20Count%20Pairs%20in%20Two%20Arrays.js) · [Go](./1885%20Count%20Pairs%20in%20Two%20Arrays.go) · [Rust](./1885%20Count%20Pairs%20in%20Two%20Arrays.rs)

## 题目描述

<p>给你两个长度为 <code>n</code> 的整数数组 <code>nums1</code>&nbsp;和&nbsp;<code>nums2</code> ，找出所有满足 <code>i &lt; j</code> 且 <code>nums1[i] + nums1[j] &gt; nums2[i] + nums2[j]</code>&nbsp;的数对 <code>(i, j)</code> 。</p>

<p>返回满足条件数对的<strong> 个数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [2,1,2,1], nums2 = [1,2,1,2]
<strong>输出：</strong>1
<strong>解释：</strong>满足条件的数对有 1 个：(0, 2) ，因为 nums1[0] + nums1[2] = 2 + 2 &gt; nums2[0] + nums2[2] = 1 + 1</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,10,6,2], nums2 = [1,4,1,5]
<strong>输出：</strong>5
<strong>解释：</strong>以下数对满足条件：
- (0, 1) 因为 nums1[0] + nums1[1] = 1 + 10 &gt; nums2[0] + nums2[1] = 1 + 4
- (0, 2) 因为 nums1[0] + nums1[2] = 1 + 6 &gt; nums2[0] + nums2[2] = 1 + 1
- (1, 2) 因为 nums1[1] + nums1[2] = 10 + 6 &gt; nums2[1] + nums2[2] = 4 + 1
- (1, 3) 因为 nums1[1] + nums1[3] = 10 + 2 &gt; nums2[1] + nums2[3] = 4 + 5
- (2, 3) 因为 nums1[2] + nums1[3] = 6 + 2 &gt; nums2[2] + nums2[3] = 1 + 5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 双指针

> **思考**
>
> 统计 $i<j$ 且 $\textit{nums1}[i]+\textit{nums1}[j]>\textit{nums2}[i]+\textit{nums2}[j]$ 的对数。移项后即 $a[i]+a[j]>0$，其中 $a=\textit{nums1}-\textit{nums2}$。双层枚举为 $O(n^2)$， $n\le 10^5$ 不可行。
>
> 对 $a$ 排序后，右指针从大到小：左指针推进到 $a[l]+a[r]>0$，则 $[l,r)$ 均可与 $r$ 配对。每个指针只走一遍。

我们可以将题目的不等式转化为 $\textit{nums1}[i] - \textit{nums2}[i] + \textit{nums1}[j] - \textit{nums2}[j] > 0$，即 $\textit{nums}[i] + \textit{nums}[j] > 0$，其中 $\textit{nums}[i] = \textit{nums1}[i] - \textit{nums2}[i]$。

即对于数组 $\textit{nums}$，我们要找到所有满足 $\textit{nums}[i] + \textit{nums}[j] > 0$ 的数对 $(i, j)$。

我们不妨对数组 $\textit{nums}$ 进行排序，然后使用双指针的方法，初始化左指针 $l = 0$，右指针 $r = n - 1$。每一次，我们判断 $\textit{nums}[l] + \textit{nums}[r]$ 是否小于等于 $0$，如果是，我们循环将左指针右移，直到 $\textit{nums}[l] + \textit{nums}[r] > 0$，此时，以 $l$, $l + 1$, $l + 2$, $\cdots$, $r - 1$ 为左指针，且 $r$ 为右指针的所有数对都满足条件，共有 $r - l$ 个数对，我们将其加入答案中。然后将右指针左移，继续进行上述操作，直到 $l \ge r$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Two Pointers

> **Thinking**
>
> Count pairs $i<j$ with $\textit{nums1}[i]+\textit{nums1}[j]>\textit{nums2}[i]+\textit{nums2}[j]$. This is $a[i]+a[j]>0$ for $a=\textit{nums1}-\textit{nums2}$. A nested loop is $O(n^2)$ and too slow for $n\le 10^5$.
>
> Sort $a$ and move $r$ from the right: advance $l$ until $a[l]+a[r]>0$, then all indices in $[l,r)$ pair with $r$. Each pointer travels once.

We can transform the inequality in the problem to $\textit{nums1}[i] - \textit{nums2}[i] + \textit{nums1}[j] - \textit{nums2}[j] > 0$, which simplifies to $\textit{nums}[i] + \textit{nums}[j] > 0$, where $\textit{nums}[i] = \textit{nums1}[i] - \textit{nums2}[i]$.

For the array $\textit{nums}$, we need to find all pairs $(i, j)$ that satisfy $\textit{nums}[i] + \textit{nums}[j] > 0$.

We can sort the array $\textit{nums}$ and then use the two-pointer method. Initialize the left pointer $l = 0$ and the right pointer $r = n - 1$. Each time, we check if $\textit{nums}[l] + \textit{nums}[r]$ is less than or equal to $0$. If it is, we move the left pointer to the right in a loop until $\textit{nums}[l] + \textit{nums}[r] > 0$. At this point, all pairs with the left pointer at $l$, $l + 1$, $l + 2$, $\cdots$, $r - 1$ and the right pointer at $r$ satisfy the condition, and there are $r - l$ such pairs. We add these pairs to the answer. Then, move the right pointer to the left and continue the above process until $l \ge r$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["构造差值数组 a[i] = nums1[i] - nums2[i] 并升序排序"]) --> A["初始化双指针 l = 0, r = n - 1, ans = 0"]
    A --> B{"l 小于 r?"}
    B -->|"否"| Z(["返回有效数对数 ans"])
    B -->|"是"| C{"a[l] + a[r] 大于 0?"}
    C -->|"是"| D["[l, r) 均满足, ans += r - l, 右指针 r--"]
    C -->|"否"| E["和太小, 左指针 l++"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1885 Count Pairs in Two Arrays.js](./1885%20Count%20Pairs%20in%20Two%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-pairs-in-two-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var countPairs = function (nums1, nums2) {
    const n = nums1.length;
    const nums = [];
    for (let i = 0; i < n; ++i) {
        nums.push(nums1[i] - nums2[i]);
    }
    nums.sort((a, b) => a - b);
    let ans = 0;
    let [l, r] = [0, n - 1];
    while (l < r) {
        while (l < r && nums[l] + nums[r] <= 0) {
            ++l;
        }
        ans += r - l;
        --r;
    }
    return ans;
};
```

### Go

> 源码：[1885 Count Pairs in Two Arrays.go](./1885%20Count%20Pairs%20in%20Two%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/count-pairs-in-two-arrays/description/

func countPairs(nums1 []int, nums2 []int) (ans int64) {
	n := len(nums1)
	nums := make([]int, n)
	for i, x := range nums1 {
		nums[i] = x - nums2[i]
	}
	sort.Ints(nums)
	l, r := 0, n-1
	for l < r {
		for l < r && nums[l]+nums[r] <= 0 {
			l++
		}
		ans += int64(r - l)
		r--
	}
	return
}
```

### Rust

> 源码：[1885 Count Pairs in Two Arrays.rs](./1885%20Count%20Pairs%20in%20Two%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/count-pairs-in-two-arrays/description/

impl Solution {
    pub fn count_pairs(nums1: Vec<i32>, nums2: Vec<i32>) -> i64 {
        let mut nums: Vec<i32> = nums1.iter().zip(nums2.iter()).map(|(a, b)| a - b).collect();
        nums.sort();
        let mut l = 0;
        let mut r = nums.len() - 1;
        let mut ans = 0;
        while l < r {
            while l < r && nums[l] + nums[r] <= 0 {
                l += 1;
            }
            ans += (r - l) as i64;
            r -= 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1885](https://leetcode.cn/problems/count-pairs-in-two-arrays/description/) · [LeetCode #1885](https://leetcode.com/problems/count-pairs-in-two-arrays/description/)。
