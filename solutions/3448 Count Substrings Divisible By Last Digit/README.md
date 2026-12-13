# [3448. 统计可以被最后一个数位整除的子字符串数目 (Count Substrings Divisible By Last Digit)](https://leetcode.cn/problems/count-substrings-divisible-by-last-digit/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-substrings-divisible-by-last-digit/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-substrings-divisible-by-last-digit/description/) | 源码：[JavaScript](./3448%20Count%20Substrings%20Divisible%20By%20Last%20Digit.js) · [Go](./3448%20Count%20Substrings%20Divisible%20By%20Last%20Digit.go) · [Rust](./3448%20Count%20Substrings%20Divisible%20By%20Last%20Digit.rs)

## 题目描述

<p>给你一个只包含数字的字符串&nbsp;<code>s</code>&nbsp;。</p>

<p>请你返回 <code>s</code>&nbsp;的最后一位 <strong>不是</strong>&nbsp;0 的子字符串中，可以被子字符串最后一位整除的数目。</p>

<p><strong>子字符串</strong> 是一个字符串里面一段连续 <strong>非空</strong>&nbsp;的字符序列。</p>

<p><b>注意：</b>子字符串可以有前导 0 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "12936"</span></p>

<p><span class="example-io"><b>输出：</b>11</span></p>

<p><b>解释：</b></p>

<p>子字符串&nbsp;<code>"29"</code>&nbsp;，<code>"129"</code>&nbsp;，<code>"293"</code> 和&nbsp;<code>"2936"</code>&nbsp;不能被它们的最后一位整除，总共有 15 个子字符串，所以答案是&nbsp;<code>15 - 4 = 11</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "5701283"</span></p>

<p><span class="example-io"><b>输出：</b>18</span></p>

<p><b>解释：</b></p>

<p>子字符串&nbsp;<code>"01"</code>&nbsp;，<code>"12"</code>&nbsp;，<code>"701"</code>&nbsp;，<code>"012"</code>&nbsp;，<code>"128"</code>&nbsp;，<code>"5701"</code>&nbsp;，<code>"7012"</code>&nbsp;，<code>"0128"</code>&nbsp;，<code>"57012"</code>&nbsp;，<code>"70128"</code>&nbsp;，<code>"570128"</code>&nbsp;和&nbsp;<code>"701283"</code>&nbsp;都可以被它们最后一位数字整除。除此以外，所有长度为 1 且不为 0 的子字符串也可以被它们的最后一位整除。有 6 个这样的子字符串，所以答案为&nbsp;<code>12 + 6 = 18</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "1010101010"</span></p>

<p><span class="example-io"><b>输出：</b>25</span></p>

<p><strong>解释：</strong></p>

