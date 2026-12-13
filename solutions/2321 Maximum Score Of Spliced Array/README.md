# [2321. 拼接数组的最大分数 (Maximum Score Of Spliced Array)](https://leetcode.cn/problems/maximum-score-of-spliced-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-of-spliced-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-of-spliced-array/description/) | 源码：[JavaScript](./2321%20Maximum%20Score%20Of%20Spliced%20Array.js) · [Go](./2321%20Maximum%20Score%20Of%20Spliced%20Array.go) · [Rust](./2321%20Maximum%20Score%20Of%20Spliced%20Array.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong> 开始的整数数组 <code>nums1</code> 和 <code>nums2</code> ，长度都是 <code>n</code> 。</p>

<p>你可以选择两个整数 <code>left</code> 和 <code>right</code> ，其中 <code>0 &lt;= left &lt;= right &lt; n</code> ，接着 <strong>交换</strong> 两个子数组 <code>nums1[left...right]</code> 和 <code>nums2[left...right]</code> 。</p>

<ul>
	<li>例如，设 <code>nums1 = [1,2,3,4,5]</code> 和 <code>nums2 = [11,12,13,14,15]</code> ，整数选择 <code>left = 1</code> 和 <code>right = 2</code>，那么 <code>nums1</code> 会变为 <code>[1,<strong><em>12</em>,<em>13</em></strong>,4,5]</code> 而 <code>nums2</code> 会变为 <code>[11,<em><strong>2,3</strong></em>,14,15]</code> 。</li>
</ul>

<p>你可以选择执行上述操作 <strong>一次</strong> 或不执行任何操作。</p>

<p>数组的 <strong>分数</strong> 取 <code>sum(nums1)</code> 和 <code>sum(nums2)</code> 中的最大值，其中 <code>sum(arr)</code> 是数组 <code>arr</code> 中所有元素之和。</p>

<p>返回 <strong>可能的最大分数</strong> 。</p>

