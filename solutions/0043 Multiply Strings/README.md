# [43. 字符串相乘 (Multiply Strings)](https://leetcode.cn/problems/multiply-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/multiply-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/multiply-strings/description/) | 源码：[JavaScript](./43%20Multiply%20Strings.js) · [Go](./43%20Multiply%20Strings.go) · [Rust](./43%20Multiply%20Strings.rs)

## 题目描述

<p>给定两个以字符串形式表示的非负整数&nbsp;<code>num1</code>&nbsp;和&nbsp;<code>num2</code>，返回&nbsp;<code>num1</code>&nbsp;和&nbsp;<code>num2</code>&nbsp;的乘积，它们的乘积也表示为字符串形式。</p>

<p><strong>注意：</strong>不能使用任何内置的 BigInteger 库或直接将输入转换为整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> num1 = "2", num2 = "3"
<strong>输出:</strong> "6"</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> num1 = "123", num2 = "456"
<strong>输出:</strong> "56088"</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num1.length, num2.length &lt;= 200</code></li>
	<li><code>num1</code>&nbsp;和 <code>num2</code>&nbsp;只能由数字组成。</li>
	<li><code>num1</code>&nbsp;和 <code>num2</code>&nbsp;都不包含任何前导零，除了数字0本身。</li>
</ul>

## 解题思路（中文）

### 方法一：数学乘法模拟

> **思考**
>
> 题目不允许将输入直接转为整数，也不允许使用内置大整数库。两串长度可达 $200$，普通整型无法容纳乘积。
>
> 竖式乘法给出位置关系： $\textit{num1}$ 的第 $i$ 位与 $\textit{num2}$ 的第 $j$ 位之积只贡献到固定的数位，各位的进位可以在全部累加之后再统一处理。
>
> 乘积长度至多为 $m+n$。我们可以申请长度为 $m+n$ 的数组作为草稿纸，按位累加后再从低位向高位进位，最后去掉可能的前导零。

假设 $\textit{num1}$ 和 $\textit{num2}$ 的长度分别为 $m$ 和 $n$，则它们的乘积的长度最多为 $m + n$。

证明如下：

- 如果 $\textit{num1}$ 和 $\textit{num2}$ 都取最小值，那么它们的乘积为 ${10}^{m - 1} \times {10}^{n - 1} = {10}^{m + n - 2}$，长度为 $m + n - 1$。
- 如果 $\textit{num1}$ 和 $\textit{num2}$ 都取最大值，那么它们的乘积为 $({10}^m - 1) \times ({10}^n - 1) = {10}^{m + n} - {10}^m - {10}^n + 1$，长度为 $m + n$。

因此，我们可以申请一个长度为 $m + n$ 的数组，用于存储乘积的每一位。

从低位到高位，依次计算乘积的每一位，最后将数组转换为字符串即可。

注意判断最高位是否为 $0$，如果是，则去掉。

时间复杂度 $O(mn)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别为 $\textit{num1}$ 和 $\textit{num2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulating Mathematical Multiplication

> **Thinking**
>
> The first idea is convert both strings to integers and multiply. Lengths go to $200$, so native integers overflow; the problem also forbids converting directly.
>
> The bottleneck is big-integer multiplication. Grade-school arithmetic says the product of digit $i$ and digit $j$ contributes to a fixed place; carries can wait.
>
> The product is at most $m+n$ digits, so an array of that length is the scratch paper: accumulate, then carry. That is cheaper than a full bigint library.

Assume the lengths of $\textit{num1}$ and $\textit{num2}$ are $m$ and $n$ respectively, then the length of their product can be at most $m + n$.

The proof is as follows:

- If $\textit{num1}$ and $\textit{num2}$ both take the minimum value, then their product is ${10}^{m - 1} \times {10}^{n - 1} = {10}^{m + n - 2}$, with a length of $m + n - 1$.
- If $\textit{num1}$ and $\textit{num2}$ both take the maximum value, then their product is $({10}^m - 1) \times ({10}^n - 1) = {10}^{m + n} - {10}^m - {10}^n + 1$, with a length of $m + n$.

Therefore, we can apply for an array of length $m + n$ to store each digit of the product.

From the least significant digit to the most significant digit, we calculate each digit of the product in turn, and finally convert the array into a string.

Note to check whether the most significant digit is $0$, if it is, remove it.

The time complexity is $O(mn)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the lengths of $\textit{num1}$ and $\textit{num2}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 num1, num2"]) --> A{"任一字符串为 '0'?"}
    A -->|"是"| B(["直接返回 '0'"])
    A -->|"否"| C["初始化长度为 m+n 的草稿数组 digits"]
    C --> D["双层逆序枚举 i, j 累加乘积到 digits[i+j+1]"]
    D --> E["向高位 digits[i+j] 处理进位"]
    E --> F["去除前导零并转为字符串"]
    F --> Z(["返回乘积字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[43 Multiply Strings.js](./43%20Multiply%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/multiply-strings/description/
 */

/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var multiply = function (num1, num2) {
  if (num1 === '0' || num2 === '0') return '0';
  const digits = new Array(num1.length + num2.length).fill(0);
  for (let i = num1.length - 1; i >= 0; i--) {
    for (let j = num2.length - 1; j >= 0; j--) {
      const sum = (num1.charCodeAt(i) - 48) * (num2.charCodeAt(j) - 48) + digits[i + j + 1];
      digits[i + j + 1] = sum % 10;
      digits[i + j] += Math.floor(sum / 10);
    }
  }
  return digits.join('').replace(/^0+/, '');
};
```

### Go

> 源码：[43 Multiply Strings.go](./43%20Multiply%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/multiply-strings/description/

func multiply(num1 string, num2 string) string {
	if num1 == "0" || num2 == "0" {
		return "0"
	}
	m, n := len(num1), len(num2)
	arr := make([]int, m+n)
	for i := m - 1; i >= 0; i-- {
		a := int(num1[i] - '0')
		for j := n - 1; j >= 0; j-- {
			b := int(num2[j] - '0')
			arr[i+j+1] += a * b
		}
	}
	for i := len(arr) - 1; i > 0; i-- {
		arr[i-1] += arr[i] / 10
		arr[i] %= 10
	}
	i := 0
	if arr[0] == 0 {
		i = 1
	}
	ans := []byte{}
	for ; i < len(arr); i++ {
		ans = append(ans, byte('0'+arr[i]))
	}
	return string(ans)
}
```

### Rust

> 源码：[43 Multiply Strings.rs](./43%20Multiply%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/multiply-strings/description/

impl Solution {
    pub fn multiply(num1: String, num2: String) -> String {
        if num1 == "0" || num2 == "0" {
            return String::from("0");
        }
        let (num1, num2) = (num1.as_bytes(), num2.as_bytes());
        let (n, m) = (num1.len(), num2.len());
        let mut res = vec![];
        for i in 0..n {
            let a = num1[n - i - 1] - b'0';
            let mut sum = 0;
            let mut j = 0;
            while j < m || sum != 0 {
                if i + j == res.len() {
                    res.push(0);
                }
                let b = if j < m { num2[m - 1 - j] - b'0' } else { 0 };
                sum += a * b + res[i + j];
                res[i + j] = sum % 10;
                sum /= 10;
                j += 1;
            }
        }
        res.into_iter()
            .rev()
            .map(|v| char::from(v + b'0'))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #43](https://leetcode.cn/problems/multiply-strings/description/) · [LeetCode #43](https://leetcode.com/problems/multiply-strings/description/)。
