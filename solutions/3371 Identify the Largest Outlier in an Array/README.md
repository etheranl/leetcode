# [3371. 识别数组中的最大异常值 (Identify the Largest Outlier in an Array)](https://leetcode.cn/problems/identify-the-largest-outlier-in-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/identify-the-largest-outlier-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/identify-the-largest-outlier-in-an-array/description/) | 源码：[JavaScript](./3371%20Identify%20the%20Largest%20Outlier%20in%20an%20Array.js) · [Go](./3371%20Identify%20the%20Largest%20Outlier%20in%20an%20Array.go) · [Rust](./3371%20Identify%20the%20Largest%20Outlier%20in%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。该数组包含 <code>n</code> 个元素，其中&nbsp;<strong>恰好&nbsp;</strong>有 <code>n - 2</code> 个元素是&nbsp;<strong>特殊数字&nbsp;</strong>。剩下的&nbsp;<strong>两个&nbsp;</strong>元素中，一个是所有&nbsp;<strong>特殊数字&nbsp;</strong>的 <strong>和</strong> ，另一个是&nbsp;<strong>异常值&nbsp;</strong>。</p>

<p><strong>异常值</strong> 的定义是：既不是原始特殊数字之一，也不是表示元素和的那个数。</p>

<p><strong>注意</strong>，特殊数字、和 以及 异常值 的下标必须&nbsp;<strong>不同&nbsp;</strong>，但可以共享&nbsp;<strong>相同</strong> 的值。</p>

<p>返回 <code>nums</code> 中可能的&nbsp;<strong>最大</strong><strong>异常值</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,5,10]</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<p>特殊数字可以是 2 和 3，因此和为 5，异常值为 10。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-2,-1,-3,-6,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>特殊数字可以是 -2、-1 和 -3，因此和为 -6，异常值为 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1,1,1,5,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>特殊数字可以是 1、1、1、1 和 1，因此和为 5，另一个 5 为异常值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-1000 &lt;= nums[i] &lt;= 1000</code></li>
	<li>输入保证 <code>nums</code> 中至少存在&nbsp;<strong>一个&nbsp;</strong>可能的异常值。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 数组由若干普通元素、它们的和、以及一个异常值构成。 $n \le 10^5$，枚举异常值并 $O(1)$ 验证。
>
> 总和为 $s$。若 $x$ 是异常值，则 $s-x$ 必须是偶数，且 $(s-x)/2$ 作为「和」必须在其余元素中出现。
>
> 哈希表计频率：当「和」等于 $x$ 时需至少两份。取满足条件的最大 $x$。

我们用一个哈希表 $\textit{cnt}$ 记录数组 $\textit{nums}$ 中每个元素出现的次数。

接下来，我们枚举数组 $\textit{nums}$ 中的每个元素 $x$ 作为可能的异常值，对于每个 $x$，我们计算数组 $\textit{nums}$ 中除了 $x$ 之外的所有元素的和 $t$，如果 $t$ 不是偶数，或者 $t$ 的一半不在 $\textit{cnt}$ 中，那么 $x$ 不满足条件，我们跳过这个 $x$。否则，如果 $x$ 不等于 $t$ 的一半，或者 $x$ 在 $\textit{cnt}$ 中出现的次数大于 $1$，那么 $x$ 是一个可能的异常值，我们更新答案。

枚举结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> The array is ordinary values, their sum, and one outlier. With $n \le 10^5$ we try each outlier in $O(1)$.
>
> Let the total be $s$. If $x$ is the outlier, $s-x$ is even and $(s-x)/2$ must appear among the remaining elements as the sum.
>
> A frequency map checks that case; if the sum equals $x$ we need two copies. We keep the largest valid $x$.

We use a hash table $\textit{cnt}$ to record the frequency of each element in the array $\textit{nums}$.

Next, we enumerate each element $x$ in the array $\textit{nums}$ as a possible outlier. For each $x$, we calculate the sum $t$ of all elements in the array $\textit{nums}$ except $x$. If $t$ is not even, or half of $t$ is not in $\textit{cnt}$, then $x$ does not meet the condition, and we skip this $x$. Otherwise, if $x$ is not equal to half of $t$, or $x$ appears more than once in $\textit{cnt}$, then $x$ is a possible outlier, and we update the answer.

After enumerating all elements, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["计算总和 s 与元素频次表 cnt"]
    A --> B["遍历去重后的候选异常值 x"]
    B --> C["计算剩余和 t = s - x"]
    C --> D{"t 为偶数且 cnt 含 t/2?"}
    D -->|"是"| E{"x ≠ t/2 或 cnt[x] ≥ 2?"}
    E -->|"是"| F["用 x 更新最大异常值 ans"]
    D -->|"否"| B
    E -->|"否"| B
    F --> Z(["返回最大异常值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3371 Identify the Largest Outlier in an Array.js](./3371%20Identify%20the%20Largest%20Outlier%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/identify-the-largest-outlier-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function getLargestOutlier(nums) {
    let s = 0;
    const cnt = {};
    for (const x of nums){
        s += x;
        cnt[x] = (cnt[x] || 0) + 1;
    }
    let ans = -Infinity;
    for (const [x, v] of Object.entries(cnt)){
        const t = s - +x;
        if (t % 2 || !cnt.hasOwnProperty(t / 2 | 0)) {
            continue;
        }
        if (+x != (t / 2 | 0) || v > 1) {
            ans = Math.max(ans, +x);
        }
    }
    return ans;
}
```

### Go

> 源码：[3371 Identify the Largest Outlier in an Array.go](./3371%20Identify%20the%20Largest%20Outlier%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/identify-the-largest-outlier-in-an-array/description/

func getLargestOutlier(nums []int) int {
	s := 0
	cnt := map[int]int{}
	for _, x := range nums {
		s += x
		cnt[x]++
	}
	ans := math.MinInt32
	for x, v := range cnt {
		t := s - x
		if t%2 != 0 || cnt[t/2] == 0 {
			continue
		}
		if x != t/2 || v > 1 {
			ans = max(ans, x)
		}
	}
	return ans
}
```

### Rust

> 源码：[3371 Identify the Largest Outlier in an Array.rs](./3371%20Identify%20the%20Largest%20Outlier%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/identify-the-largest-outlier-in-an-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn get_largest_outlier(nums: Vec<i32>) -> i32 {
        let mut s = 0;
        let mut cnt = HashMap::new();
        for &x in &nums {
            s += x;
            *cnt.entry(x).or_insert(0) += 1;
        }

        let mut ans = i32::MIN;
        for (&x, &v) in &cnt {
            let t = s - x;
            if t % 2 != 0 {
                continue;
            }
            let y = t / 2;
            if let Some(&count_y) = cnt.get(&y) {
                if x != y || v > 1 {
                    ans = ans.max(x);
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
- 题目来源：[力扣中文 #3371](https://leetcode.cn/problems/identify-the-largest-outlier-in-an-array/description/) · [LeetCode #3371](https://leetcode.com/problems/identify-the-largest-outlier-in-an-array/description/)。