<p><strong>子数组 </strong>是数组中连续的一个元素序列。<code>arr[left...right]</code> 表示子数组包含 <code>nums</code> 中下标 <code>left</code> 和 <code>right</code> 之间的元素<strong>（含</strong> 下标 <code>left</code> 和 <code>right</code> 对应元素<strong>）</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [60,60,60], nums2 = [10,90,10]
<strong>输出：</strong>210
<strong>解释：</strong>选择 left = 1 和 right = 1 ，得到 nums1 = [60,<em><strong>90</strong></em>,60] 和 nums2 = [10,<em><strong>60</strong></em>,10] 。
分数为 max(sum(nums1), sum(nums2)) = max(210, 80) = 210 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [20,40,20,70,30], nums2 = [50,20,50,40,20]
<strong>输出：</strong>220
<strong>解释：</strong>选择 left = 3 和 right = 4 ，得到 nums1 = [20,40,20,<em><strong>40,20</strong></em>] 和 nums2 = [50,20,50,<em><strong>70,30</strong></em>] 。
分数为 max(sum(nums1), sum(nums2)) = max(140, 220) = 220 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [7,11,13], nums2 = [1,1,1]
<strong>输出：</strong>31
<strong>解释：</strong>选择不交换任何子数组。
分数为 max(sum(nums1), sum(nums2)) = max(31, 3) = 31 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 只能交换一段对应子数组，目标是使某一个数组的元素和最大。 $n \le 10^5$，不能枚举区间。交换 $[l,r]$ 后， $\textit{nums2}$ 的和增加 $\sum(\textit{nums1}_i-\textit{nums2}_i)$ 在该区间上的值。
>
> 问题化为最大子段和：对差分数组做 Kadane，得到给 $\textit{nums2}$ 的最大增益；对称地再算给 $\textit{nums1}$ 的增益。与原数组和相加后取较大者。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We may swap one aligned subarray and want the larger array sum. $n \le 10^5$, so intervals cannot be enumerated. After swapping $[l,r]$, $\textit{nums2}$ grows by the range sum of $\textit{nums1}_i-\textit{nums2}_i$.
>
> That is a maximum-subarray problem. Kadane on the difference yields the best gain for $\textit{nums2}$; the swapped difference yields the gain for $\textit{nums1}$. Add each gain to the original sum and take the better.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1 与 nums2"]) --> A["累加原数组和 sum1 与 sum2"]
    A --> B["遍历下标 i, 计算双向差值 d1 = nums1[i]-nums2[i], d2 = -d1"]
    B --> C["用 Kadane 算法同步维护最大子段和 maxGain1 与 maxGain2"]
    C -->|"继续遍历"| B
    C -->|"遍历结束"| D["比较 sum2 + maxGain1 与 sum1 + maxGain2"]
    D --> Z(["返回较大总分数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2321 Maximum Score Of Spliced Array.js](./2321%20Maximum%20Score%20Of%20Spliced%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-of-spliced-array/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maximumsSplicedArray = function(nums1, nums2) {
  const length = nums1.length;
  let sum1 = 0;
  let sum2 = 0;

  for (let i = 0; i < length; i++) {
    sum1 += nums1[i];
    sum2 += nums2[i];
  }

  let maxGain1 = 0;
  let maxGain2 = 0;
  let currGain1 = 0;
  let currGain2 = 0;

  for (let i = 0; i < length; i++) {
    currGain1 = Math.max(0, currGain1 + nums2[i] - nums1[i]);
    currGain2 = Math.max(0, currGain2 + nums1[i] - nums2[i]);
    maxGain1 = Math.max(maxGain1, currGain1);
    maxGain2 = Math.max(maxGain2, currGain2);
  }

  return Math.max(sum1 + maxGain1, sum2 + maxGain2);
};
```

### Go

> 源码：[2321 Maximum Score Of Spliced Array.go](./2321%20Maximum%20Score%20Of%20Spliced%20Array.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-of-spliced-array/description/

func maximumsSplicedArray(nums1 []int, nums2 []int) int {
	s1, s2 := 0, 0
	n := len(nums1)
	for i, v := range nums1 {
		s1 += v
		s2 += nums2[i]
	}
	f := func(nums1, nums2 []int) int {
		t := nums1[0] - nums2[0]
		mx := t
		for i := 1; i < n; i++ {
			v := nums1[i] - nums2[i]
			if t > 0 {
				t += v
			} else {
				t = v
			}
			mx = max(mx, t)
		}
		return mx
	}
	return max(s2+f(nums1, nums2), s1+f(nums2, nums1))
}
```

### Rust

> 源码：[2321 Maximum Score Of Spliced Array.rs](./2321%20Maximum%20Score%20Of%20Spliced%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-of-spliced-array/description/

impl Solution {
    pub fn maximums_spliced_array(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let mut sum_1 = 0;
        let mut sum_2 = 0;
        let mut diff_sum = 0;
        let mut max_diff_sum = 0;
        let mut min_diff_sum = 0;
        let mut max_sub_array_diff = 0;
        let mut min_sub_array_diff = 0;

        nums1.into_iter().zip(nums2).for_each(|(num_1, num_2)| {
            sum_1 += num_1;
            sum_2 += num_2;
            diff_sum += num_1 - num_2;

            max_sub_array_diff = max_sub_array_diff.max(diff_sum - min_diff_sum);
            min_sub_array_diff = min_sub_array_diff.min(diff_sum - max_diff_sum);

            if diff_sum < min_diff_sum {
                min_diff_sum = diff_sum;
            } else if diff_sum > max_diff_sum {
                max_diff_sum = diff_sum;
            }
        });

        (sum_1 - min_sub_array_diff).max(sum_2 + max_sub_array_diff)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2321](https://leetcode.cn/problems/maximum-score-of-spliced-array/description/) · [LeetCode #2321](https://leetcode.com/problems/maximum-score-of-spliced-array/description/)。
