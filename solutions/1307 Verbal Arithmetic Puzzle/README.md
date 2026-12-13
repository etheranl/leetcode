# [1307. 口算难题 (Verbal Arithmetic Puzzle)](https://leetcode.cn/problems/verbal-arithmetic-puzzle/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/verbal-arithmetic-puzzle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/verbal-arithmetic-puzzle/description/) | 源码：[JavaScript](./1307%20Verbal%20Arithmetic%20Puzzle.js) · [Go](./1307%20Verbal%20Arithmetic%20Puzzle.go) · [Rust](./1307%20Verbal%20Arithmetic%20Puzzle.rs)

## 题目描述

<p>给你一个方程，左边用&nbsp;<code>words</code>&nbsp;表示，右边用&nbsp;<code>result</code> 表示。</p>

<p>你需要根据以下规则检查方程是否可解：</p>

<ul>
	<li>每个字符都会被解码成一位数字（0 - 9）。</li>
	<li>每对不同的字符必须映射到不同的数字。</li>
	<li>每个 <code>words[i]</code> 和 <code>result</code>&nbsp;都会被解码成一个没有前导零的数字。</li>
	<li>左侧数字之和（<code>words</code>）等于右侧数字（<code>result</code>）。&nbsp;</li>
</ul>

<p>如果方程可解，返回&nbsp;<code>True</code>，否则返回&nbsp;<code>False</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["SEND","MORE"], result = "MONEY"
<strong>输出：</strong>true
<strong>解释：</strong>映射 'S'-&gt; 9, 'E'-&gt;5, 'N'-&gt;6, 'D'-&gt;7, 'M'-&gt;1, 'O'-&gt;0, 'R'-&gt;8, 'Y'-&gt;'2'
所以 "SEND" + "MORE" = "MONEY" ,  9567 + 1085 = 10652</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["SIX","SEVEN","SEVEN"], result = "TWENTY"
<strong>输出：</strong>true
<strong>解释：</strong>映射 'S'-&gt; 6, 'I'-&gt;5, 'X'-&gt;0, 'E'-&gt;8, 'V'-&gt;7, 'N'-&gt;2, 'T'-&gt;1, 'W'-&gt;'3', 'Y'-&gt;4
所以 "SIX" + "SEVEN" + "SEVEN" = "TWENTY" ,  650 + 68782 + 68782 = 138214
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = ["LEET","CODE"], result = "POINT"
<strong>输出：</strong>false
<strong>解释：</strong>不存在任何可能的映射满足该方程，因此我们返回 false。
请注意，两个不同的字符不能映射到同一个数字。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= words.length &lt;= 5</code></li>
	<li><code>1 &lt;= words[i].length,&nbsp;results.length&nbsp;&lt;= 7</code></li>
	<li><code>words[i], result</code>&nbsp;只含有大写英文字母</li>
	<li>表达式中使用的不同字符数最大为&nbsp;10</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 将字母映射到互异数字，使竖式成立，且前导零不合法。不同字母至多 $10$ 个，穷举全部排列再验算整式，排列数为 $10!$ 量级，再乘上每次验算的位数，偏紧。
