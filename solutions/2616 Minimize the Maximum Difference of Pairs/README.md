# [2616. 最小化数对的最大差值 (Minimize the Maximum Difference of Pairs)](https://leetcode.cn/problems/minimize-the-maximum-difference-of-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-the-maximum-difference-of-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/description/) | 源码：[JavaScript](./2616%20Minimize%20the%20Maximum%20Difference%20of%20Pairs.js) · [Go](./2616%20Minimize%20the%20Maximum%20Difference%20of%20Pairs.go) · [Rust](./2616%20Minimize%20the%20Maximum%20Difference%20of%20Pairs.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>p</code>&nbsp;。请你从&nbsp;<code>nums</code>&nbsp;中找到&nbsp;<code>p</code> 个下标对，每个下标对对应数值取差值，你需要使得这 <code>p</code> 个差值的&nbsp;<strong>最大值</strong>&nbsp;<strong>最小</strong>。同时，你需要确保每个下标在这&nbsp;<code>p</code>&nbsp;个下标对中最多出现一次。</p>

<p>对于一个下标对&nbsp;<code>i</code>&nbsp;和&nbsp;<code>j</code>&nbsp;，这一对的差值为&nbsp;<code>|nums[i] - nums[j]|</code>&nbsp;，其中&nbsp;<code>|x|</code>&nbsp;表示 <code>x</code>&nbsp;的 <strong>绝对值</strong>&nbsp;。</p>

<p>请你返回 <code>p</code>&nbsp;个下标对对应数值 <strong>最大差值</strong>&nbsp;的 <strong>最小值</strong>&nbsp;。我们定义空集的最大值为零。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [10,1,2,7,1,3], p = 2
<b>输出：</b>1
<b>解释：</b>第一个下标对选择 1 和 4 ，第二个下标对选择 2 和 5 。
最大差值为 max(|nums[1] - nums[4]|, |nums[2] - nums[5]|) = max(0, 1) = 1 。所以我们返回 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [4,2,1,2], p = 1
<b>输出：</b>0
<b>解释：</b>选择下标 1 和 3 构成下标对。差值为 |2 - 2| = 0 ，这是最大差值的最小值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= p &lt;= (nums.length)/2</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + 贪心

> **思考**
>
> 要选 $p$ 对不相交下标，最小化各对差值的最大值。搜索配对方案组合数过大； $n \le 10^5$ 需要多项式做法。
>
> 最大差值 $x$ 单调：能在上限 $x$ 下凑满 $p$ 对，则更大上限也可。排序后相邻更可能配对，从左到右能配则立刻配，以免占用后面的位置。
>
> 对 $x$ 二分，用该贪心检验能否选出 $p$ 对。

我们注意到，最大差值具备单调性，即如果最大差值 $x$ 满足条件，那么 $x-1$ 也一定满足条件。因此我们可以使用二分查找的方法，找到最小的满足条件的最大差值。

我们可以将数组 $\textit{nums}$ 排序，然后枚举最大差值 $x$，判断是否存在 $p$ 个下标对，每个下标对对应数值取差值的最大值不超过 $x$。如果存在，那么我们就可以将 $x$ 减小，否则我们就将 $x$ 增大。

判断是否存在 $p$ 个下标对，每个下标对对应数值取差值的最大值不超过 $x$，可以使用贪心的方法。我们从左到右遍历数组 $\textit{nums}$，对于当前遍历到的下标 $i$，如果 $i+1$ 位置的数与 $i$ 位置的数的差值不超过 $x$，那么我们就可以将 $i$ 和 $i+1$ 位置的数作为一个下标对，更新下标对的数量 $\textit{cnt}$，然后将 $i$ 的值增加 $2$。否则，我们就将 $i$ 的值增加 $1$。遍历结束，如果 $\textit{cnt}$ 的值大于等于 $p$，那么就说明存在 $p$ 个下标对，每个下标对对应数值取差值的最大值不超过 $x$，否则就说明不存在。

时间复杂度 $O(n(\log n + \log m))$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $m$ 是数组 $\textit{nums}$ 中的最大值与最小值的差值。

## Solution Explanation (English)

### Solution 1: Binary Search + Greedy

