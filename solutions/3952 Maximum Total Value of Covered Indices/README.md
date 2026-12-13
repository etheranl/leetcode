# [3952. 下标覆盖处的最大总和 (Maximum Total Value of Covered Indices)](https://leetcode.cn/problems/maximum-total-value-of-covered-indices/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-value-of-covered-indices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-value-of-covered-indices/description/) | 源码：[JavaScript](./3952%20Maximum%20Total%20Value%20of%20Covered%20Indices.js) · [Go](./3952%20Maximum%20Total%20Value%20of%20Covered%20Indices.go) · [Rust](./3952%20Maximum%20Total%20Value%20of%20Covered%20Indices.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个长度为 <code>n</code> 的二进制字符串 <code>s</code>，其中 <code>s[i] == '1'</code> 表示下标 <code>i</code> 初始包含一个&nbsp;<strong>标记</strong>，而 <code>s[i] == '0'</code> 表示没有标记。</p>

<p>你可以执行以下操作任意次：</p>

<ul>
	<li>选择一个当前位于下标 <code>i</code>（其中 <code>i &gt; 0</code>）的&nbsp;标记，且该标记之前&nbsp;<strong>未</strong> 被移动过。</li>
	<li>将这个标记从下标 <code>i</code> 移动到下标 <code>i - 1</code>。</li>
</ul>

<p>在所有移动之后，如果一个下标包含一个&nbsp;标记，则认为该下标被 <strong>覆盖</strong>。</p>

<p>返回一个整数，表示在最优地执行这些操作后，<code>nums</code>&nbsp;中被覆盖下标处的&nbsp;<strong>最大总和</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [9,2,6,1], s = "0101"</span></p>

<p><strong>输出：</strong> <span class="example-io">15</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>初始时，下标 1 和 3 包含标记。</li>
	<li>将标记从下标 3 移动到下标 2。</li>
	<li>将标记从下标 1 移动到下标 0。</li>
	<li>被覆盖的下标为 <code>[0, 2]</code>，所以总值为 <code>nums[0] + nums[2] = 9 + 6 = 15</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,1,4], s = "001"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>初始时，只有下标 2 包含一个标记。</li>
	<li>将标记留在下标 2 是最优的。</li>
	<li>被覆盖的下标为 <code>[2]</code>，所以总值为 <code>nums[2] = 4</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [9,3,5], s = "011"</span></p>

<p><strong>输出：</strong> <span class="example-io">14</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>初始时，下标 1 和 2 包含标记。</li>
	<li>将标记从下标 1 移动到下标 0。</li>
	<li>被覆盖的下标为 <code>[0, 2]</code>，所以总值为 <code>nums[0] + nums[2] = 9 + 5 = 14</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 要么是 <code>'0'</code>，要么是 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个标记至多左移一格且只能移动一次，标记之间不能重叠到同一下标。 $n\le 10^5$，需要线性决策。
>
> 从左到右看，一个标记要么留在原位，要么移到 $i-1$（若该格空且未被占用）。贪心应把标记移向更大的 $\textit{nums}$ 值，并保证左侧空位先被更左的标记使用。
>
> 仓库中该题尚无实现代码，思考止于「每个标记至多左移一格的贪心分配」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each mark moves left by at most one and only once, and two marks cannot share an index. $n\le 10^5$ forces a linear decision.
>
> Left to right, a mark either stays or shifts to $i-1$ when that cell is free. Greedy should send a mark toward the larger $\textit{nums}$ value while letting earlier marks claim earlier vacancies first.
>
> This directory has no implemented solution yet; the walkthrough stops at that at-most-one-left-shift assignment.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与标记串 s"]) --> A["线性扫描识别每个连续 1 极长区间段"]
    A --> B{"该段左侧是否存在可用空位 0?"}
    B -->|"是"| C["考虑左移前缀占领空位并舍弃段内最小负担"]
    B -->|"否"| D["保留该连续段原位置全部覆盖"]
    C --> E["累加本段最优覆盖总和"]
    D --> E
    E --> A
    A -->|"扫描完毕"| Z(["返回最大总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3952 Maximum Total Value of Covered Indices.js](./3952%20Maximum%20Total%20Value%20of%20Covered%20Indices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-value-of-covered-indices/description/
 */

/**
 * @param {number[]} nums
 * @param {string} s
 * @return {number}
 */
var maxTotal = function(nums, s) {
  const n = nums.length;
  let result = 0;
  let i = 0;
  while (i < n) {
    if (s[i] === '0') {
      i++;
      continue;
    }
    let mn = i > 0 ? nums[i - 1] : 0;
    result += mn;
    let j = i;
    while (j < n && s[j] === '1') {
      result += nums[j];
      if (nums[j] < mn) mn = nums[j];
      j++;
    }
    result -= mn;
    i = j;
  }
  return result;
};
```

### Go

> 源码：[3952 Maximum Total Value of Covered Indices.go](./3952%20Maximum%20Total%20Value%20of%20Covered%20Indices.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-value-of-covered-indices/description/

func maxTotal(nums []int, s string) int64 {
	n := len(nums)
	var result int64
	i := 0
	for i < n {
		if s[i] == '0' {
			i++
			continue
		}
		var mn int64
		if i > 0 {
			mn = int64(nums[i-1])
		}
		result += mn
		j := i
		for j < n && s[j] == '1' {
			v := int64(nums[j])
			result += v
			if v < mn {
				mn = v
			}
			j++
		}
		result -= mn
		i = j
	}
	return result
}
```

### Rust

> 源码：[3952 Maximum Total Value of Covered Indices.rs](./3952%20Maximum%20Total%20Value%20of%20Covered%20Indices.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-value-of-covered-indices/description/

impl Solution {
    pub fn max_total(nums: Vec<i32>, s: String) -> i64 {
        let bytes = s.as_bytes();
        let n = nums.len();
        let mut result = 0i64;
        let mut i = 0;
        while i < n {
            if bytes[i] == b'0' {
                i += 1;
                continue;
            }
            let mut mn = if i > 0 { nums[i - 1] as i64 } else { 0 };
            result += mn;
            let mut j = i;
            while j < n && bytes[j] == b'1' {
                let v = nums[j] as i64;
                result += v;
                mn = mn.min(v);
                j += 1;
            }
            result -= mn;
            i = j;
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3952](https://leetcode.cn/problems/maximum-total-value-of-covered-indices/description/) · [LeetCode #3952](https://leetcode.com/problems/maximum-total-value-of-covered-indices/description/)。
