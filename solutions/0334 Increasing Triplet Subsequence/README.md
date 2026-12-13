# [334. 递增的三元子序列 (Increasing Triplet Subsequence)](https://leetcode.cn/problems/increasing-triplet-subsequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`最长上升子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/increasing-triplet-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/increasing-triplet-subsequence/description/) | 源码：[JavaScript](./334%20Increasing%20Triplet%20Subsequence.js) · [Go](./334%20Increasing%20Triplet%20Subsequence.go) · [Rust](./334%20Increasing%20Triplet%20Subsequence.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code> ，判断这个数组中是否存在长度为 <code>3</code> 的递增子序列。</p>

<p>如果存在这样的三元组下标 <code>(i, j, k)</code>&nbsp;且满足 <code>i &lt; j &lt; k</code> ，使得&nbsp;<code>nums[i] &lt; nums[j] &lt; nums[k]</code> ，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4,5]
<strong>输出：</strong>true
<strong>解释：</strong>任何 i &lt; j &lt; k 的三元组都满足题意
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,4,3,2,1]
<strong>输出：</strong>false
<strong>解释：</strong>不存在满足题意的三元组</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1,5,0,4,6]
<strong>输出：</strong>true
<strong>解释：</strong>其中一个满足题意的三元组是 (1, 4, 5)，因为 nums[1] == 1 &lt; nums[4] == 4 &lt; nums[5] == 6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>-2<sup>31</sup> &lt;= nums[i] &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能实现时间复杂度为 <code>O(n)</code> ，空间复杂度为 <code>O(1)</code> 的解决方案吗？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 判断是否存在下标递增且值严格递增的三元组。枚举中间点为 $O(n^2)$。只需知道左侧更小值与当前可接的第二小值。
>
> 维护 $mi<\textit{mid}$，扫描时：大于 $\textit{mid}$ 则已构成三元；否则若不大于 $mi$ 则更新 $mi$，不然更新 $\textit{mid}$。 $\textit{mid}$ 的原下标不必保存，因其一定出现在更小的 $mi$ 之后。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Decide whether an increasing triplet of indices exists. Trying every middle index is $O(n^2)$. We only need a smaller left value and a candidate second value.
>
> Keep $mi<\textit{mid}$. A value above $\textit{mid}$ finishes the triplet; otherwise update $mi$ if it is no larger, else update $\textit{mid}$. The old index of $\textit{mid}$ need not be stored: it already sits after a smaller $mi$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 first = INF, second = INF"]
    A --> B["遍历每个元素 num"]
    B --> C{"num ≤ first?"}
    C -->|"是"| D["更新最小值 first = num"]
    C -->|"否"| E{"num ≤ second?"}
    E -->|"是"| F["更新次小值 second = num"]
    E -->|"否"| Z(["找到更大第三元, 返回 true"])
    D --> B
    F --> B
    B -->|"扫描完毕"| G(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[334 Increasing Triplet Subsequence.js](./334%20Increasing%20Triplet%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/increasing-triplet-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var increasingTriplet = function (nums) {
  let first = Infinity, second = Infinity;
  for (const num of nums) {
    if (num <= first) first = num;
    else if (num <= second) second = num;
    else return true;
  }
  return false;
};
```

### Go

> 源码：[334 Increasing Triplet Subsequence.go](./334%20Increasing%20Triplet%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/increasing-triplet-subsequence/description/

func increasingTriplet(nums []int) bool {
	min, mid := math.MaxInt32, math.MaxInt32
	for _, num := range nums {
		if num > mid {
			return true
		}
		if num <= min {
			min = num
		} else {
			mid = num
		}
	}
	return false
}
```

### Rust

> 源码：[334 Increasing Triplet Subsequence.rs](./334%20Increasing%20Triplet%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/increasing-triplet-subsequence/description/

impl Solution {
    pub fn increasing_triplet(nums: Vec<i32>) -> bool {
        let n = nums.len();
        if n < 3 {
            return false;
        }
        let mut min = i32::MAX;
        let mut mid = i32::MAX;
        for num in nums.into_iter() {
            if num <= min {
                min = num;
            } else if num <= mid {
                mid = num;
            } else {
                return true;
            }
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #334](https://leetcode.cn/problems/increasing-triplet-subsequence/description/) · [LeetCode #334](https://leetcode.com/problems/increasing-triplet-subsequence/description/)。
