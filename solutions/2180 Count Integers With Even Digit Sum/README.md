# [2180. 统计各位数字之和为偶数的整数个数 (Count Integers With Even Digit Sum)](https://leetcode.cn/problems/count-integers-with-even-digit-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/count-integers-with-even-digit-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-integers-with-even-digit-sum/description/) | 源码：[JavaScript](./2180%20Count%20Integers%20With%20Even%20Digit%20Sum.js) · [Go](./2180%20Count%20Integers%20With%20Even%20Digit%20Sum.go) · [Rust](./2180%20Count%20Integers%20With%20Even%20Digit%20Sum.rs)

## 题目描述

<p>给你一个正整数 <code>num</code> ，请你统计并返回 <strong>小于或等于</strong> <code>num</code> 且各位数字之和为 <strong>偶数</strong> 的正整数的数目。</p>

<p>正整数的 <strong>各位数字之和</strong> 是其所有位上的对应数字相加的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = 4
<strong>输出：</strong>2
<strong>解释：</strong>
只有 2 和 4 满足小于等于 4 且各位数字之和为偶数。    
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = 30
<strong>输出：</strong>14
<strong>解释：</strong>
只有 14 个整数满足小于等于 30 且各位数字之和为偶数，分别是： 
2、4、6、8、11、13、15、17、19、20、22、24、26 和 28 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 统计 $[1,\textit{num}]$ 中数位和为偶数的个数。 $\textit{num}\le 1000$，枚举每个数并求数位和即可。
>
> 对 $x$ 反复取模累加，偶则计数加一。
>
> 实现简单，复杂度带一个 $\log n$ 因子。

一种最简单直接的方法是枚举 $[1,..\textit{num}]$ 的所有整数 $x$，判断 $x$ 各位数字之和是否为偶数，是则答案加一。

时间复杂度 $O(n \log n)$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{num}$ 的值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count integers in $[1,\textit{num}]$ whose digits sum to an even number. $\textit{num}\le 1000$, so we may sum digits of every value.
>
> Repeatedly add $x\bmod 10$ and increment when the sum is even.
>
> The extra factor is the number of digits.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 num"]) --> A["初始化 ans = 0，枚举 i = 1 至 num"]
    A --> B["取 x = i，置数位和 s = 0"]
    B --> C{"x ≠ 0?"}
    C -->|"是"| D["s 累加 x mod 10，x = ⌊x / 10⌋"]
    D --> C
    C -->|"否"| E{"s mod 2 = 0?"}
    E -->|"是"| F["ans 加 1"]
    E -->|"否"| A
    F --> A
    A -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2180 Count Integers With Even Digit Sum.js](./2180%20Count%20Integers%20With%20Even%20Digit%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-integers-with-even-digit-sum/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function countEven(num) {
    let ans = 0;
    for(let i = 1; i <= num; ++i){
        let s = 0;
        for(let x = i; x; x = Math.floor(x / 10)){
            s += x % 10;
        }
        if (s % 2 == 0) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[2180 Count Integers With Even Digit Sum.go](./2180%20Count%20Integers%20With%20Even%20Digit%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/count-integers-with-even-digit-sum/description/

func countEven(num int) (ans int) {
	for i := 1; i <= num; i++ {
		s := 0
		for x := i; x > 0; x /= 10 {
			s += x % 10
		}
		if s%2 == 0 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2180 Count Integers With Even Digit Sum.rs](./2180%20Count%20Integers%20With%20Even%20Digit%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/count-integers-with-even-digit-sum/description/

impl Solution {
    fn sum_of_digits(mut x: u32) -> u32 {
        let mut result = 0;

        while x != 0 {
            result += x % 10;
            x /= 10;
        }

        result
    }

    pub fn count_even(num: i32) -> i32 {
        let num = num.cast_unsigned();
        let base_count = num / 10 * 5;
        let extra_count = u32::midpoint(num % 10, 2 - ((num ^ Self::sum_of_digits(num)) & 1));

        (base_count + extra_count - 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2180](https://leetcode.cn/problems/count-integers-with-even-digit-sum/description/) · [LeetCode #2180](https://leetcode.com/problems/count-integers-with-even-digit-sum/description/)。
