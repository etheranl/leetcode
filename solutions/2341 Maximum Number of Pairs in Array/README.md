# [2341. 数组能形成多少数对 (Maximum Number of Pairs in Array)](https://leetcode.cn/problems/maximum-number-of-pairs-in-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-pairs-in-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-pairs-in-array/description/) | 源码：[JavaScript](./2341%20Maximum%20Number%20of%20Pairs%20in%20Array.js) · [Go](./2341%20Maximum%20Number%20of%20Pairs%20in%20Array.go) · [Rust](./2341%20Maximum%20Number%20of%20Pairs%20in%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。在一步操作中，你可以执行以下步骤：</p>

<ul>
	<li>从 <code>nums</code> 选出 <strong>两个</strong> <strong>相等的</strong> 整数</li>
	<li>从 <code>nums</code> 中移除这两个整数，形成一个 <strong>数对</strong></li>
</ul>

<p>请你在 <code>nums</code> 上多次执行此操作直到无法继续执行。</p>

<p>返回一个下标从 <strong>0</strong> 开始、长度为 <code>2</code> 的整数数组 <code>answer</code> 作为答案，其中<em> </em><code>answer[0]</code><em> </em>是形成的数对数目，<code>answer[1]</code> 是对 <code>nums</code> 尽可能执行上述操作后剩下的整数数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,3,2,1,3,2,2]
<strong>输出：</strong>[3,1]
<strong>解释：</strong>
nums[0] 和 nums[3] 形成一个数对，并从 nums 中移除，nums = [3,2,3,2,2] 。
nums[0] 和 nums[2] 形成一个数对，并从 nums 中移除，nums = [2,2,2] 。
nums[0] 和 nums[1] 形成一个数对，并从 nums 中移除，nums = [2] 。
无法形成更多数对。总共形成 3 个数对，nums 中剩下 1 个数字。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,1]
<strong>输出：</strong>[1,0]
<strong>解释：</strong>nums[0] 和 nums[1] 形成一个数对，并从 nums 中移除，nums = [] 。
无法形成更多数对。总共形成 1 个数对，nums 中剩下 0 个数字。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [0]
<strong>输出：</strong>[0,1]
<strong>解释：</strong>无法形成数对，nums 中剩下 1 个数字。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 相同数字两两成对，求对数与剩余个数。 $n \le 100$，计数后整除即可。
>
> 统计每个值的出现次数，对数为各 $\lfloor v/2 \rfloor$ 之和，剩余为 $n-2s$。

我们可以统计数组 $\textit{nums}$ 中每个数字 $x$ 出现的次数，记录在哈希表或数组 $\textit{cnt}$ 中。

然后遍历 $\textit{cnt}$，对于每个数字 $x$，如果 $x$ 出现的次数 $v$ 大于 $1$，则可以从数组中选出两个 $x$ 形成一个数对，我们将 $v$ 除以 $2$ 向下取整，即可得到当前数字 $x$ 可以形成的数对数目，然后我们累加这个数目到变量 $s$ 中。

最后剩余的个数为数组 $\textit{nums}$ 的长度减去可以形成的数对数目乘以 $2$，即 $n - s \times 2$。

答案为 $[s, n - s \times 2]$。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为数组 $\textit{nums}$ 的长度；而 $C$ 为数组 $\textit{nums}$ 中数字的范围，本题中 $C = 101$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Equal values pair up; we need the number of pairs and leftovers. $n \le 100$, so a frequency count suffices.
>
> Sum $\lfloor v/2 \rfloor$ over frequencies for the pair count; leftovers are $n-2s$.

We can count the occurrences of each number $x$ in the array $\textit{nums}$ and record them in a hash table or array $\textit{cnt}$.

Then, we traverse $\textit{cnt}$. For each number $x$, if the occurrence count $v$ of $x$ is greater than $1$, we can select two $x$'s from the array to form a pair. We divide $v$ by $2$ and take the floor value to get the number of pairs that can be formed by the current number $x$. We then add this number to the variable $s$.

The remaining count is the length of the array $\textit{nums}$ minus the number of pairs formed multiplied by $2$, i.e., $n - s \times 2$.

The answer is $[s, n - s \times 2]$.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the array $\textit{nums}$, and $C$ is the range of numbers in the array $\textit{nums}$, which is $101$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["用数组 cnt 统计每个数值出现次数"]
    A --> B["遍历 cnt, 累加 floor(cnt[x] / 2) 得数对数 s"]
    B --> C["计算剩余元素个数 rem = n - 2 * s"]
    C --> Z(["返回 [s, rem]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2341 Maximum Number of Pairs in Array.js](./2341%20Maximum%20Number%20of%20Pairs%20in%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-pairs-in-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var numberOfPairs = function (nums) {
    const cnt = new Array(101).fill(0);
    for (const x of nums) {
        ++cnt[x];
    }
    const s = cnt.reduce((a, b) => a + (b >> 1), 0);
    return [s, nums.length - s * 2];
};
```

### Go

> 源码：[2341 Maximum Number of Pairs in Array.go](./2341%20Maximum%20Number%20of%20Pairs%20in%20Array.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-pairs-in-array/description/

func numberOfPairs(nums []int) []int {
	cnt := [101]int{}
	for _, x := range nums {
		cnt[x]++
	}
	s := 0
	for _, v := range cnt {
		s += v / 2
	}
	return []int{s, len(nums) - s*2}
}
```

### Rust

> 源码：[2341 Maximum Number of Pairs in Array.rs](./2341%20Maximum%20Number%20of%20Pairs%20in%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-pairs-in-array/description/

impl Solution {
    pub fn number_of_pairs(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut count = [0; 101];
        for &v in nums.iter() {
            count[v as usize] += 1;
        }
        let mut sum = 0;
        for v in count.iter() {
            sum += v >> 1;
        }
        vec![sum as i32, (n - sum * 2) as i32]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2341](https://leetcode.cn/problems/maximum-number-of-pairs-in-array/description/) · [LeetCode #2341](https://leetcode.com/problems/maximum-number-of-pairs-in-array/description/)。
