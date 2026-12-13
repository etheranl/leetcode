# [415. 字符串相加 (Add Strings)](https://leetcode.cn/problems/add-strings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/add-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-strings/description/) | 源码：[JavaScript](./415%20Add%20Strings.js) · [Go](./415%20Add%20Strings.go) · [Rust](./415%20Add%20Strings.rs)

## 题目描述

<p>给定两个字符串形式的非负整数&nbsp;<code>num1</code> 和<code>num2</code>&nbsp;，计算它们的和并同样以字符串形式返回。</p>

<p>你不能使用任何內建的用于处理大整数的库（比如 <code>BigInteger</code>），&nbsp;也不能直接将输入的字符串转换为整数形式。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num1 = "11", num2 = "123"
<strong>输出：</strong>"134"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num1 = "456", num2 = "77"
<strong>输出：</strong>"533"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>num1 = "0", num2 = "0"
<strong>输出：</strong>"0"
</pre>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num1.length, num2.length &lt;= 10<sup>4</sup></code></li>
	<li><code>num1</code> 和<code>num2</code> 都只包含数字&nbsp;<code>0-9</code></li>
	<li><code>num1</code> 和<code>num2</code> 都不包含任何前导零</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 大整数以字符串给出，不能先转成整型。加法从低位开始，与竖式相同。
>
> 双指针从尾部取数字，连同进位求和，个位写入缓冲区、十位作为新进位。某一串耗尽则当 $0$，直到两串与进位都结束，最后反转。
>
> 从低位处理才能正确传播进位；结果先逆序收集，避免反复在头部插入。

我们用两个指针 $i$ 和 $j$ 分别指向两个字符串的末尾，从末尾开始逐位相加。每次取出对应位的数字 $a$ 和 $b$，计算它们的和 $a + b + c$，其中 $c$ 表示上一次相加的进位，最后将 $a + b + c$ 的个位数添加到追加到答案字符串的末尾，然后将 $a + b + c$ 的十位数作为进位 $c$ 的值，循环此过程直至两个字符串的指针都已经指向了字符串的开头并且进位 $c$ 的值为 $0$。

最后将答案字符串反转并返回即可。

时间复杂度 $O(\max(m, n))$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是两个字符串的长度。

以下代码还实现了字符串相减，参考 `subStrings(num1, num2)` 函数。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> The addends are decimal strings and may not fit in a machine integer. Addition still starts at the least significant digit.
>
> Two pointers walk from the ends, add the digits plus carry, store the units digit, and keep the tens as the new carry. A missing digit is $0$. Reverse the buffer at the end.
>
> Low digits first propagate carry correctly; appending then reversing avoids inserts at the front.

We use two pointers $i$ and $j$ to point to the end of the two strings respectively, and start adding bit by bit from the end. Each time we take out the corresponding digits $a$ and $b$, calculate their sum $a + b + c$, where $c$ represents the carry from the last addition. Finally, we append the units digit of $a + b + c$ to the end of the answer string, and then take the tens digit of $a + b + c$ as the value of the carry $c$, and loop this process until the pointers of both strings have pointed to the beginning of the string and the value of the carry $c$ is $0$.

Finally, reverse the answer string and return it.

The time complexity is $O(\max(m, n))$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the two strings respectively.

The following code also implements string subtraction, refer to the `subStrings(num1, num2)` function.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 num1 与 num2"]) --> A["设末尾指针 i, j 与进位 carry = 0"]
    A --> B{"i ≥ 0 或 j ≥ 0 或 carry 大于 0?"}
    B -->|"是"| C["取两串当前位数字（越界补 0）与 carry 求和"]
    C --> D["将 sum % 10 写入缓冲，更新 carry = sum / 10"]
    D --> E["指针 i, j 分别左移继续循环"]
    E --> B
    B -->|"否"| Z(["反转缓冲数组并拼接为字符串返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[415 Add Strings.js](./415%20Add%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/add-strings/description/
 */

/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var addStrings = function (num1, num2) {
  let i = num1.length - 1, j = num2.length - 1, carry = 0;
  const digits = [];
  while (i >= 0 || j >= 0 || carry) {
    const sum = (i >= 0 ? num1.charCodeAt(i--) - 48 : 0) + (j >= 0 ? num2.charCodeAt(j--) - 48 : 0) + carry;
    digits.push(sum % 10);
    carry = Math.floor(sum / 10);
  }
  return digits.reverse().join('');
};
```

### Go

> 源码：[415 Add Strings.go](./415%20Add%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/add-strings/description/

func addStrings(num1 string, num2 string) string {
	i, j := len(num1)-1, len(num2)-1
	ans := []byte{}
	for c := 0; i >= 0 || j >= 0 || c > 0; i, j = i-1, j-1 {
		if i >= 0 {
			c += int(num1[i] - '0')
		}
		if j >= 0 {
			c += int(num2[j] - '0')
		}
		ans = append(ans, byte(c%10+'0'))
		c /= 10
	}
	for i, j := 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return string(ans)
}

func subStrings(num1 string, num2 string) string {
	m, n := len(num1), len(num2)
	neg := m < n || (m == n && num1 < num2)
	if neg {
		num1, num2 = num2, num1
	}
	i, j := len(num1)-1, len(num2)-1
	ans := []byte{}
	for c := 0; i >= 0; i, j = i-1, j-1 {
		c = int(num1[i]-'0') - c
		if j >= 0 {
			c -= int(num2[j] - '0')
		}
		ans = append(ans, byte((c+10)%10+'0'))
		if c < 0 {
			c = 1
		} else {
			c = 0
		}
	}
	for len(ans) > 1 && ans[len(ans)-1] == '0' {
		ans = ans[:len(ans)-1]
	}
	if neg {
		ans = append(ans, '-')
	}
	for i, j := 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return string(ans)
}
```

### Rust

> 源码：[415 Add Strings.rs](./415%20Add%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/add-strings/description/

impl Solution {
    pub fn add_strings(num1: String, num2: String) -> String {
        let mut res = vec![];
        let s1 = num1.as_bytes();
        let s2 = num2.as_bytes();
        let (mut i, mut j) = (s1.len(), s2.len());
        let mut is_over = false;
        while i != 0 || j != 0 || is_over {
            let mut sum = if is_over { 1 } else { 0 };
            if i != 0 {
                sum += (s1[i - 1] - b'0') as i32;
                i -= 1;
            }
            if j != 0 {
                sum += (s2[j - 1] - b'0') as i32;
                j -= 1;
            }
            is_over = sum >= 10;
            res.push((sum % 10).to_string());
        }
        res.into_iter().rev().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #415](https://leetcode.cn/problems/add-strings/description/) · [LeetCode #415](https://leetcode.com/problems/add-strings/description/)。
