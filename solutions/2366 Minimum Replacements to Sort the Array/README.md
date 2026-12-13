# [2366. 将数组排序的最少替换次数 (Minimum Replacements to Sort the Array)](https://leetcode.cn/problems/minimum-replacements-to-sort-the-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-replacements-to-sort-the-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-replacements-to-sort-the-array/description/) | 源码：[JavaScript](./2366%20Minimum%20Replacements%20to%20Sort%20the%20Array.js) · [Go](./2366%20Minimum%20Replacements%20to%20Sort%20the%20Array.go) · [Rust](./2366%20Minimum%20Replacements%20to%20Sort%20the%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。每次操作中，你可以将数组中任何一个元素替换为&nbsp;<strong>任意两个</strong>&nbsp;和为该元素的数字。</p>

<ul>
	<li>比方说，<code>nums = [5,6,7]</code>&nbsp;。一次操作中，我们可以将&nbsp;<code>nums[1]</code> 替换成&nbsp;<code>2</code> 和&nbsp;<code>4</code>&nbsp;，将&nbsp;<code>nums</code>&nbsp;转变成&nbsp;<code>[5,2,4,7]</code>&nbsp;。</li>
</ul>

<p>请你执行上述操作，将数组变成元素按 <strong>非递减</strong> 顺序排列的数组，并返回所需的最少操作次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [3,9,3]
<b>输出：</b>2
<b>解释：</b>以下是将数组变成非递减顺序的步骤：
- [3,9,3] ，将9 变成 3 和 6 ，得到数组 [3,3,6,3] 
- [3,3,6,3] ，将 6 变成 3 和 3 ，得到数组 [3,3,3,3,3] 
总共需要 2 步将数组变成非递减有序，所以我们返回 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4,5]
<b>输出：</b>0
<b>解释：</b>数组已经是非递减顺序，所以我们返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 把一个数拆成若干正整数之和，目标是最终非递减，且拆分次数最少。 $n \le 10^5$，须从右往左确定上界。
>
> 右侧已确定的最大值 $mx$ 不应再被拆小。若 $\textit{nums}[i] \le mx$ 则更新 $mx$；否则拆成 $k=\lceil \textit{nums}[i]/mx \rceil$ 段，次数加 $k-1$，并把新的上界改成 $\lfloor \textit{nums}[i]/k \rfloor$，以便左侧仍尽量大。

我们观察发现，要使得数组 $\textit{nums}$ 变成非递减有序，也即单调递增，那么数组后面的元素应该尽可能大，所以，将数组 $\textit{nums}$ 的最后一个元素 $\textit{nums}[n-1]$ 替换成多个更小的数是没有必要的。

也即是说，我们可以从后往前遍历数组 $\textit{nums}$，并且维护当前的最大值 $mx$，初始时 $mx = \textit{nums}[n-1]$。

- 若当前遍历到的元素 $\textit{nums}[i] \leq mx$，此时不需要将 $\textit{nums}[i]$ 进行替换，我们直接更新 $mx = \textit{nums}[i]$ 即可。
- 否则，我们需要将 $\textit{nums}[i]$ 替换成多个和为 $\textit{nums}[i]$ 的数，这些数的最大值为 $mx$，总共替换成 $k=\left \lceil \frac{\textit{nums}[i]}{mx} \right \rceil$ 个数，所以需要进行 $k-1$ 次操作，累加到答案中。这 $k$ 个数中，最小的数为 $\left \lfloor \frac{\textit{nums}[i]}{k} \right \rfloor$，因此，我们更新 $mx = \left \lfloor \frac{\textit{nums}[i]}{k} \right \rfloor$。

遍历结束，返回总的操作次数即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy Approach

> **Thinking**
>
> Split a number into positive parts so the array becomes non-decreasing, with as few splits as possible. $n \le 10^5$ forces a right-to-left bound.
>
> The current maximum $mx$ on the right should not be split down. If $\textit{nums}[i] \le mx$, replace $mx$; otherwise split into $k=\lceil \textit{nums}[i]/mx \rceil$ parts, add $k-1$, and set $mx=\lfloor \textit{nums}[i]/k \rfloor$ so the left side stays as large as possible.

