# [504. 七进制数 (Base 7)](https://leetcode.cn/problems/base-7/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/base-7/description/) · [LeetCode 英文题面](https://leetcode.com/problems/base-7/description/) | 源码：[JavaScript](./504%20Base%207.js) · [Go](./504%20Base%207.go) · [Rust](./504%20Base%207.rs)

## 题目描述

<p>给定一个整数 <code>num</code>，将其转化为 <strong>7 进制</strong>，并以字符串形式输出。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> num = 100
<strong>输出:</strong> "202"
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> num = -7
<strong>输出:</strong> "-10"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-10<sup>7</sup>&nbsp;&lt;= num &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 七进制转换就是反复除 $7$ 取余。负数可先转绝对值再补符号； $0$ 单独返回。余数序列是低位在前，拼接前需要反转。
>
> 除法次数与位数成正比，位数为 $O(\log |\textit{num}|)$，远小于任何更重的字符串模拟。

我们不妨假设 $\textit{num}$ 大于等于 $0$，那么，如果 $\textit{num}$ 等于 $0$，只需要返回 $0$ 即可。否则，我们将 $\textit{num}$ 模 $7$ 的结果保存起来，最后逆序拼接成字符串即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是 $\textit{num}$ 的绝对值大小。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Base-7 conversion is repeated division by $7$. Handle $0$ directly and convert the absolute value of a negative number, then restore the sign. Remainders come out least-significant first, so reverse before joining.
>
> The loop runs once per digit, which is $O(\log |\textit{num}|)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 num"]) --> A{"num 是否为 0?"}
    A -->|"是"| Z(["直接返回字符串 0"])
    A -->|"否"| B["记录正负号并取 x = |num|"]
    B --> C["循环取余 x % 7 存入数组并更新 x = floor(x / 7)"]
    C --> D{"x 大于 0?"}
    D -->|"是"| C
    D -->|"否"| E["逆序拼接余数字符并按需补负号返回"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[504 Base 7.js](./504%20Base%207.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/base-7/description/
 */

/**
 * @param {number} num
 * @return {string}
 */
var convertToBase7 = function (num) {
  return num.toString(7);
};
```

### Go

> 源码：[504 Base 7.go](./504%20Base%207.go)

```go
// @desc see:https://leetcode.com/problems/base-7/description/

func convertToBase7(num int) string {
	if num == 0 {
		return "0"
	}
	if num < 0 {
		return "-" + convertToBase7(-num)
	}
	ans := []byte{}
	for num != 0 {
		ans = append([]byte{'0' + byte(num%7)}, ans...)
		num /= 7
	}
	return string(ans)
}
```

### Rust

> 源码：[504 Base 7.rs](./504%20Base%207.rs)

```rust
// @desc see:https://leetcode.com/problems/base-7/description/

impl Solution {
    pub fn convert_to_base7(mut num: i32) -> String {
        if num == 0 {
            return String::from("0");
        }
        let mut res = String::new();
        let is_minus = num < 0;
        if is_minus {
            num = -num;
        }
        while num != 0 {
            res.push_str((num % 7).to_string().as_str());
            num /= 7;
        }
        if is_minus {
            res.push('-');
        }
        res.chars().rev().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #504](https://leetcode.cn/problems/base-7/description/) · [LeetCode #504](https://leetcode.com/problems/base-7/description/)。
