# [918. 环形子数组的最大和 (Maximum Sum Circular Subarray)](https://leetcode.cn/problems/maximum-sum-circular-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`分治`、`动态规划`、`单调队列`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-circular-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-circular-subarray/description/) | 源码：[JavaScript](./918%20Maximum%20Sum%20Circular%20Subarray.js) · [Go](./918%20Maximum%20Sum%20Circular%20Subarray.go) · [Rust](./918%20Maximum%20Sum%20Circular%20Subarray.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的<strong>环形整数数组</strong>&nbsp;<code>nums</code>&nbsp;，返回<em>&nbsp;<code>nums</code>&nbsp;的非空 <strong>子数组</strong> 的最大可能和&nbsp;</em>。</p>

<p><strong>环形数组</strong><em>&nbsp;</em>意味着数组的末端将会与开头相连呈环状。形式上， <code>nums[i]</code> 的下一个元素是 <code>nums[(i + 1) % n]</code> ， <code>nums[i]</code>&nbsp;的前一个元素是 <code>nums[(i - 1 + n) % n]</code> 。</p>

<p><strong>子数组</strong> 最多只能包含固定缓冲区&nbsp;<code>nums</code>&nbsp;中的每个元素一次。形式上，对于子数组&nbsp;<code>nums[i], nums[i + 1], ..., nums[j]</code>&nbsp;，不存在&nbsp;<code>i &lt;= k1, k2 &lt;= j</code>&nbsp;其中&nbsp;<code>k1 % n == k2 % n</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,-2,3,-2]
<strong>输出：</strong>3
<strong>解释：</strong>从子数组 [3] 得到最大和 3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,-3,5]
<strong>输出：</strong>10
<strong>解释：</strong>从子数组 [5,5] 得到最大和 5 + 5 = 10
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,-2,2,-3]
<strong>输出：</strong>3
<strong>解释：</strong>从子数组 [3] 和 [3,-2,2] 都可以得到最大和 3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>-3 * 10<sup>4</sup>&nbsp;&lt;= nums[i] &lt;= 3 * 10<sup>4</sup></code>​​​​​​​</li>
</ul>

## 解题思路（中文）

### 方法一：维护前缀最值

> **思考**
>
> 环形最大子段和有两种形态：不跨越端点时即普通最大子段；跨越时等于总和减去最小子段。一次扫描同时维护前缀最小与前缀最大，分别得到这两种量，最后取 $\textit{ans}$ 与 $s-\textit{smi}$ 的较大者。

求环形子数组的最大和，可以分为两种情况：

- 情况一：最大和的子数组不包含环形部分，即为普通的最大子数组和；
- 情况二：最大和的子数组包含环形部分，我们可以转换为：求数组总和减去最小子数组和。

因此，我们维护以下几个变量：

- 前缀和最小值 $\textit{pmi}$，初始值为 $0$；
- 前缀和最大值 $\textit{pmx}$，初始值为 $-\infty$；
- 前缀和 $s$，初始值为 $0$；
- 最小子数组和 $\textit{smi}$，初始值为 $\infty$；
- 答案 $\textit{ans}$，初始值为 $-\infty$。

接下来，我们只需要遍历数组 $\textit{nums}$，对于当前遍历到的元素 $x$，我们做以下更新操作：

- 更新前缀和 $s = s + x$；
- 更新答案 $\textit{ans} = \max(\textit{ans}, s - \textit{pmi})$，即为情况一的答案（前缀和 $s$ 减去最小前缀和 $\textit{pmi}$，可以得到最大子数组和）；
- 更新 $\textit{smi} = \min(\textit{smi}, s - \textit{pmx})$，即为情况二的最小子数组和；
- 更新 $\textit{pmi} = \min(\textit{pmi}, s)$，即为最小前缀和；
- 更新 $\textit{pmx} = \max(\textit{pmx}, s)$，即为最大前缀和。

遍历结束，我们取 $\textit{ans}$ 以及 $s - \textit{smi}$ 的最大值作为答案返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Maintain Prefix Maximum

> **Thinking**
>
> A circular maximum subarray is either a normal Kadane segment, or the total sum minus a minimum segment that wraps around. One scan maintains the prefix minimum and prefix maximum to obtain both quantities, then returns the larger of $\textit{ans}$ and $s-\textit{smi}$.

