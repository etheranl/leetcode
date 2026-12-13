# [1283. 使结果不超过阈值的最小除数 (Find the Smallest Divisor Given a Threshold)](https://leetcode.cn/problems/find-the-smallest-divisor-given-a-threshold/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-smallest-divisor-given-a-threshold/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/description/) | 源码：[JavaScript](./1283%20Find%20the%20Smallest%20Divisor%20Given%20a%20Threshold.js) · [Go](./1283%20Find%20the%20Smallest%20Divisor%20Given%20a%20Threshold.go) · [Rust](./1283%20Find%20the%20Smallest%20Divisor%20Given%20a%20Threshold.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code> 和一个正整数&nbsp;<code>threshold</code> &nbsp;，你需要选择一个正整数作为除数，然后将数组里每个数都除以它，并对除法结果求和。</p>

<p>请你找出能够使上述结果小于等于阈值&nbsp;<code>threshold</code>&nbsp;的除数中 <strong>最小</strong> 的那个。</p>

<p>每个数除以除数后都向上取整，比方说 7/3 = 3 ， 10/2 = 5 。</p>

<p>题目保证一定有解。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,5,9], threshold = 6
<strong>输出：</strong>5
<strong>解释：</strong>如果除数为 1 ，我们可以得到和为 17 （1+2+5+9）。
如果除数为 4 ，我们可以得到和为 7 (1+1+2+3) 。如果除数为 5 ，和为 5 (1+1+1+2)。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,5,7,11], threshold = 11
<strong>输出：</strong>3
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [19], threshold = 5
<strong>输出：</strong>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10^4</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10^6</code></li>
	<li><code>nums.length &lt;=&nbsp;threshold &lt;= 10^6</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 除数越大，向上取整之和越小，存在单调性。 $n \le 5\times 10^4$，枚举除数不可行。在 $[1,\max \textit{nums}]$ 上二分最小 $v$，使 $\sum \lceil \textit{nums}_i/v \rceil \le \textit{threshold}$。判定一遍线性扫描。

我们注意到，对于一个数字 $v$，如果将 $\textit{nums}$ 中的每个数字都除以 $v$ 的结果之和小于等于 $\textit{threshold}$，那么所有大于 $v$ 的值都满足条件。这存在着单调性，因此我们可以使用二分查找的方法找到最小的满足条件的 $v$。

我们定义二分查找的左边界 $l=1$, $r=\max(\textit{nums})$，每次取 $\textit{mid}=(l+r)/2$，计算 $\textit{nums}$ 中每个数字除以 $\textit{mid}$ 的结果之和 $s$，如果 $s$ 小于等于 $\textit{threshold}$，那么说明 $\textit{mid}$ 满足条件，我们将 $r$ 更新为 $\textit{mid}$，否则将 $l$ 更新为 $\textit{mid}+1$。

最后返回 $l$ 即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> A larger divisor only decreases the sum of ceilings, so the predicate is monotone. $n \le 5\times 10^4$ forbids trying every divisor. We binary-search the smallest $v$ in $[1,\max \textit{nums}]$ such that $\sum \lceil \textit{nums}_i/v \rceil \le \textit{threshold}$. Each check is one linear scan.

Notice that for number $v$, if the sum of results of dividing each number in $\textit{nums}$ by $v$ is less than or equal to $\textit{threshold}$, then all values greater than $v$ satisfy the condition. There is a monotonicity, so we can use binary search to find the smallest $v$ that satisfies the condition.

We define the left boundary of the binary search $l=1$, $r=\max(\textit{nums})$. Each time we take $\textit{mid}=(l+r)/2$, calculate the sum of the results of dividing each number in $\textit{nums}$ by $\textit{mid}$ $s$, if $s$ is less than or equal to $\textit{threshold}$, then it means that $\textit{mid}$ satisfies the condition, we will update $r$ to $\textit{mid}$, otherwise we will update $l$ to $\textit{mid}+1$.

Finally, return $l$.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$ and $M$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 threshold"]) --> A["设二分边界 l = 1, r = max(nums)"]
    A --> B{"l 小于 r?"}
    B -->|"是"| C["取中点 mid, 计算向上取整和 s"]
    C --> D{"s ≤ threshold?"}
    D -->|"是"| E["收缩右界 r = mid"]
    D -->|"否"| F["收缩左界 l = mid + 1"]
    E --> B
    F --> B
    B -->|"否"| Z(["返回最小除数 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1283 Find the Smallest Divisor Given a Threshold.js](./1283%20Find%20the%20Smallest%20Divisor%20Given%20a%20Threshold.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/description/
 */

/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var smallestDivisor = function (nums, threshold) {
    let l = 1;
    let r = Math.max(...nums);
    while (l < r) {
        const mid = (l + r) >> 1;
        const s = nums.reduce((acc, x) => acc + Math.ceil(x / mid), 0);
        if (s <= threshold) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
};
```

### Go

> 源码：[1283 Find the Smallest Divisor Given a Threshold.go](./1283%20Find%20the%20Smallest%20Divisor%20Given%20a%20Threshold.go)

```go
// @desc see:https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/description/

func smallestDivisor(nums []int, threshold int) int {
	return sort.Search(slices.Max(nums), func(v int) bool {
		v++
		s := 0
		for _, x := range nums {
			s += (x + v - 1) / v
		}
		return s <= threshold
	}) + 1
}
```

### Rust

> 源码：[1283 Find the Smallest Divisor Given a Threshold.rs](./1283%20Find%20the%20Smallest%20Divisor%20Given%20a%20Threshold.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/description/

impl Solution {
    pub fn smallest_divisor(nums: Vec<i32>, threshold: i32) -> i32 {
        let mut l = 1;
        let mut r = *nums.iter().max().unwrap();
        while l < r {
            let mid = (l + r) / 2;
            let s: i32 = nums.iter().map(|&x| (x + mid - 1) / mid).sum();
            if s <= threshold {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1283](https://leetcode.cn/problems/find-the-smallest-divisor-given-a-threshold/description/) · [LeetCode #1283](https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/description/)。