<p>只有最后一位数字为 <code>'1'</code>&nbsp;的子字符串可以被它们的最后一位整除，总共有 25 个这样的字符串。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含数字。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子串看成十进制数，要能被其末位整除。 $n\le 10^5$，不能枚举全部子串再做大整数除法。
>
> 末位 $d\in[1,9]$。可整除等价于数值模 $d$ 为 $0$。从左到右维护「以当前为末位、模 $d$ 为 $r$ 的前缀个数」。
>
> 设前缀模为 $p$，则子串 $[l,i]$ 模 $d$ 为 $0$ 当且仅当 $p\equiv 10^{i-l+1}\cdot(\textit{prefix}_{l-1})\pmod d$。按末位分组做数位 DP / 前缀计数，遇到 $0$ 则该末位无贡献。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A substring, read as a decimal integer, must be divisible by its last digit. $n\le 10^5$ forbids testing every substring.
>
> The last digit $d$ lies in $[1,9]$. Divisibility is the value being $0$ modulo $d$. We keep counts of prefixes whose remainder is $r$ when the current digit is the last.
>
> If the prefix remainder is $p$, a start $l$ works when $p\equiv 10^{i-l+1}\cdot(\textit{prefix}_{l-1})\pmod d$. Grouping by the last digit yields a linear digit-DP / prefix count. A last digit $0$ contributes nothing.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s"]) --> A["按末位数字 d∈1..9 分类维护前缀余数状态"]
    A --> B{"遍历位置 i 的数位 d?"}
    B -->|"d∈1,2,5"| C["任意左端均可整除，累加 i+1"]
    B -->|"d∈3,6,9"| D["累加同模 3 或模 9 的历史前缀数"]
    B -->|"d∈4,7,8"| E["按模 d 状态转移计数并累加合法前缀"]
    C --> B
    D --> B
    E --> B
    B -->|"结束"| Z(["返回合法子串总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3448 Count Substrings Divisible By Last Digit.js](./3448%20Count%20Substrings%20Divisible%20By%20Last%20Digit.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-substrings-divisible-by-last-digit/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countSubstrings = function(s) {
    const n = s.length;
    let result = 0;

    // digits 1, 2, 5
    for (let i = 0; i < n; i++) {
        const d = s.charCodeAt(i) - 48;
        if (d === 1 || d === 2 || d === 5) {
            result += i + 1;
        }
    }

    // digits 3, 6
    const cnt3 = [1, 0, 0];
    let rem = 0;
    for (let i = 0; i < n; i++) {
        const d = s.charCodeAt(i) - 48;
        rem = (rem + d) % 3;
        if (d === 3 || d === 6) {
            result += cnt3[rem];
        }
        cnt3[rem]++;
    }

    // digit 9
    const cnt9 = new Int32Array(9);
    cnt9[0] = 1;
    rem = 0;
    for (let i = 0; i < n; i++) {
        const d = s.charCodeAt(i) - 48;
        rem = (rem + d) % 9;
        if (d === 9) {
            result += cnt9[rem];
        }
        cnt9[rem]++;
    }

    // digit 4
    for (let i = 0; i < n; i++) {
        if (s.charCodeAt(i) === 52) {
            result += 1;
            if (i >= 1 && ((s.charCodeAt(i - 1) - 48) * 10 + 4) % 4 === 0) {
                result += i;
            }
        }
    }

    // digit 8
    for (let i = 0; i < n; i++) {
        if (s.charCodeAt(i) === 56) {
            result += 1;
            if (i >= 1) {
                const v2 = (s.charCodeAt(i - 1) - 48) * 10 + 8;
                if (v2 % 8 === 0) result += 1;
                if (i >= 2 && ((s.charCodeAt(i - 2) - 48) * 100 + v2) % 8 === 0) {
                    result += i - 1;
                }
            }
        }
    }

    // digit 7
    const cnt7 = new Int32Array(7);
    let base = 1;
    rem = 0;
    for (let i = n - 1; i >= 0; i--) {
        const d = s.charCodeAt(i) - 48;
        rem = (rem + base * d) % 7;
        result += cnt7[rem];
        if (d === 7) {
            result += 1;
            cnt7[rem]++;
        }
        base = (base * 10) % 7;
    }

    return result;
};
```

### Go

> 源码：[3448 Count Substrings Divisible By Last Digit.go](./3448%20Count%20Substrings%20Divisible%20By%20Last%20Digit.go)

```go
// @desc see:https://leetcode.com/problems/count-substrings-divisible-by-last-digit/description/

func countSubstrings(s string) int64 {
	n := len(s)
	var result int64

	// digits 1, 2, 5
	for i := 0; i < n; i++ {
		d := int(s[i] - '0')
		if d == 1 || d == 2 || d == 5 {
			result += int64(i + 1)
		}
	}

	// digits 3, 6
	cnt3 := [3]int64{1, 0, 0}
	rem := 0
	for i := 0; i < n; i++ {
		d := int(s[i] - '0')
		rem = (rem + d) % 3
		if d == 3 || d == 6 {
			result += cnt3[rem]
		}
		cnt3[rem]++
	}

	// digit 9
	var cnt9 [9]int64
	cnt9[0] = 1
	rem = 0
	for i := 0; i < n; i++ {
		d := int(s[i] - '0')
		rem = (rem + d) % 9
		if d == 9 {
			result += cnt9[rem]
		}
		cnt9[rem]++
	}

	// digit 4
	for i := 0; i < n; i++ {
		if s[i] == '4' {
			result++
			if i >= 1 && (int(s[i-1]-'0')*10+4)%4 == 0 {
				result += int64(i)
			}
		}
	}

	// digit 8
	for i := 0; i < n; i++ {
		if s[i] == '8' {
			result++
			if i >= 1 {
				v2 := int(s[i-1]-'0')*10 + 8
				if v2%8 == 0 {
					result++
				}
				if i >= 2 && (int(s[i-2]-'0')*100+v2)%8 == 0 {
					result += int64(i - 1)
				}
			}
		}
	}

	// digit 7
	var cnt7 [7]int64
	base := 1
	rem = 0
	for i := n - 1; i >= 0; i-- {
		d := int(s[i] - '0')
		rem = (rem + base*d) % 7
		result += cnt7[rem]
		if d == 7 {
			result++
			cnt7[rem]++
		}
		base = (base * 10) % 7
	}

	return result
}
```

### Rust

> 源码：[3448 Count Substrings Divisible By Last Digit.rs](./3448%20Count%20Substrings%20Divisible%20By%20Last%20Digit.rs)

```rust
// @desc see:https://leetcode.com/problems/count-substrings-divisible-by-last-digit/description/

impl Solution {
    pub fn count_substrings(s: String) -> i64 {
        let b = s.as_bytes();
        let n = b.len();
        let mut result = 0i64;

        for (i, &ch) in b.iter().enumerate() {
            let d = ch - b'0';
            if d == 1 || d == 2 || d == 5 {
                result += (i + 1) as i64;
            }
        }

        let mut cnt3 = [1i64, 0, 0];
        let mut rem = 0usize;
        for &ch in b {
            let d = (ch - b'0') as usize;
            rem = (rem + d) % 3;
            if d == 3 || d == 6 {
                result += cnt3[rem];
            }
            cnt3[rem] += 1;
        }

        let mut cnt9 = [0i64; 9];
        cnt9[0] = 1;
        rem = 0;
        for &ch in b {
            let d = (ch - b'0') as usize;
            rem = (rem + d) % 9;
            if d == 9 {
                result += cnt9[rem];
            }
            cnt9[rem] += 1;
        }

        for i in 0..n {
            if b[i] == b'4' {
                result += 1;
                if i >= 1 && ((b[i - 1] - b'0') * 10 + 4) % 4 == 0 {
                    result += i as i64;
                }
            }
        }

        for i in 0..n {
            if b[i] == b'8' {
                result += 1;
                if i >= 1 {
                    let v2 = (b[i - 1] - b'0') as i32 * 10 + 8;
                    if v2 % 8 == 0 {
                        result += 1;
                    }
                    if i >= 2 && ((b[i - 2] - b'0') as i32 * 100 + v2) % 8 == 0 {
                        result += (i - 1) as i64;
                    }
                }
            }
        }

        let mut cnt7 = [0i64; 7];
        let mut base = 1usize;
        rem = 0;
        for &ch in b.iter().rev() {
            let d = (ch - b'0') as usize;
            rem = (rem + base * d) % 7;
            result += cnt7[rem];
            if d == 7 {
                result += 1;
                cnt7[rem] += 1;
            }
            base = (base * 10) % 7;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3448](https://leetcode.cn/problems/count-substrings-divisible-by-last-digit/description/) · [LeetCode #3448](https://leetcode.com/problems/count-substrings-divisible-by-last-digit/description/)。
