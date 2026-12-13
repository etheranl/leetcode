# [2894. 分类求和并作差 (Divisible and Non-divisible Sums Difference)](https://leetcode.cn/problems/divisible-and-non-divisible-sums-difference/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/divisible-and-non-divisible-sums-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/description/) | 源码：[JavaScript](./2894%20Divisible%20and%20Non-divisible%20Sums%20Difference.js) · [Go](./2894%20Divisible%20and%20Non-divisible%20Sums%20Difference.go) · [Rust](./2894%20Divisible%20and%20Non-divisible%20Sums%20Difference.rs)

## 题目描述

<p>给你两个正整数 <code>n</code> 和 <code>m</code> 。</p>

<p>现定义两个整数 <code>num1</code> 和 <code>num2</code> ，如下所示：</p>

<ul>
	<li><code>num1</code>：范围 <code>[1, n]</code> 内所有 <strong>无法被 </strong><code>m</code><strong> 整除</strong> 的整数之和。</li>
	<li><code>num2</code>：范围 <code>[1, n]</code> 内所有 <strong>能够被 </strong><code>m</code><strong> 整除</strong> 的整数之和。</li>
</ul>

<p>返回整数 <code>num1 - num2</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 10, m = 3
<strong>输出：</strong>19
<strong>解释：</strong>在这个示例中：
- 范围 [1, 10] 内无法被 3 整除的整数为 [1,2,4,5,7,8,10] ，num1 = 这些整数之和 = 37 。
- 范围 [1, 10] 内能够被 3 整除的整数为 [3,6,9] ，num2 = 这些整数之和 = 18 。
返回 37 - 18 = 19 作为答案。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 5, m = 6
<strong>输出：</strong>15
<strong>解释：</strong>在这个示例中：
- 范围 [1, 5] 内无法被 6 整除的整数为 [1,2,3,4,5] ，num1 = 这些整数之和 =  15 。
- 范围 [1, 5] 内能够被 6 整除的整数为 [] ，num2 = 这些整数之和 = 0 。
返回 15 - 0 = 15 作为答案。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 5, m = 1
<strong>输出：</strong>-15
<strong>解释：</strong>在这个示例中：
- 范围 [1, 5] 内无法被 1 整除的整数为 [] ，num1 = 这些整数之和 = 0 。 
- 范围 [1, 5] 内能够被 1 整除的整数为 [1,2,3,4,5] ，num2 = 这些整数之和 = 15 。
返回 0 - 15 = -15 作为答案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, m &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n$ 不大，遍历 $[1,n]$：能被 $m$ 整除则从答案中减去，否则加上，即 $\textit{num}_1-\textit{num}_2$。

我们遍历区间 $[1, n]$ 中的每一个数，如果它能被 $m$ 整除，那么答案就减去这个数，否则答案就加上这个数。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是题目给定的整数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n$ is small enough to scan $[1,n]$: subtract a multiple of $m$ and add every other integer, which is exactly $\textit{num}_1-\textit{num}_2$.

We traverse every number in the range $[1, n]$. If it is divisible by $m$, we subtract it from the answer. Otherwise, we add it to the answer.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n 与 m"]) --> A["初始化 ans=0, i=1"]
    A --> B{"i ≤ n?"}
    B -->|"否"| Z(["返回差值 ans"])
    B -->|"是"| C{"i % m == 0?"}
    C -->|"是"| D["ans -= i"]
    C -->|"否"| E["ans += i"]
    D --> F["i 加 1 继续循环"]
    E --> F
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2894 Divisible and Non-divisible Sums Difference.js](./2894%20Divisible%20and%20Non-divisible%20Sums%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
function differenceOfSums(n, m) {
    let ans = 0;
    for(let i = 1; i <= n; ++i){
        ans += i % m ? i : -i;
    }
    return ans;
}
```

### Go

> 源码：[2894 Divisible and Non-divisible Sums Difference.go](./2894%20Divisible%20and%20Non-divisible%20Sums%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/description/

func differenceOfSums(n int, m int) (ans int) {
	for i := 1; i <= n; i++ {
		if i%m == 0 {
			ans -= i
		} else {
			ans += i
		}
	}
	return
}
```

### Rust

> 源码：[2894 Divisible and Non-divisible Sums Difference.rs](./2894%20Divisible%20and%20Non-divisible%20Sums%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/description/

impl Solution {
    pub fn difference_of_sums(n: i32, m: i32) -> i32 {
        let mut ans = 0;
        for i in 1..=n {
            if i % m != 0 {
                ans += i;
            } else {
                ans -= i;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2894](https://leetcode.cn/problems/divisible-and-non-divisible-sums-difference/description/) · [LeetCode #2894](https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/description/)。