The maximum sum of a circular subarray can be divided into two cases:

- Case 1: The subarray with the maximum sum does not include the circular part, which is the ordinary maximum subarray sum;
- Case 2: The subarray with the maximum sum includes the circular part, which can be transformed into: the total sum of the array minus the minimum subarray sum.

Therefore, we maintain the following variables:

- The minimum prefix sum $\textit{pmi}$, initially $0$;
- The maximum prefix sum $\textit{pmx}$, initially $-\infty$;
- The prefix sum $s$, initially $0$;
- The minimum subarray sum $\textit{smi}$, initially $\infty$;
- The answer $\textit{ans}$, initially $-\infty$.

Next, we only need to traverse the array $\textit{nums}$. For the current element $x$ we are traversing, we perform the following update operations:

- Update the prefix sum $s = s + x$;
- Update the answer $\textit{ans} = \max(\textit{ans}, s - \textit{pmi})$, which is the answer for Case 1 (the prefix sum $s$ minus the minimum prefix sum $\textit{pmi}$ can give the maximum subarray sum);
- Update $\textit{smi} = \min(\textit{smi}, s - \textit{pmx})$, which is the minimum subarray sum for Case 2;
- Update $\textit{pmi} = \min(\textit{pmi}, s)$, which is the minimum prefix sum;
- Update $\textit{pmx} = \max(\textit{pmx}, s)$, which is the maximum prefix sum.

After the traversal, we return the maximum value of $\textit{ans}$ and $s - \textit{smi}$ as the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入环形数组 nums"]) --> A["初始化前缀最值 pmi=0, pmx=-∞"]
    A --> B["遍历元素累加总和 s"]
    B --> C["更新不跨端最大和 ans = max(ans, s-pmi)"]
    C --> D["更新最小子段和 smi = min(smi, s-pmx)"]
    D --> E["更新 pmi 与 pmx"]
    E --> F{"全为负数 (ans ≤ 0)?"}
    F -->|"是"| G(["返回 ans"])
    F -->|"否"| Z(["返回 max(ans, s - smi)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[918 Maximum Sum Circular Subarray.js](./918%20Maximum%20Sum%20Circular%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-circular-subarray/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSubarraySumCircular(nums) {
    let [pmi, pmx] = [
        0,
        -Infinity
    ];
    let [ans, s, smi] = [
        -Infinity,
        0,
        Infinity
    ];
    for (const x of nums){
        s += x;
        ans = Math.max(ans, s - pmi);
        smi = Math.min(smi, s - pmx);
        pmi = Math.min(pmi, s);
        pmx = Math.max(pmx, s);
    }
    return Math.max(ans, s - smi);
}
```

### Go

> 源码：[918 Maximum Sum Circular Subarray.go](./918%20Maximum%20Sum%20Circular%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-circular-subarray/description/

func maxSubarraySumCircular(nums []int) int {
	const inf = 1 << 30
	pmi, pmx := 0, -inf
	ans, s, smi := -inf, 0, inf
	for _, x := range nums {
		s += x
		ans = max(ans, s-pmi)
		smi = min(smi, s-pmx)
		pmi = min(pmi, s)
		pmx = max(pmx, s)
	}
	return max(ans, s-smi)
}
```

### Rust

> 源码：[918 Maximum Sum Circular Subarray.rs](./918%20Maximum%20Sum%20Circular%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-circular-subarray/description/

impl Solution {
    pub fn max_subarray_sum_circular(nums: Vec<i32>) -> i32 {
        let mut min_result = i32::MAX;
        let mut max_result = i32::MIN;
        let mut sum = 0;
        let mut min_sum = 0;
        let mut max_sum = 0;

        for num in nums {
            min_result = min_result.min(sum - max_sum);

            sum += num;

            max_result = max_result.max(sum - min_sum);
            min_sum = min_sum.min(sum);
            max_sum = max_sum.max(sum);
        }

        max_result.max(sum - min_result)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #918](https://leetcode.cn/problems/maximum-sum-circular-subarray/description/) · [LeetCode #918](https://leetcode.com/problems/maximum-sum-circular-subarray/description/)。
