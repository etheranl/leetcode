# [2443. 反转之后的数字和 (Sum of Number and Its Reverse)](https://leetcode.cn/problems/sum-of-number-and-its-reverse/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-number-and-its-reverse/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-number-and-its-reverse/description/) | 源码：[JavaScript](./2443%20Sum%20of%20Number%20and%20Its%20Reverse.js) · [Go](./2443%20Sum%20of%20Number%20and%20Its%20Reverse.go) · [Rust](./2443%20Sum%20of%20Number%20and%20Its%20Reverse.rs)

## 题目描述

<p>给定一个&nbsp;<strong>非负&nbsp;</strong>整数 <code>num</code>，如果 <code>num</code> 可以表示为某个&nbsp;<strong>非负&nbsp;</strong>整数与其反转后的整数之和，则返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">num = 443</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>172 + 271 = 443，其中 271 是 172 反转后的整数。因此，返回 true。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">num = 63</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>63 无法表示为某个非负整数与其反转后的整数之和。因此，返回 false。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">num = 181</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>140 + 041 = 181，其中 041 表示 41，即 140 反转后的整数。反转后的数字可以包含前导零。因此，返回 true。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= num &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> $\textit{num} \le 10^5$，在 $[0,\textit{num}]$ 上枚举 $k$ 并检查 $k+\textit{reverse}(k)$ 是否等于 $\textit{num}$。枚举量可接受，按字符串反转即可。

在 $[0,.., \textit{num}]$ 范围内枚举 $k$，判断 $k + \textit{reverse}(k)$ 是否等于 $\textit{num}$ 即可。

时间复杂度 $O(n \log n)$。其中 $n$ 为 $\textit{num}$ 的大小。

## Solution Explanation (English)

### Solution 1: Brute Force Enumeration

> **Thinking**
>
> With $\textit{num}\le 10^5$, try every $k\in[0,\textit{num}]$ and test $k+\textit{reverse}(k)=\textit{num}$. The range is small enough; reverse via the decimal string.

Enumerate $k$ in the range $[0,.., \textit{num}]$, and check whether $k + \textit{reverse}(k)$ equals $\textit{num}$.

The time complexity is $O(n \log n)$, where $n$ is the size of $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 num"]) --> A["从 i = 0 到 num 逐一枚举候选数 i"]
    A --> B["将 i 按十进制数位反转得到整数 rev"]
    B --> C{"i + rev 是否等于 num?"}
    C -->|"是"| D(["存在合法数，直接返回 true"])
    C -->|"否"| E{"i 是否已枚举至 num?"}
    E -->|"否"| A
    E -->|"是"| Z(["所有候选均不满足，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2443 Sum of Number and Its Reverse.js](./2443%20Sum%20of%20Number%20and%20Its%20Reverse.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-number-and-its-reverse/description/
 */

/**
 * @param {number} num
 * @return {boolean}
 */
function sumOfNumberAndReverse(num) {
    for(let i = 0; i <= num; i++){
        if (i + Number([
            ...i + ''
        ].reverse().join('')) === num) {
            return true;
        }
    }
    return false;
}
```

### Go

> 源码：[2443 Sum of Number and Its Reverse.go](./2443%20Sum%20of%20Number%20and%20Its%20Reverse.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-number-and-its-reverse/description/

func sumOfNumberAndReverse(num int) bool {
	for x := 0; x <= num; x++ {
		k, y := x, 0
		for k > 0 {
			y = y*10 + k%10
			k /= 10
		}
		if x+y == num {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[2443 Sum of Number and Its Reverse.rs](./2443%20Sum%20of%20Number%20and%20Its%20Reverse.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-number-and-its-reverse/description/

impl Solution {
    pub fn sum_of_number_and_reverse(num: i32) -> bool {
        for i in 0..=num {
            if i + ({
                let mut t = i;
                let mut j = 0;
                while t > 0 {
                    j = j * 10 + (t % 10);
                    t /= 10;
                }
                j
            }) == num
            {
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
- 题目来源：[力扣中文 #2443](https://leetcode.cn/problems/sum-of-number-and-its-reverse/description/) · [LeetCode #2443](https://leetcode.com/problems/sum-of-number-and-its-reverse/description/)。
