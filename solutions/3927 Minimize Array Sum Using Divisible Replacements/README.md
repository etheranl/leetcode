# [3927. 可整除替换后的数组最小元素和 (Minimize Array Sum Using Divisible Replacements)](https://leetcode.cn/problems/minimize-array-sum-using-divisible-replacements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-array-sum-using-divisible-replacements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/description/) | 源码：[JavaScript](./3927%20Minimize%20Array%20Sum%20Using%20Divisible%20Replacements.js) · [Go](./3927%20Minimize%20Array%20Sum%20Using%20Divisible%20Replacements.go) · [Rust](./3927%20Minimize%20Array%20Sum%20Using%20Divisible%20Replacements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你可以执行以下操作任意多次：</p>

<ul>
	<li>选择两个下标 <code>a</code> 和 <code>b</code>，且满足&nbsp;<code>nums[a] % nums[b] == 0</code>。</li>
	<li>将 <code>nums[a]</code> 替换为 <code>nums[b]</code>。</li>
</ul>

<p>返回执行任意次操作后，数组可能得到的&nbsp;<strong>最小&nbsp;</strong>元素和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,6,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择 <code>a = 1</code>、<code>b = 2</code>，此时 <code>nums[a] = 6</code>，<code>nums[b] = 2</code>。由于 <code>6 % 2 == 0</code>，将 <code>nums[1]</code> 替换为 <code>nums[2]</code>。</li>
	<li>数组变为 <code>[3, 2, 2]</code>。</li>
	<li>之后无法再通过操作减少元素和。因此，最终元素和为 <code>3 + 2 + 2 = 7</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,2,8,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择 <code>a = 0</code>、<code>b = 1</code>，此时 <code>nums[a] = 4</code>，<code>nums[b] = 2</code>。由于 <code>4 % 2 == 0</code>，将 <code>nums[0]</code> 替换为 <code>nums[1]</code>。</li>
	<li>选择 <code>a = 2</code>、<code>b = 1</code>，此时 <code>nums[a] = 8</code>，<code>nums[b] = 2</code>。由于 <code>8 % 2 == 0</code>，将 <code>nums[2]</code> 替换为 <code>nums[1]</code>。</li>
	<li>数组变为 <code>[2, 2, 2, 3]</code>。</li>
	<li>之后无法再通过操作减少元素和。因此，最终元素和为 <code>2 + 2 + 2 + 3 = 9</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,5,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">21</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>不存在满足 <code>nums[a] % nums[b] == 0</code> 的下标对 <code>(a, b)</code>。</li>
	<li>因此，无法执行任何操作。元素和保持为 <code>7 + 5 + 9 = 21</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n\le 10^5$，不能模拟任意次替换。操作允许把 $a$ 换成能整除它的 $b$，反复替换后， $a$ 能变成的最小值是它在数组里的某个约数。
>
> 全局来看，每个数最终应变为「数组中能整除它的最小元素」。若先找出全局最小值 $m$，则所有 $m$ 的倍数都可变到 $m$，其余数保持自身。答案为这些最终值之和。
>
> 仓库中该题尚无实现代码，思考止于「每个位置落到能整除它的最小数组元素」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 10^5$, so we cannot simulate arbitrary replacements. An entry $a$ may be overwritten by any $b$ that divides it, and repeating that yields the smallest array value that divides $a$.
>
> Globally, each number should become the smallest array element that divides it. If $m$ is the global minimum, every multiple of $m$ can become $m$ and the rest stay themselves; the answer is the sum of those finals.
>
> This directory has no implemented solution yet; the walkthrough stops at that per-position minimum divisor from the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["求数组最大值 mx 并记录元素存在表 lookup"]
    A --> B["从 1 到 mx 枚举存在的数值 i"]
    B --> C{"i 未被更小约数覆盖?"}
    C -->|"是"| D["枚举 i 的倍数更新其最小约数为 i"]
    C -->|"否"| B
    D --> B
    B -->|"筛完"| Z(["累加每个 nums[j] 对应的最小约数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3927 Minimize Array Sum Using Divisible Replacements.js](./3927%20Minimize%20Array%20Sum%20Using%20Divisible%20Replacements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minArraySum = function(nums) {
  let mx = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > mx) mx = nums[i];
  }
  const lookup = new Int32Array(mx + 1);
  for (let i = 0; i < nums.length; i++) {
    lookup[nums[i]] = nums[i];
  }
  for (let i = 1; i <= mx; i++) {
    if (lookup[i] !== i) continue;
    for (let j = i + i; j <= mx; j += i) {
      if (lookup[j] === j) lookup[j] = i;
    }
  }
  let result = 0;
  for (let i = 0; i < nums.length; i++) {
    result += lookup[nums[i]];
  }
  return result;
};
```

### Go

> 源码：[3927 Minimize Array Sum Using Divisible Replacements.go](./3927%20Minimize%20Array%20Sum%20Using%20Divisible%20Replacements.go)

```go
// @desc see:https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/description/

func minArraySum(nums []int) int64 {
	mx := 0
	for _, x := range nums {
		if x > mx {
			mx = x
		}
	}
	lookup := make([]int, mx+1)
	for _, x := range nums {
		lookup[x] = x
	}
	for i := 1; i <= mx; i++ {
		if lookup[i] != i {
			continue
		}
		for j := i + i; j <= mx; j += i {
			if lookup[j] == j {
				lookup[j] = i
			}
		}
	}
	var result int64
	for _, x := range nums {
		result += int64(lookup[x])
	}
	return result
}
```

### Rust

> 源码：[3927 Minimize Array Sum Using Divisible Replacements.rs](./3927%20Minimize%20Array%20Sum%20Using%20Divisible%20Replacements.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/description/

impl Solution {
    pub fn min_array_sum(nums: Vec<i32>) -> i64 {
        let mx = nums.iter().copied().max().unwrap_or(0) as usize;
        let mut lookup = vec![0i32; mx + 1];
        for &x in &nums {
            lookup[x as usize] = x;
        }
        for i in 1..=mx {
            if lookup[i] != i as i32 {
                continue;
            }
            for j in (i + i..=mx).step_by(i) {
                if lookup[j] == j as i32 {
                    lookup[j] = i as i32;
                }
            }
        }
        nums.iter().map(|&x| lookup[x as usize] as i64).sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3927](https://leetcode.cn/problems/minimize-array-sum-using-divisible-replacements/description/) · [LeetCode #3927](https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/description/)。