We observe that to make the array $\textit{nums}$ non-decreasing or monotonically increasing, the elements towards the end of the array should be as large as possible. Therefore, it is unnecessary to replace the last element $\textit{nums}[n-1]$ of the array $\textit{nums}$ with multiple smaller numbers.

In other words, we can traverse the array $\textit{nums}$ from the end to the beginning, maintaining the current maximum value $mx$, initially $mx = \textit{nums}[n-1]$.

- If the current element $\textit{nums}[i] \leq mx$, there is no need to replace $\textit{nums}[i]$. We simply update $mx = \textit{nums}[i]$.
- Otherwise, we need to replace $\textit{nums}[i]$ with multiple numbers that sum to $\textit{nums}[i]$. The maximum of these numbers is $mx$, and the total number of replacements is $k=\left \lceil \frac{\textit{nums}[i]}{mx} \right \rceil$. Therefore, we need to perform $k-1$ operations, which are added to the answer. Among these $k$ numbers, the smallest number is $\left \lfloor \frac{\textit{nums}[i]}{k} \right \rfloor$. Therefore, we update $mx = \left \lfloor \frac{\textit{nums}[i]}{k} \right \rfloor$.

After the traversal, we return the total number of operations.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化上界 mx = nums[n-1], 次数 ans = 0"]
    A --> B["从下标 n-2 向左遍历 nums[i]"]
    B --> C{"nums[i] ≤ 上界 mx?"}
    C -->|"是"| D["直接更新 mx = nums[i]"]
    C -->|"否"| E["拆分段数 k = 向上取整(nums[i] / mx), ans 加上 k - 1"]
    E --> F["更新最左段上界 mx = 向下取整(nums[i] / k)"]
    D --> B
    F --> B
    B -->|"遍历结束"| Z(["返回最少替换次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2366 Minimum Replacements to Sort the Array.js](./2366%20Minimum%20Replacements%20to%20Sort%20the%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-replacements-to-sort-the-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumReplacement(nums) {
    const n = nums.length;
    let mx = nums[n - 1];
    let ans = 0;
    for(let i = n - 2; i >= 0; --i){
        if (nums[i] <= mx) {
            mx = nums[i];
            continue;
        }
        const k = Math.ceil(nums[i] / mx);
        ans += k - 1;
        mx = Math.floor(nums[i] / k);
    }
    return ans;
}
```

### Go

> 源码：[2366 Minimum Replacements to Sort the Array.go](./2366%20Minimum%20Replacements%20to%20Sort%20the%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-replacements-to-sort-the-array/description/

func minimumReplacement(nums []int) (ans int64) {
	n := len(nums)
	mx := nums[n-1]
	for i := n - 2; i >= 0; i-- {
		if nums[i] <= mx {
			mx = nums[i]
			continue
		}
		k := (nums[i] + mx - 1) / mx
		ans += int64(k - 1)
		mx = nums[i] / k
	}
	return
}
```

### Rust

> 源码：[2366 Minimum Replacements to Sort the Array.rs](./2366%20Minimum%20Replacements%20to%20Sort%20the%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-replacements-to-sort-the-array/description/

impl Solution {
    #[allow(dead_code)]
    pub fn minimum_replacement(nums: Vec<i32>) -> i64 {
        if nums.len() == 1 {
            return 0;
        }

        let n = nums.len();
        let mut max = *nums.last().unwrap();
        let mut ret = 0;

        for i in (0..=n - 2).rev() {
            if nums[i] <= max {
                max = nums[i];
                continue;
            }
            // Otherwise make the substitution
            let k = (nums[i] + max - 1) / max;
            ret += (k - 1) as i64;
            // Update the max value, which should be the minimum among the substitution
            max = nums[i] / k;
        }

        ret
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2366](https://leetcode.cn/problems/minimum-replacements-to-sort-the-array/description/) · [LeetCode #2366](https://leetcode.com/problems/minimum-replacements-to-sort-the-array/description/)。
