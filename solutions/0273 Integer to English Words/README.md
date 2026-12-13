# [273. 整数转换英文表示 (Integer to English Words)](https://leetcode.cn/problems/integer-to-english-words/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`递归`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/integer-to-english-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/integer-to-english-words/description/) | 源码：[JavaScript](./273%20Integer%20to%20English%20Words.js) · [Go](./273%20Integer%20to%20English%20Words.go) · [Rust](./273%20Integer%20to%20English%20Words.rs)

## 题目描述

<p>将非负整数 <code>num</code> 转换为其对应的英文表示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = 123
<strong>输出：</strong>"One Hundred Twenty Three"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = 12345
<strong>输出：</strong>"Twelve Thousand Three Hundred Forty Five"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>num = 1234567
<strong>输出：</strong>"One Million Two Hundred Thirty Four Thousand Five Hundred Sixty Seven"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= num &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 英文读法按千分位分组：Billion、Million、Thousand。每组至多三位数，可用二十以内、整十与 Hundred 拼出。
>
> $0$ 单独返回 Zero；从高到低取每组非零块，调用 $\textit{transfer}$ 后再接单位。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> English names group by thousands: Billion, Million, Thousand. Each block has at most three digits and is built from the teens table, the tens table, and Hundred.
>
> $0$ is Zero. From high to low, convert each nonempty block with $\textit{transfer}$ and append the scale word.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 num"]) --> A{"num 等于 0 ?"}
    A -->|"是"| B(["直接返回 'Zero'"])
    A -->|"否"| C["按十亿、百万、千、个四组每三位拆分 num"]
    C --> D["对每个非零三位块调用三位转换函数"]
    D --> E["组合百位、整十与二十以内词汇并附量级单位"]
    E --> Z(["拼接非空段落并清理首尾空格返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[273 Integer to English Words.js](./273%20Integer%20to%20English%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/integer-to-english-words/description/
 */

/**
 * @param {number} num
 * @return {string}
 */
var numberToWords = function (num) {
  if (num === 0) return 'Zero';
  const below20 = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const units = ['', 'Thousand', 'Million', 'Billion'];
  const chunk = (n) => {
    const words = [];
    if (n >= 100) {
      words.push(below20[Math.floor(n / 100)], 'Hundred');
      n %= 100;
    }
    if (n >= 20) {
      words.push(tens[Math.floor(n / 10)]);
      n %= 10;
    }
    if (n > 0) words.push(below20[n]);
    return words;
  };
  const parts = [];
  for (let i = 0; num > 0; i++, num = Math.floor(num / 1000)) {
    const rest = num % 1000;
    if (rest === 0) continue;
    parts.unshift(...chunk(rest), ...(units[i] ? [units[i]] : []));
  }
  return parts.join(' ');
};
```

### Go

> 源码：[273 Integer to English Words.go](./273%20Integer%20to%20English%20Words.go)

```go
// @desc see:https://leetcode.com/problems/integer-to-english-words/description/

func numberToWords(num int) string {
	if num == 0 {
		return "Zero"
	}

	lt20 := []string{
		"", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight",
		"Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
		"Sixteen", "Seventeen", "Eighteen", "Nineteen",
	}
	tens := []string{
		"", "Ten", "Twenty", "Thirty", "Forty", "Fifty",
		"Sixty", "Seventy", "Eighty", "Ninety",
	}
	thousands := []string{"Billion", "Million", "Thousand", ""}

	var transfer func(int) string
	transfer = func(num int) string {
		if num == 0 {
			return ""
		}
		if num < 20 {
			return lt20[num]
		}
		if num < 100 {
			if num%10 == 0 {
				return tens[num/10]
			}
			return tens[num/10] + " " + transfer(num%10)
		}
		if num%100 == 0 {
			return lt20[num/100] + " Hundred"
		}
		return lt20[num/100] + " Hundred " + transfer(num%100)
	}

	res := ""
	for i, j := 1000000000, 0; i > 0; i, j = i/1000, j+1 {
		cur := num / i
		if cur == 0 {
			continue
		}
		if res != "" {
			res += " "
		}
		res += transfer(cur)
		if thousands[j] != "" {
			res += " " + thousands[j]
		}
		num %= i
	}
	return res
}
```

### Rust

> 源码：[273 Integer to English Words.rs](./273%20Integer%20to%20English%20Words.rs)

```rust
// @desc see:https://leetcode.com/problems/integer-to-english-words/description/

impl Solution {
    fn less_than_thousand(num: i32, result: &mut String) {
        const SINGLES: [&str; 19] = [
            "One",
            "Two",
            "Three",
            "Four",
            "Five",
            "Six",
            "Seven",
            "Eight",
            "Nine",
            "Ten",
            "Eleven",
            "Twelve",
            "Thirteen",
            "Fourteen",
            "Fifteen",
            "Sixteen",
            "Seventeen",
            "Eighteen",
            "Nineteen",
        ];

        const TENS: [&str; 8] = [
            "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety",
        ];

        match num {
            1..=19 => result.push_str(SINGLES[(num - 1) as usize]),
            20..=99 => {
                result.push_str(TENS[(num / 10 - 2) as usize]);

                let remainder = num % 10;

                if remainder != 0 {
                    result.push(' ');
                    Self::less_than_thousand(remainder, result);
                }
            }
            _ => {
                Self::less_than_thousand(num / 100, result);

                result.push_str(" Hundred");

                let remainder = num % 100;

                if remainder != 0 {
                    result.push(' ');
                    Self::less_than_thousand(remainder, result);
                }
            }
        }
    }

    pub fn number_to_words(num: i32) -> String {
        let mut result = String::new();

        if num == 0 {
            result.push_str("Zero");
        } else {
            let mut num = num;

            for (name, base) in [("Billion", 1_000_000_000), ("Million", 1_000_000), ("Thousand", 1_000)] {
                if num >= base {
                    Self::less_than_thousand(num / base, &mut result);
                    result.push(' ');
                    result.push_str(name);

                    num %= base;

                    if num == 0 {
                        return result;
                    }

                    result.push(' ');
                }
            }

            Self::less_than_thousand(num, &mut result);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #273](https://leetcode.cn/problems/integer-to-english-words/description/) · [LeetCode #273](https://leetcode.com/problems/integer-to-english-words/description/)。
