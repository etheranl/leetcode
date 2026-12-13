# [1291. 顺次数 (Sequential Digits)](https://leetcode.cn/problems/sequential-digits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/sequential-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sequential-digits/description/) | 源码：[JavaScript](./1291%20Sequential%20Digits.js) · [Go](./1291%20Sequential%20Digits.go) · [Rust](./1291%20Sequential%20Digits.rs)

## 题目描述

<p>我们定义「顺次数」为：每一位上的数字都比前一位上的数字大 <code>1</code> 的整数。</p>

<p>请你返回由&nbsp;<code>[low, high]</code>&nbsp;范围内所有顺次数组成的 <strong>有序</strong> 列表（从小到大排序）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>low = 100, high = 300
<strong>输出：</strong>[123,234]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>low = 1000, high = 13000
<strong>输出：</strong>[1234,2345,3456,4567,5678,6789,12345]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>10 &lt;= low &lt;= high &lt;= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 顺序数字由连续递增数位组成，全体不超过 $1+2+\cdots+9$ 的子串，数量很少。 $\textit{low},\textit{high}$ 达 $10^9$，不宜按值扫描。枚举起点 $i$ 与终点 $j$，拼接 $i\ldots j$，落在区间内则收集，最后排序。

我们可以枚举数字的第一位 $i$，然后枚举数字的最后一位 $j$，那么这个数字就是 $i,i+1,\cdots,j$ 这 $j-i+1$ 个数字组成的。我们可以通过不断地将数字乘以 $10$ 并加上下一个数字 $j+1$ 来得到下一个数字，如果数字在 $[\textit{low}, \textit{high}]$ 的范围内，我们就将它加入答案中。

枚举结束后，我们将答案数组排序并返回即可。

时间复杂度近似 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Sequential digits are contiguous increasing digit runs; there are only the substrings of $123456789$. $\textit{low}$ and $\textit{high}$ reach $10^9$, so scanning values is wasteful. We enumerate start $i$ and end $j$, build $i\ldots j$, keep those in range, and sort.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入范围 [low, high]"]) --> A["外层枚举起始数字 i = 1..8"]
    A --> B["内层从 j = i+1..9 递推 x = x×10 + j"]
    B --> C{"low ≤ x ≤ high?"}
    C -->|"是"| D["将顺次数 x 加入结果列表 ans"]
    C -->|"否"| B
    D --> B
    B -->|"枚举结束"| E["对 ans 升序排序"]
    E --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1291 Sequential Digits.js](./1291%20Sequential%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sequential-digits/description/
 */

/**
 * @param {number} low
 * @param {number} high
 * @return {number[]}
 */
function sequentialDigits(low, high) {
    const ans = [];
    for(let i = 1; i < 9; ++i){
        let x = i;
        for(let j = i + 1; j < 10; ++j){
            x = x * 10 + j;
            if (x >= low && x <= high) {
                ans.push(x);
            }
        }
    }
    ans.sort((a, b)=>a - b);
    return ans;
}
```

### Go

> 源码：[1291 Sequential Digits.go](./1291%20Sequential%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/sequential-digits/description/

func sequentialDigits(low int, high int) (ans []int) {
	for i := 1; i < 9; i++ {
		x := i
		for j := i + 1; j < 10; j++ {
			x = x*10 + j
			if low <= x && x <= high {
				ans = append(ans, x)
			}
		}
	}
	sort.Ints(ans)
	return
}
```

### Rust

> 源码：[1291 Sequential Digits.rs](./1291%20Sequential%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/sequential-digits/description/

impl Solution {
    pub fn sequential_digits(low: i32, high: i32) -> Vec<i32> {
        static DATA: [i32; 36] = [
            12,
            23,
            34,
            45,
            56,
            67,
            78,
            89,
            123,
            234,
            345,
            456,
            567,
            678,
            789,
            1_234,
            2_345,
            3_456,
            4_567,
            5_678,
            6_789,
            12_345,
            23_456,
            34_567,
            45_678,
            56_789,
            123_456,
            234_567,
            345_678,
            456_789,
            1_234_567,
            2_345_678,
            3_456_789,
            12_345_678,
            23_456_789,
            123_456_789,
        ];

        let start = DATA.partition_point(|&value| (value.cast_unsigned()) < (low.cast_unsigned()));
        let length = DATA[start..].partition_point(|&value| (value.cast_unsigned()) <= (high.cast_unsigned()));

        DATA[start..start + length].to_vec()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1291](https://leetcode.cn/problems/sequential-digits/description/) · [LeetCode #1291](https://leetcode.com/problems/sequential-digits/description/)。