>
> 按列从低位向高位处理，可以把进位作为约束提前剪枝：当前列各加数位减去结果位，加上旧进位后，个位必须为 $0$ 才能进入下一列。已有映射则直接代入；尚未映射则枚举空闲数字，并禁止多位数字的前导零。全部列处理完时进位应为 $0$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Letters must map to distinct digits so the cryptarithm holds, with no leading zeros. At most $10$ distinct letters means $10!$ assignments if we permute first and only then evaluate the whole equation.
>
> Processing columns from low to high prunes with the carry: after adding the addend digits, subtracting the result digit, and applying the old carry, the units digit must be $0$ before we move on. A known mapping is reused; a free letter tries unused digits, forbidding a leading zero on a multi-digit word. When every column is done the leftover carry must be $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入加数数组 words 与结果 result"]) --> A["记录首字母集合禁填 0, 按列从低位搜索"]
    A --> B{"当前行字符已有数字映射?"}
    B -->|"是"| C["直接代入该数字继续向下搜"]
    B -->|"否"| D["枚举空闲数字, 排除前导零约束"]
    C --> E{"处理完一列时, 列和取模 10 等于 0?"}
    D --> E
    E -->|"否"| F["剪枝回溯尝试其他数字"]
    E -->|"是"| G(["携进位进入下一列, 末列进位为 0 则成功"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1307 Verbal Arithmetic Puzzle.js](./1307%20Verbal%20Arithmetic%20Puzzle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/verbal-arithmetic-puzzle/description/
 */

/**
 * @param {string[]} words
 * @param {string} result
 * @return {boolean}
 */
var isSolvable = function(words, result) {
  const charToDigit = new Map();
  const usedDigits = new Set();
  const leadingChars = new Set();

  if (words.some(word => word.length > result.length)) return false;

  words.forEach(word => {
    if (word.length > 1) leadingChars.add(word[0]);
  });
  if (result.length > 1) leadingChars.add(result[0]);

  return solve(0, 0, 0);

  function solve(pos, wordIdx, carry) {
    if (pos >= result.length) return carry === 0;

    if (wordIdx <= words.length - 1) {
      const word = words[wordIdx];
      if (pos >= word.length) return solve(pos, wordIdx + 1, carry);

      const char = word[word.length - 1 - pos];
      if (charToDigit.has(char)) return solve(pos, wordIdx + 1, carry + charToDigit.get(char));

      for (let digit = leadingChars.has(char) ? 1 : 0; digit <= 9; digit++) {
        if (usedDigits.has(digit)) continue;
        usedDigits.add(digit);
        charToDigit.set(char, digit);
        if (solve(pos, wordIdx + 1, carry + digit)) return true;
        usedDigits.delete(digit);
        charToDigit.delete(char);
      }
      return false;
    }

    const sumDigit = carry % 10;
    const resultChar = result[result.length - 1 - pos];

    if (!charToDigit.has(resultChar)) {
      if (usedDigits.has(sumDigit) || (pos === result.length - 1 && sumDigit === 0)) return false;
      charToDigit.set(resultChar, sumDigit);
      usedDigits.add(sumDigit);
      const success = solve(pos + 1, 0, (carry - sumDigit) / 10);
      charToDigit.delete(resultChar);
      usedDigits.delete(sumDigit);
      return success;
    }

    return charToDigit.get(resultChar) === sumDigit && solve(pos + 1, 0, (carry - sumDigit) / 10);
  }
};
```

### Go

> 源码：[1307 Verbal Arithmetic Puzzle.go](./1307%20Verbal%20Arithmetic%20Puzzle.go)

```go
// @desc see:https://leetcode.com/problems/verbal-arithmetic-puzzle/description/

func isSolvable(words []string, result string) bool {
	words = append(words, result)
	totalRows := len(words)
	totalCols := 0
	for _, w := range words {
		if len(w) > totalCols {
			totalCols = len(w)
		}
	}
	letToDig := map[byte]int{}
	digToLet := [10]byte{}
	for i := range digToLet {
		digToLet[i] = '-'
	}
	var isAnyMapping func(row, col, bal int) bool
	isAnyMapping = func(row, col, bal int) bool {
		if col == totalCols {
			return bal == 0
		}
		if row == totalRows {
			return bal%10 == 0 && isAnyMapping(0, col+1, bal/10)
		}
		w := words[row]
		if col >= len(w) {
			return isAnyMapping(row+1, col, bal)
		}
		letter := w[len(w)-1-col]
		sign := 1
		if row == totalRows-1 {
			sign = -1
		}
		if d, ok := letToDig[letter]; ok && (d != 0 || (d == 0 && len(w) == 1) || col != len(w)-1) {
			return isAnyMapping(row+1, col, bal+sign*d)
		}
		for i := 0; i < 10; i++ {
			if digToLet[i] == '-' && (i != 0 || (i == 0 && len(w) == 1) || col != len(w)-1) {
				digToLet[i] = letter
				letToDig[letter] = i
				if isAnyMapping(row+1, col, bal+sign*letToDig[letter]) {
					return true
				}
				digToLet[i] = '-'
				delete(letToDig, letter)
			}
		}
		return false
	}
	return isAnyMapping(0, 0, 0)
}
```

### Rust

> 源码：[1307 Verbal Arithmetic Puzzle.rs](./1307%20Verbal%20Arithmetic%20Puzzle.rs)

```rust
// @desc see:https://leetcode.com/problems/verbal-arithmetic-puzzle/description/

#[derive(Default)]
struct Ids {
    ids: [usize; 26],
    length: usize,
}

impl Ids {
    fn get(&mut self, c: u8) -> usize {
        let id = &mut self.ids[usize::from(c) - usize::from(b'A')];

        if *id == 0 {
            self.length += 1;
            *id = self.length;
        }

        *id - 1
    }
}

struct Context {
    factors: [i32; 10],
    not_zero: u16,
    required: usize,
}

impl Solution {
    fn permutations(context: &Context, used: u16, used_count: usize, sum: i32) -> bool {
        if used_count < context.required {
            let mut available = used ^ ((1 << 10) - 1);

            if context.not_zero & (1 << used_count) != 0 {
                available &= !1;
            }

            let factor = context.factors[used_count];

            while available != 0 {
                let digit = available.trailing_zeros();

                if Self::permutations(
                    context,
                    used | (1 << digit),
                    used_count + 1,
                    sum + factor * (digit as i32),
                ) {
                    return true;
                }

                available &= available - 1;
            }

            false
        } else {
            sum == 0
        }
    }

    pub fn is_solvable(words: Vec<String>, result: String) -> bool {
        let mut not_zero = 0;
        let mut factors = [0; 10];
        let mut ids = Ids::default();

        // Process `words`.

        for word in words {
            if let [first, _, ..] = *word.as_bytes() {
                not_zero |= 1 << ids.get(first);
            }

            let mut base = 1;

            for c in word.bytes().rev() {
                factors[ids.get(c)] += base;
                base *= 10;
            }
        }

        // Process `result`.

        if let [first, _, ..] = *result.as_bytes() {
            not_zero |= 1 << ids.get(first);
        }

        let mut base = 1;

        for c in result.bytes().rev() {
            factors[ids.get(c)] -= base;
            base *= 10;
        }

        drop(result);

        // Search all permutations.

        Self::permutations(
            &Context {
                factors,
                not_zero,
                required: ids.length,
            },
            0,
            0,
            0,
        )
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1307](https://leetcode.cn/problems/verbal-arithmetic-puzzle/description/) · [LeetCode #1307](https://leetcode.com/problems/verbal-arithmetic-puzzle/description/)。
