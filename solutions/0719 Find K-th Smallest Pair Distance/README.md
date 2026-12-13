# [719. 找出第 K 小的数对距离 (Find K-th Smallest Pair Distance)](https://leetcode.cn/problems/find-k-th-smallest-pair-distance/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-k-th-smallest-pair-distance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-k-th-smallest-pair-distance/description/) | 源码：[JavaScript](./719%20Find%20K-th%20Smallest%20Pair%20Distance.js) · [Go](./719%20Find%20K-th%20Smallest%20Pair%20Distance.go) · [Rust](./719%20Find%20K-th%20Smallest%20Pair%20Distance.rs)

## 题目描述

<p>数对 <code>(a,b)</code> 由整数 <code>a</code> 和 <code>b</code> 组成，其数对距离定义为 <code>a</code> 和 <code>b</code> 的绝对差值。</p>

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> ，数对由 <code>nums[i]</code> 和 <code>nums[j]</code> 组成且满足 <code>0 &lt;= i &lt; j &lt; nums.length</code> 。返回 <strong>所有数对距离中</strong> 第 <code>k</code> 小的数对距离。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,1], k = 1
<strong>输出：</strong>0
<strong>解释：</strong>数对和对应的距离如下：
(1,3) -&gt; 2
(1,1) -&gt; 0
(3,1) -&gt; 2
距离第 1 小的数对是 (1,1) ，距离为 0 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1], k = 2
<strong>输出：</strong>0
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,6,1], k = 3
<strong>输出：</strong>5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= n * (n - 1) / 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 数对距离的第 $k$ 小。 $n\le 10^4$，枚举全部 $O(n^2)$ 对再排序超出限制。距离取值在 $[0, \max-\min]$，具有单调性：不大于 $d$ 的对数随 $d$ 增大而不减。
>
> 因此可以对距离二分，判定「有多少对数对距离 $\le d$」。数组排序后，对每个右端点 $b$，左端最小合法值是 $b-d$，用二分找到下界即可在 $O(n \log n)$ 内数完。
>
> 在 $[0, \textit{nums}[-1]-\textit{nums}[0]]$ 上二分最小的 $d$ 使得计数 $\ge k$，即为第 $k$ 小距离。

先对 $\textit{nums}$ 数组进行排序，然后在 $[0, \textit{nums}[n-1]-\textit{nums}[0]]$ 范围内二分枚举数对距离 $\textit{dist}$，若 $\textit{nums}$ 中数对距离小于等于 $\textit{dist}$ 的数量 $\textit{cnt}$ 大于等于 $k$，则尝试缩小 $\textit{dist}$，否则尝试扩大 $\textit{dist}$。

时间复杂度 $O(n \log n \log m)$。其中 $n$ 表示 $\textit{nums}$ 的长度， $m$ 表示 $\textit{nums}$ 中两个数的最大差值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want the $k$-th smallest pairwise distance. $n\le 10^4$ forbids listing all $O(n^2)$ pairs. Distances lie in $[0,\max-\min]$ and the count of pairs $\le d$ is monotone in $d$.
>
> Binary-search $d$ and count pairs with distance $\le d$. After sorting, each right value $b$ has a leftmost partner $b-d$; a lower-bound search counts them in $O(n \log n)$.
>
> The smallest $d$ whose count is at least $k$ is the answer, searched in $[0, \textit{nums}[-1]-\textit{nums}[0]]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["升序排序 nums 并设定距离区间 [0, max-min]"]
    A --> B{"left 小于 right?"}
    B -->|"是"| C["取中点距离 mid 并双指针统计差值 ≤ mid 的对数"]
    C --> D{"对数 count ≥ k?"}
    D -->|"是"| E["收缩 right = mid"]
    D -->|"否"| F["收缩 left = mid + 1"]
    E --> B
    F --> B
    B -->|"否"| Z(["返回第 k 小距离 left"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[719 Find K-th Smallest Pair Distance.js](./719%20Find%20K-th%20Smallest%20Pair%20Distance.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-k-th-smallest-pair-distance/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function smallestDistancePair(nums, k) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    let left = 0,
        right = nums[n - 1] - nums[0];

    while (left < right) {
        const mid = (left + right) >> 1;
        let count = 0,
            i = 0;

        for (let j = 0; j < n; j++) {
            while (nums[j] - nums[i] > mid) {
                i++;
            }
            count += j - i;
        }

        if (count >= k) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}
```

### Go

> 源码：[719 Find K-th Smallest Pair Distance.go](./719%20Find%20K-th%20Smallest%20Pair%20Distance.go)

```go
// @desc see:https://leetcode.com/problems/find-k-th-smallest-pair-distance/description/

func smallestDistancePair(nums []int, k int) int {
	sort.Ints(nums)
	n := len(nums)
	left, right := 0, nums[n-1]-nums[0]
	count := func(dist int) int {
		cnt := 0
		for i, v := range nums {
			target := v - dist
			left, right := 0, i
			for left < right {
				mid := (left + right) >> 1
				if nums[mid] >= target {
					right = mid
				} else {
					left = mid + 1
				}
			}
			cnt += i - left
		}
		return cnt
	}
	for left < right {
		mid := (left + right) >> 1
		if count(mid) >= k {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}
```

### Rust

> 源码：[719 Find K-th Smallest Pair Distance.rs](./719%20Find%20K-th%20Smallest%20Pair%20Distance.rs)

```rust
// @desc see:https://leetcode.com/problems/find-k-th-smallest-pair-distance/description/

impl Solution {
    fn check(nums: &[i32], length: i32, k: usize) -> bool {
        let mut count = 0;
        let mut start = 0;

        for (i, &num) in (1..).zip(nums[1..].iter()) {
            while nums[start] < num - length {
                start += 1;
            }

            count += i - start;
        }

        count < k
    }

    pub fn smallest_distance_pair(nums: Vec<i32>, k: i32) -> i32 {
        let mut nums = nums;

        nums.sort_unstable();

        let k = k as _;
        let mut left = 0;
        let mut right = nums.last().unwrap() - nums.first().unwrap();

        while left < right {
            let middle = i32::midpoint(left, right);

            if Self::check(&nums, middle, k) {
                left = middle + 1;
            } else {
                right = middle;
            }
        }

        left
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #719](https://leetcode.cn/problems/find-k-th-smallest-pair-distance/description/) · [LeetCode #719](https://leetcode.com/problems/find-k-th-smallest-pair-distance/description/)。
