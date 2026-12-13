# [306. 累加数 (Additive Number)](https://leetcode.cn/problems/additive-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/additive-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/additive-number/description/) | 源码：[JavaScript](./306%20Additive%20Number.js) · [Go](./306%20Additive%20Number.go) · [Rust](./306%20Additive%20Number.rs)

## 题目描述

<p><strong>累加数</strong> 是一个字符串，组成它的数字可以形成累加序列。</p>

<p>一个有效的 <strong>累加序列</strong> 必须<strong> 至少 </strong>包含 3 个数。除了最开始的两个数以外，序列中的每个后续数字必须是它之前两个数字之和。</p>

<p>给你一个只包含数字&nbsp;<code>'0'-'9'</code>&nbsp;的字符串，编写一个算法来判断给定输入是否是 <strong>累加数</strong> 。如果是，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p><strong>说明：</strong>累加序列里的数，除数字 0 之外，<strong>不会</strong> 以 0 开头，所以不会出现&nbsp;<code>1, 2, 03</code> 或者&nbsp;<code>1, 02, 3</code>&nbsp;的情况。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong><code>"112358"</code>
<strong>输出：</strong>true 
<strong>解释：</strong>累加序列为: <code>1, 1, 2, 3, 5, 8 </code>。1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入<code>：</code></strong><code>"199100199"</code>
<strong>输出：</strong>true 
<strong>解释：</strong>累加序列为: <code>1, 99, 100, 199。</code>1 + 99 = 100, 99 + 100 = 199</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num.length &lt;= 35</code></li>
	<li><code>num</code> 仅由数字（<code>0</code> - <code>9</code>）组成</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你计划如何处理由过大的整数输入导致的溢出?</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 累加数由至少三个数拼接而成，且从第三项起每项等于前两项之和。数字串长度有限，前两个加数的划分一旦确定，其后序列便被唯一决定。
>
> 枚举前两个数的结束位置，跳过含前导零的划分，再递归验证剩余前缀是否恰为二者之和。若某次切分匹配，则滚动到下一对继续；串耗尽则成立。长度约束使枚举规模可接受。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An additive number concatenates at least three numbers, each after the second being the sum of the previous two. Once the first two addends are fixed, the rest of the string is determined.
>
> Enumerate the split points of the first two numbers, skip leading zeros, and recursively check that each remaining prefix equals their sum. On a match, roll the pair forward; success means the string is consumed. The length bound keeps the enumeration feasible.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 num"]) --> A["双重枚举前两数切分点 i, j (跳过多位数前导零)"]
    A --> B["取前两数 a, b, 设 start = j"]
    B --> C{"start 小于 num.length?"}
    C -->|"否"| D(["成功匹配至末尾, 返回 true"])
    C -->|"是"| E["计算 sum = str(a + b), 检查 num 是否从 start 匹配"]
    E --> F{"匹配成功?"}
    F -->|"是"| G["滚动更新 a = b, b = a + b, start += sum.length"]
    F -->|"否"| A
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[306 Additive Number.js](./306%20Additive%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/additive-number/description/
 */

/**
 * @param {string} num
 * @return {boolean}
 */
var isAdditiveNumber = function (num) {
  const n = num.length;
  const valid = (a, b, start) => {
    while (start < n) {
      const sum = (a + b).toString();
      if (!num.startsWith(sum, start)) return false;
      start += sum.length;
      [a, b] = [b, a + b];
    }
    return true;
  };
  for (let i = 1; i <= n >> 1; i++) {
    if (num[0] === '0' && i > 1) break;
    for (let j = i + 1; n - j >= Math.max(i, j - i); j++) {
      if (num[i] === '0' && j - i > 1) break;
      if (valid(BigInt(num.slice(0, i)), BigInt(num.slice(i, j)), j)) return true;
    }
  }
  return false;
};
```

### Go

> 源码：[306 Additive Number.go](./306%20Additive%20Number.go)

```go
// @desc see:https://leetcode.com/problems/additive-number/description/

func isAdditiveNumber(num string) bool {
	n := len(num)
	var dfs func(a, b int64, num string) bool
	dfs = func(a, b int64, num string) bool {
		if num == "" {
			return true
		}
		if a+b > 0 && num[0] == '0' {
			return false
		}
		for i := 1; i < min(len(num)+1, 19); i++ {
			c, _ := strconv.ParseInt(num[:i], 10, 64)
			if a+b == c {
				if dfs(b, c, num[i:]) {
					return true
				}
			}
		}
		return false
	}
	for i := 1; i < min(n-1, 19); i++ {
		for j := i + 1; j < min(n, i+19); j++ {
			if i > 1 && num[0] == '0' {
				break
			}
			if j-i > 1 && num[i] == '0' {
				continue
			}
			a, _ := strconv.ParseInt(num[:i], 10, 64)
			b, _ := strconv.ParseInt(num[i:j], 10, 64)
			if dfs(a, b, num[j:]) {
				return true
			}
		}
	}
	return false
}
```

### Rust

> 源码：[306 Additive Number.rs](./306%20Additive%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/additive-number/description/

use std::cmp::Ordering;

impl Solution {
    fn starts_with(first_digit: u8, s: &[u8], head: u64) -> Option<&[u8]> {
        if first_digit == 0 {
            (head == 0).then_some(s)
        } else {
            let mut num = u64::from(first_digit);
            let mut iter = s.iter();
            let mut i = 0;

            loop {
                match num.cmp(&head) {
                    Ordering::Less => {
                        if let Some(&digit) = iter.next() {
                            num = num * 10 + u64::from(digit);
                            i += 1;
                        } else {
                            break;
                        }
                    }
                    Ordering::Equal => return Some(&s[i..]),
                    Ordering::Greater => break,
                }
            }

            None
        }
    }

    fn is_additive(mut first: u64, mut second: u64, mut s: &[u8]) -> bool {
        while let Some((&digit, rest)) = s.split_first() {
            let third = first + second;

            if let Some(next) = Self::starts_with(digit, rest, third) {
                first = second;
                second = third;
                s = next;
            } else {
                return false;
            }
        }

        true
    }

    fn enumerate_head(s: &[u8], mut i: usize, mut f: impl FnMut(usize, u64) -> bool) -> bool {
        let (&first, s) = s.split_first().unwrap();
        let mut num = u64::from(first);

        if f(i, num) {
            return true;
        }

        if first != 0 {
            for &digit in s {
                i += 1;
                num = num * 10 + u64::from(digit);

                if f(i, num) {
                    return true;
                }
            }
        }

        false
    }

    pub fn is_additive_number(num: String) -> bool {
        if num.len() < 3 {
            false
        } else {
            let mut num = num.into_bytes();

            for digit in &mut num {
                *digit -= b'0';
            }

            let length = num.len();

            Self::enumerate_head(&num[..(length - 1) / 2], 1, |i, first| {
                let max_length_2 = if length < i * 3 {
                    length - i * 2
                } else {
                    (length - i) / 2
                };

                Self::enumerate_head(&num[i..i + max_length_2], i + 1, |j, second| {
                    Self::is_additive(first, second, &num[j..])
                })
            })
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #306](https://leetcode.cn/problems/additive-number/description/) · [LeetCode #306](https://leetcode.com/problems/additive-number/description/)。