> **Thinking**
>
> We select $p$ disjoint pairs and minimize the maximum pair difference. Searching matchings is combinatorial; $n \le 10^5$ needs a polynomial approach.
>
> The threshold $x$ is monotone: if $p$ pairs exist under $x$, a larger $x$ also works. After sorting, adjacent values are the cheapest pairs; taking a feasible pair immediately leaves later indices free.
>
> Binary-search $x$ and run that greedy check.

We notice that the maximum difference has monotonicity: if a maximum difference $x$ is feasible, then $x-1$ is also feasible. Therefore, we can use binary search to find the minimal feasible maximum difference.

First, sort the array $\textit{nums}$. Then, for a given maximum difference $x$, check whether it is possible to form $p$ pairs of indices such that the maximum difference in each pair does not exceed $x$. If possible, we can try a smaller $x$; otherwise, we need to increase $x$.

To check whether $p$ such pairs exist with maximum difference at most $x$, we can use a greedy approach. Traverse the sorted array $\textit{nums}$ from left to right. For the current index $i$, if the difference between $\textit{nums}[i+1]$ and $\textit{nums}[i]$ does not exceed $x$, we can form a pair with $i$ and $i+1$, increment the pair count $\textit{cnt}$, and increase $i$ by $2$. Otherwise, increase $i$ by $1$. After traversing, if $\textit{cnt} \geq p$, then such $p$ pairs exist; otherwise, they do not.

The time complexity is $O(n(\log n + \log m))$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{nums}$ and $m$ is the difference between the maximum and minimum values in $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与目标对数 p"]) --> A["升序排序 nums 并设二分界 [0, max-min]"]
    A --> B{"left 小于 right?"}
    B -->|"否"| Z(["返回最小最大差值 left"])
    B -->|"是"| C["取中点 diff 并从左向右贪心统计配对数 cnt"]
    C --> D{"相邻差 ≤ diff 则 cnt += 1 并跳过下位, 最终 cnt ≥ p?"}
    D -->|"是"| E["收缩右界 right = diff"]
    D -->|"否"| F["收缩左界 left = diff + 1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2616 Minimize the Maximum Difference of Pairs.js](./2616%20Minimize%20the%20Maximum%20Difference%20of%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/description/
 */

/**
 * @param {number[]} nums
 * @param {number} p
 * @return {number}
 */
function minimizeMax(nums, p) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let l = 0, r = nums[n - 1] - nums[0] + 1;
    const check = (diff)=>{
        let cnt = 0;
        for(let i = 0; i < n - 1; ++i){
            if (nums[i + 1] - nums[i] <= diff) {
                ++cnt;
                ++i;
            }
        }
        return cnt >= p;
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

> 源码：[2616 Minimize the Maximum Difference of Pairs.go](./2616%20Minimize%20the%20Maximum%20Difference%20of%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/description/

func minimizeMax(nums []int, p int) int {
	sort.Ints(nums)
	n := len(nums)
	r := nums[n-1] - nums[0] + 1
	return sort.Search(r, func(diff int) bool {
		cnt := 0
		for i := 0; i < n-1; i++ {
			if nums[i+1]-nums[i] <= diff {
				cnt++
				i++
			}
		}
		return cnt >= p
	})
}
```

### Rust

> 源码：[2616 Minimize the Maximum Difference of Pairs.rs](./2616%20Minimize%20the%20Maximum%20Difference%20of%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/description/

impl Solution {
    pub fn minimize_max(mut nums: Vec<i32>, p: i32) -> i32 {
        nums.sort();
        let n = nums.len();
        let (mut l, mut r) = (0, nums[n - 1] - nums[0] + 1);

        let check = |diff: i32| -> bool {
            let mut cnt = 0;
            let mut i = 0;
            while i < n - 1 {
                if nums[i + 1] - nums[i] <= diff {
                    cnt += 1;
                    i += 2;
                } else {
                    i += 1;
                }
            }
            cnt >= p
        };

        while l < r {
            let mid = (l + r) / 2;
            if check(mid) {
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
- 题目来源：[力扣中文 #2616](https://leetcode.cn/problems/minimize-the-maximum-difference-of-pairs/description/) · [LeetCode #2616](https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/description/)。
