# [3649. 完美对的数目 (Number of Perfect Pairs)](https://leetcode.cn/problems/number-of-perfect-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-perfect-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-perfect-pairs/description/) | 源码：[JavaScript](./3649%20Number%20of%20Perfect%20Pairs.js) · [Go](./3649%20Number%20of%20Perfect%20Pairs.go) · [Rust](./3649%20Number%20of%20Perfect%20Pairs.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果一对下标&nbsp;<code>(i, j)</code> 满足以下条件，则称其为 <strong>完美</strong> 的：</p>

<ul>
	<li><code>i &lt; j</code></li>
	<li>令 <code>a = nums[i]</code>，<code>b = nums[j]</code>。那么：
	<ul>
		<li><code>min(|a - b|, |a + b|) &lt;= min(|a|, |b|)</code></li>
		<li><code>max(|a - b|, |a + b|) &gt;= max(|a|, |b|)</code></li>
	</ul>
	</li>
</ul>

<p>返回 <strong>不同</strong> 完美对 的数量。</p>

<p><strong>注意：</strong>绝对值 <code>|x|</code> 指的是 <code>x</code> 的 <strong>非负</strong> 值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [0,1,2,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>有 2 个完美对：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>(i, j)</code></th>
			<th style="border: 1px solid black;"><code>(a, b)</code></th>
			<th style="border: 1px solid black;"><code>min(|a − b|, |a + b|)</code></th>
			<th style="border: 1px solid black;"><code>min(|a|, |b|)</code></th>
			<th style="border: 1px solid black;"><code>max(|a − b|, |a + b|)</code></th>
			<th style="border: 1px solid black;"><code>max(|a|, |b|)</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">(1, 2)</td>
			<td style="border: 1px solid black;">(1, 2)</td>
			<td style="border: 1px solid black;"><code>min(|1 − 2|, |1 + 2|) = 1</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>max(|1 − 2|, |1 + 2|) = 3</code></td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">(2, 3)</td>
			<td style="border: 1px solid black;">(2, 3)</td>
			<td style="border: 1px solid black;"><code>min(|2 − 3|, |2 + 3|) = 1</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>max(|2 − 3|, |2 + 3|) = 5</code></td>
			<td style="border: 1px solid black;">3</td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [-3,2,-1,4]</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<p>有 4 个完美对：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>(i, j)</code></th>
			<th style="border: 1px solid black;"><code>(a, b)</code></th>
			<th style="border: 1px solid black;"><code>min(|a − b|, |a + b|)</code></th>
			<th style="border: 1px solid black;"><code>min(|a|, |b|)</code></th>
			<th style="border: 1px solid black;"><code>max(|a − b|, |a + b|)</code></th>
			<th style="border: 1px solid black;"><code>max(|a|, |b|)</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">(0, 1)</td>
			<td style="border: 1px solid black;">(-3, 2)</td>
			<td style="border: 1px solid black;"><code>min(|-3 - 2|, |-3 + 2|) = 1</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>max(|-3 - 2|, |-3 + 2|) = 5</code></td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">(0, 3)</td>
			<td style="border: 1px solid black;">(-3, 4)</td>
			<td style="border: 1px solid black;"><code>min(|-3 - 4|, |-3 + 4|) = 1</code></td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;"><code>max(|-3 - 4|, |-3 + 4|) = 7</code></td>
			<td style="border: 1px solid black;">4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">(1, 2)</td>
			<td style="border: 1px solid black;">(2, -1)</td>
			<td style="border: 1px solid black;"><code>min(|2 - (-1)|, |2 + (-1)|) = 1</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>max(|2 - (-1)|, |2 + (-1)|) = 3</code></td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">(1, 3)</td>
			<td style="border: 1px solid black;">(2, 4)</td>
			<td style="border: 1px solid black;"><code>min(|2 - 4|, |2 + 4|) = 2</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>max(|2 - 4|, |2 + 4|) = 6</code></td>
			<td style="border: 1px solid black;">4</td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,10,100,1000]</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p>没有完美对。因此，答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 完美对通常要求 $|a-b|$ 与 $|a+b|$ 满足给定不等式，化简后只依赖绝对值。 $n$ 较大时应排序后双指针计数。
>
> 对绝对值数组排序，枚举较大者 $r$，左端 $l$ 右移至满足关系式，则 $[l,r)$ 均可与 $r$ 配对。
>
> 每个 $r$ 的贡献为窗口长度，总和即为答案。避免枚举全部数对。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A perfect pair typically reduces to an inequality on absolute values. Large $n$ calls for a sort and two pointers rather than every pair.
>
> Sort the absolute values. For each right end $r$, advance $l$ until the pair condition holds; every index in $[l,r)$ pairs with $r$.
>
> Sum the window lengths. The double loop over pairs is avoided.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["取绝对值得到数组 arr 并升序排序"]
    A --> B["初始化左指针 l = 0, result = 0"]
    B --> C["枚举右指针 r = 0 到 n - 1"]
    C --> D{"arr[l] 与 arr[r] 满足完美对?"}
    D -->|"否"| E["右移左指针 l 直到满足不等式"]
    E --> D
    D -->|"是"| F["累加窗口贡献 r - l 到 result"]
    F --> C
    F --> Z(["遍历结束后返回 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3649 Number of Perfect Pairs.js](./3649%20Number%20of%20Perfect%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-perfect-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var perfectPairs = function(nums) {
  const n = nums.length;
  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    arr[i] = nums[i] < 0 ? -nums[i] : nums[i];
  }
  arr.sort();

  let result = 0;
  let left = 0;
  for (let right = 0; right < n; right++) {
    while (arr[right] > 2 * arr[left]) left++;
    result += right - left;
  }
  return result;
};
```

### Go

> 源码：[3649 Number of Perfect Pairs.go](./3649%20Number%20of%20Perfect%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/number-of-perfect-pairs/description/

import "slices"
func perfectPairs1(nums []int) (ans int64) {
	slices.SortFunc(nums, func(a, b int) int { return abs(a) - abs(b) })
	left := 0
	for i, b := range nums {
		for abs(nums[left])*2 < abs(b) {
			left++
		}
		ans += int64(i - left)
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

func perfectPairs(nums []int) (ans int64) {
	for i, x := range nums {
		if x < 0 {
			nums[i] *= -1
		}
	}

	slices.Sort(nums)
	left := 0
	for j, b := range nums {
		for nums[left]*2 < b {
			left++
		}
		// a=nums[i]，其中 i 最小是 left，最大是 j-1，一共有 j-left 个
		ans += int64(j - left)
	}
	return
}
```

### Rust

> 源码：[3649 Number of Perfect Pairs.rs](./3649%20Number%20of%20Perfect%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-perfect-pairs/description/

impl Solution {
    pub fn perfect_pairs(nums: Vec<i32>) -> i64 {
        let mut a: Vec<i64> = nums.into_iter().map(|x| (x as i64).abs()).collect();
        a.sort_unstable();
        let mut left = 0usize;
        let mut ans = 0i64;
        for (j, &b) in a.iter().enumerate() {
            while a[left] * 2 < b {
                left += 1;
            }
            ans += (j - left) as i64;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3649](https://leetcode.cn/problems/number-of-perfect-pairs/description/) · [LeetCode #3649](https://leetcode.com/problems/number-of-perfect-pairs/description/)。
