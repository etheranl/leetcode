# [3654. 删除可整除和后的最小数组和 (Minimum Sum After Divisible Sum Deletions)](https://leetcode.cn/problems/minimum-sum-after-divisible-sum-deletions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-sum-after-divisible-sum-deletions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-sum-after-divisible-sum-deletions/description/) | 源码：[JavaScript](./3654%20Minimum%20Sum%20After%20Divisible%20Sum%20Deletions.js) · [Go](./3654%20Minimum%20Sum%20After%20Divisible%20Sum%20Deletions.go) · [Rust](./3654%20Minimum%20Sum%20After%20Divisible%20Sum%20Deletions.rs)

## 题目描述

<p data-end="280" data-start="49">给你一个整数数组 <code data-end="86" data-start="80">nums</code> 和一个整数 <code data-end="105" data-start="102">k</code>。</p>

<p data-end="280" data-start="49">你可以&nbsp;<strong data-end="129" data-start="115">多次&nbsp;</strong>选择 <strong>连续</strong> 子数组 <code data-end="174" data-start="168">nums</code>，其元素和可以被 <code data-end="204" data-start="201">k</code> 整除，并将其删除；每次删除后，剩余元素会填补空缺。</p>

<p data-end="442" data-start="282">返回在执行任意次数此类删除操作后，<code data-end="327" data-start="321">nums</code> 的最小可能 <strong data-end="317" data-start="310">和</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li data-end="216" data-start="0">删除子数组 <code data-end="135" data-start="115">nums[0..1] = [1, 1]</code>，其和为 2（可以被 2 整除），剩余 <code data-end="187" data-start="182">[1]</code>。</li>
	<li data-end="216" data-start="0">剩余数组的和为 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,4,1,5], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>首先删除子数组 <code data-end="361" data-start="338">nums[1..3] = [1, 4, 1]</code>，其和为 6（可以被 3 整除），剩余数组为 <code data-end="416" data-start="408">[3, 5]</code>。</li>
	<li>然后删除子数组 <code data-end="450" data-start="433">nums[0..0] = [3]</code>，其和为 3（可以被 3 整除），剩余数组为 <code data-end="502" data-start="497">[5]</code>。</li>
	<li>剩余数组的和为 5。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li data-end="48" data-start="20"><code data-end="46" data-start="20">1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li data-end="75" data-start="51"><code data-end="73" data-start="51">1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li data-end="94" data-is-last-node="" data-start="78"><code data-end="94" data-is-last-node="" data-start="78">1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 可反复删除和能被 $k$ 整除的子数组，求剩余元素和的最小值，等价于留下一条子序列使其在原数组中的补集可划分为若干模 $k$ 为 $0$ 的段。
>
> 更直接的观察是：删除不改变「未删前缀和模 $k$」的可达性。令 $f[r]$ 为前缀和模 $k$ 等于 $r$ 时，能删去的最大和。
>
> 扫描前缀和 $s$，若此前出现过同样的 $s\bmod k$，则中间一段可删。用数组记录每个余数对应的最小前缀和，当前 $s$ 与之相减即一段可删和。答案为总和减去最大可删和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We may delete subarrays whose sums are divisible by $k$ and want the minimum leftover sum. That is the total minus the most we can delete.
>
> A deletable piece is a segment whose prefix sums share a residue modulo $k$. Let each residue remember the smallest prefix sum that produced it.
>
> On prefix $s$, if the same $s\bmod k$ was seen, $s$ minus that stored prefix is a deletable sum. The answer is the array sum minus the largest such deletion (chained through DP on residues).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["初始化余数表 dp[0]=0, 其余为 +∞, s=0"]
    A --> B["遍历元素 x, 累加 s = s + x"]
    B --> C["计算当前余数 r = s mod k"]
    C --> D{"dp[r] 小于 s?"}
    D -->|"是"| E["删去中间可整除段, 令 s = dp[r]"]
    D -->|"否"| F["记录最小前缀和 dp[r] = s"]
    E --> G{"数组遍历完毕?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回最小剩余和 s"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3654 Minimum Sum After Divisible Sum Deletions.js](./3654%20Minimum%20Sum%20After%20Divisible%20Sum%20Deletions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-sum-after-divisible-sum-deletions/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minArraySum = function(nums, k) {
  const dp = new Array(k).fill(Infinity);
  dp[0] = 0;
  let result = 0;
  for (const x of nums) {
    result += x;
    const r = result % k;
    if (dp[r] < result) {
      result = dp[r];
    } else {
      dp[r] = result;
    }
  }
  return result;
};
```

### Go

> 源码：[3654 Minimum Sum After Divisible Sum Deletions.go](./3654%20Minimum%20Sum%20After%20Divisible%20Sum%20Deletions.go)

```go
// @desc see:https://leetcode.com/problems/minimum-sum-after-divisible-sum-deletions/description/

import "math"

func minArraySum(nums []int, k int) int64 {
	dp := make([]int64, k)
	for i := range dp {
		dp[i] = math.MaxInt64 / 2
	}
	dp[0] = 0
	var result int64
	k64 := int64(k)
	for _, x := range nums {
		result += int64(x)
		r := int(result % k64)
		if dp[r] < result {
			result = dp[r]
		} else {
			dp[r] = result
		}
	}
	return result
}
```

### Rust

> 源码：[3654 Minimum Sum After Divisible Sum Deletions.rs](./3654%20Minimum%20Sum%20After%20Divisible%20Sum%20Deletions.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-sum-after-divisible-sum-deletions/description/

impl Solution {
    pub fn min_array_sum(nums: Vec<i32>, k: i32) -> i64 {
        let ku = k as usize;
        let ki = k as i64;
        let mut dp = vec![i64::MAX; ku];
        dp[0] = 0;
        let mut result = 0i64;
        for x in nums {
            result += x as i64;
            let r = result.rem_euclid(ki) as usize;
            if dp[r] < result {
                result = dp[r];
            } else {
                dp[r] = result;
            }
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3654](https://leetcode.cn/problems/minimum-sum-after-divisible-sum-deletions/description/) · [LeetCode #3654](https://leetcode.com/problems/minimum-sum-after-divisible-sum-deletions/description/)。
