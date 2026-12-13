# [3427. 变长子数组求和 (Sum of Variable Length Subarrays)](https://leetcode.cn/problems/sum-of-variable-length-subarrays/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-variable-length-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-variable-length-subarrays/description/) | 源码：[JavaScript](./3427%20Sum%20of%20Variable%20Length%20Subarrays.js) · [Go](./3427%20Sum%20of%20Variable%20Length%20Subarrays.go) · [Rust](./3427%20Sum%20of%20Variable%20Length%20Subarrays.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;。对于 <strong>每个</strong> 下标&nbsp;<code>i</code>（<code>0 &lt;= i &lt; n</code>），定义对应的子数组&nbsp;<code>nums[start ... i]</code>（<code>start = max(0, i - nums[i])</code>）。</p>

<p>返回为数组中每个下标定义的子数组中所有元素的总和。</p>
<strong>子数组</strong>&nbsp;是数组中的一个连续、<strong>非空</strong> 的元素序列。

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><b>输入：</b><span class="example-io">nums = [2,3,1]</span></p>

<p><span class="example-io"><b>输出：</b>11</span></p>

<p><b>解释：</b></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">下标 i</th>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">和</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>nums[0] = [2]</code></td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>nums[0 ... 1] = [2, 3]</code></td>
			<td style="border: 1px solid black;">5</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>nums[1 ... 2] = [3, 1]</code></td>
			<td style="border: 1px solid black;">4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><b>总和</b></td>
			<td style="border: 1px solid black;">&nbsp;</td>
			<td style="border: 1px solid black;">11</td>
		</tr>
	</tbody>
</table>

<p>总和为 11 。因此，输出 11 。</p>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,1,1,2]</span></p>

<p><span class="example-io"><b>输出：</b>13</span></p>

<p><b>解释：</b></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">下标 i</th>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">和</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>nums[0] = [3]</code></td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>nums[0 ... 1] = [3, 1]</code></td>
			<td style="border: 1px solid black;">4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>nums[1 ... 2] = [1, 1]</code></td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;"><code>nums[1 ... 3] = [1, 1, 2]</code></td>
			<td style="border: 1px solid black;">4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><b>总和</b></td>
			<td style="border: 1px solid black;">&nbsp;</td>
			<td style="border: 1px solid black;">13</td>
		</tr>
	</tbody>
</table>

<p>总和为 13 。因此，输出为 13 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个下标 $i$ 对应子数组 $\textit{nums}[\max(0,i-\textit{nums}[i]):i]$，求这些子数组之和。 $n\le 100$，即便朴素双重循环也可过。
>
> 每个询问都是一段前缀和之差。若每次现场累加，会重复访问同一前缀。
>
> 预处理 $s[i]=\textit{nums}[0]+\cdots+\textit{nums}[i-1]$，则第 $i$ 段的和为 $s[i+1]-s[\max(0,i-x)]$。全部相加即答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Index $i$ contributes the subarray $\textit{nums}[\max(0,i-\textit{nums}[i]):i]$. $n\le 100$, so a double loop would pass.
>
> Each query is a difference of prefix sums. Adding on the fly revisits the same prefix many times.
>
> With $s[i]=\textit{nums}[0]+\cdots+\textit{nums}[i-1]$, the $i$-th piece is $s[i+1]-s[\max(0,i-x)]$. Summing these values is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["构造长度为 n+1 的前缀和数组 s"]
    A --> B["初始化总和 ans = 0，遍历下标 i"]
    B --> C["确定子数组左端 start = max(0, i - nums[i])"]
    C --> D["利用前缀和差 s[i+1] - s[start] 累加进 ans"]
    D --> B
    B --> Z(["返回全部变长子数组之和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3427 Sum of Variable Length Subarrays.js](./3427%20Sum%20of%20Variable%20Length%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-variable-length-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function subarraySum(nums) {
    const n = nums.length;
    const s = Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + nums[i];
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans += s[i + 1] - s[Math.max(0, i - nums[i])];
    }
    return ans;
}
```

### Go

> 源码：[3427 Sum of Variable Length Subarrays.go](./3427%20Sum%20of%20Variable%20Length%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-variable-length-subarrays/description/

func subarraySum(nums []int) (ans int) {
	s := make([]int, len(nums)+1)
	for i, x := range nums {
		s[i+1] = s[i] + x
	}
	for i, x := range nums {
		ans += s[i+1] - s[max(0, i-x)]
	}
	return
}
```

### Rust

> 源码：[3427 Sum of Variable Length Subarrays.rs](./3427%20Sum%20of%20Variable%20Length%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-variable-length-subarrays/description/

use std::mem;

impl Solution {
    pub fn subarray_sum(nums: Vec<i32>) -> i32 {
        let mut nums = nums;
        let mut sum = 0;
        let mut result = 0;
        let mut i = 0;

        while let Some(num) = nums.get_mut(i) {
            sum += *num;

            let num = mem::replace(num, sum);

            result += sum - nums.get(i.wrapping_sub(num as usize + 1)).copied().unwrap_or(0);
            i += 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3427](https://leetcode.cn/problems/sum-of-variable-length-subarrays/description/) · [LeetCode #3427](https://leetcode.com/problems/sum-of-variable-length-subarrays/description/)。
