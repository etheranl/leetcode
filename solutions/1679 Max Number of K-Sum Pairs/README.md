# [1679. K 和数对的最大数目 (Max Number of K-Sum Pairs)](https://leetcode.cn/problems/max-number-of-k-sum-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/max-number-of-k-sum-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-number-of-k-sum-pairs/description/) | 源码：[JavaScript](./1679%20Max%20Number%20of%20K-Sum%20Pairs.js) · [Go](./1679%20Max%20Number%20of%20K-Sum%20Pairs.go) · [Rust](./1679%20Max%20Number%20of%20K-Sum%20Pairs.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> 。</p>

<p>每一步操作中，你需要从数组中选出和为 <code>k</code> 的两个整数，并将它们移出数组。</p>

<p>返回你可以对数组执行的最大操作数。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4], k = 5
<strong>输出：</strong>2
<strong>解释：</strong>开始时 nums = [1,2,3,4]：
- 移出 1 和 4 ，之后 nums = [2,3]
- 移出 2 和 3 ，之后 nums = []
不再有和为 5 的数对，因此最多执行 2 次操作。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,1,3,4,3], k = 6
<strong>输出：</strong>1
<strong>解释：</strong>开始时 nums = [3,1,3,4,3]：
- 移出前两个 3 ，之后nums = [1,4,3]
不再有和为 6 的数对，因此最多执行 1 次操作。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= nums[i] <= 10<sup>9</sup></code></li>
	<li><code>1 <= k <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 每对数字之和为 $k$ 且每个数只用一次，求最多对数。 $n$ 达 $10^5$，排序后两指针：和等于 $k$ 则配一对，偏大收右，偏小抬左。

我们对 $\textit{nums}$ 进行排序。然后 $l$, $r$ 分别指向 $\textit{nums}$ 首尾元素，判断两整数之和 $s$ 与 $k$ 的大小关系。

- 若 $s = k$，说明找到了两个整数，满足和为 $k$，答案加一，然后 $l$, $r$ 向中间移动；
- 若 $s \gt k$，则 $r$ 指针向左移动；
- 若 $s \lt k$，则 $l$ 指针向右移动；
- 继续循环判断，直至 $l \geq r$。

循环结束，返回答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Pairs must sum to $k$ and each value is used once. $n$ is $10^5$; after sorting, two pointers pair on sum $k$, move the right end when too large, and the left when too small.

We sort $\textit{nums}$. Then $l$ and $r$ point to the first and last elements of $\textit{nums}$ respectively, and we compare the sum $s$ of the two integers with $k$.

- If $s = k$, it means that we have found two integers whose sum is $k$. We increment the answer and then move $l$ and $r$ towards the middle;
- If $s > k$, then we move the $r$ pointer to the left;
- If $s < k$, then we move the $l$ pointer to the right;
- We continue the loop until $l \geq r$.

After the loop ends, we return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标和 k"]) --> A["对 nums 升序排序并设双指针 l = 0, r = n - 1"]
    A --> B{"l 小于 r?"}
    B -->|"否"| Z(["返回配对数 ans"])
    B -->|"是"| C["计算 s = nums[l] + nums[r]"]
    C --> D{"比较 s 与 k"}
    D -->|"s 等于 k"| E["ans 加 1, l 右移且 r 左移"]
    D -->|"s 小于 k"| F["l 右移 1 位"]
    D -->|"s 大于 k"| G["r 左移 1 位"]
    E --> B
    F --> B
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1679 Max Number of K-Sum Pairs.js](./1679%20Max%20Number%20of%20K-Sum%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-number-of-k-sum-pairs/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxOperations(nums, k) {
    const cnt = new Map();
    let ans = 0;
    for (const x of nums){
        if (cnt.get(k - x)) {
            cnt.set(k - x, cnt.get(k - x) - 1);
            ++ans;
        } else {
            cnt.set(x, (cnt.get(x) | 0) + 1);
        }
    }
    return ans;
}
```

### Go

> 源码：[1679 Max Number of K-Sum Pairs.go](./1679%20Max%20Number%20of%20K-Sum%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/max-number-of-k-sum-pairs/description/

func maxOperations(nums []int, k int) int {
	sort.Ints(nums)
	l, r, ans := 0, len(nums)-1, 0
	for l < r {
		s := nums[l] + nums[r]
		if s == k {
			ans++
			l++
			r--
		} else if s > k {
			r--
		} else {
			l++
		}
	}
	return ans
}
```

### Rust

> 源码：[1679 Max Number of K-Sum Pairs.rs](./1679%20Max%20Number%20of%20K-Sum%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/max-number-of-k-sum-pairs/description/

impl Solution {
    pub fn max_operations(nums: Vec<i32>, k: i32) -> i32 {
        let mut nums = nums.clone();
        nums.sort();
        let (mut l, mut r, mut ans) = (0, nums.len() - 1, 0);
        while l < r {
            match nums[l] + nums[r] {
                sum if sum == k => {
                    ans += 1;
                    l += 1;
                    r -= 1;
                }
                sum if sum > k => {
                    r -= 1;
                }
                _ => {
                    l += 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1679](https://leetcode.cn/problems/max-number-of-k-sum-pairs/description/) · [LeetCode #1679](https://leetcode.com/problems/max-number-of-k-sum-pairs/description/)。
