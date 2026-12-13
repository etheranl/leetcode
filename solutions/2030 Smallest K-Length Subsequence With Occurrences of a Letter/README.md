# [2030. 含特定字母的最小子序列 (Smallest K-Length Subsequence With Occurrences of a Letter)](https://leetcode.cn/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`字符串`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/description/) | 源码：[JavaScript](./2030%20Smallest%20K-Length%20Subsequence%20With%20Occurrences%20of%20a%20Letter.js) · [Go](./2030%20Smallest%20K-Length%20Subsequence%20With%20Occurrences%20of%20a%20Letter.go) · [Rust](./2030%20Smallest%20K-Length%20Subsequence%20With%20Occurrences%20of%20a%20Letter.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，一个整数 <code>k</code> ，一个字母 <code>letter</code> 以及另一个整数 <code>repetition</code> 。</p>

<p>返回 <code>s</code> 中长度为 <code>k</code> 且 <strong>字典序最小</strong> 的子序列，该子序列同时应满足字母 <code>letter</code> 出现<strong> 至少</strong> <code>repetition</code> 次。生成的测试用例满足 <code>letter</code> 在 <code>s</code> 中出现 <strong>至少</strong> <code>repetition</code> 次。</p>

<p><strong>子序列</strong> 是由原字符串删除一些（或不删除）字符且不改变剩余字符顺序得到的剩余字符串。</p>

<p>字符串 <code>a</code> 字典序比字符串 <code>b</code> 小的定义为：在 <code>a</code> 和 <code>b</code> 出现不同字符的第一个位置上，字符串 <code>a</code> 的字符在字母表中的顺序早于字符串 <code>b</code>&nbsp;的字符。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "leet", k = 3, letter = "e", repetition = 1
<strong>输出：</strong>"eet"
<strong>解释：</strong>存在 4 个长度为 3 ，且满足字母 'e' 出现至少 1 次的子序列：
- "lee"（"<em><strong>lee</strong></em>t"）
- "let"（"<em><strong>le</strong></em>e<em><strong>t</strong></em>"）
- "let"（"<em><strong>l</strong></em>e<em><strong>et</strong></em>"）
- "eet"（"l<em><strong>eet</strong></em>"）
其中字典序最小的子序列是 "eet" 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="example-2" src="./images/smallest-k-length-subsequence.png" style="width: 339px; height: 67px;" /></p>

<pre>
<strong>输入：</strong>s = "leetcode", k = 4, letter = "e", repetition = 2
<strong>输出：</strong>"ecde"
<strong>解释：</strong>"ecde" 是长度为 4 且满足字母 "e" 出现至少 2 次的字典序最小的子序列。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "bb", k = 2, letter = "b", repetition = 2
<strong>输出：</strong>"bb"
<strong>解释：</strong>"bb" 是唯一一个长度为 2 且满足字母 "b" 出现至少 2 次的子序列。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= repetition &lt;= k &lt;= s.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>s</code> 由小写英文字母组成</li>
	<li><code>letter</code> 是一个小写英文字母，在 <code>s</code>&nbsp;中至少出现 <code>repetition</code> 次</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n \le 5 \times 10^4$，枚举长度为 $k$ 的子序列不可行。字典序最小通常用单调栈删更大的前缀字符，但本题还要求长度恰为 $k$，且 $\textit{letter}$ 至少出现 $\textit{repetition}$ 次。
>
> 出栈时须同时保证：剩余字符够填满 $k$ 位，以及栈中与后缀里的 $\textit{letter}$ 仍能凑满 $\textit{repetition}$。为此维护后缀中 $\textit{letter}$ 的个数，以及栈内已选个数。
>
> 从左到右贪心弹出，最后取栈中前 $k$ 个字符。题面代码栏为空，思考按这一单调栈约束书写。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> With $n \le 5 \times 10^4$, enumerating $k$-length subsequences is impossible. A monotone stack yields the lexicographically smallest subsequence, but we must keep length $k$ and at least $\textit{repetition}$ copies of $\textit{letter}$.
>
> A pop is legal only if leftover characters can still fill $k$ slots and the chosen plus remaining $\textit{letter}$s still meet $\textit{repetition}$. Track suffix letter counts and the stack count.
>
> Scan left to right, then read the first $k$ stack characters. The code tabs are empty; the reasoning follows this constrained stack.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s, k, letter, repetition"]) --> A["统计 letter 总数，初始化单调栈 stack"]
    A --> B["遍历字符 c，更新剩余未扫描字符数与剩余 letter 数"]
    B --> C{"栈非空且栈顶大于 c，删去后长度和 letter 数仍达标?"}
    C -->|"是"| D["弹出栈顶元素并更新栈内 letter 计数"]
    D --> C
    C -->|"否"| E{"栈长小于 k 且（c 为 letter 或空位够留给剩余必选 letter）?"}
    E -->|"是"| F["将 c 压栈并更新栈内 letter 计数"]
    E -->|"否"| B
    F --> B
    B -->|"遍历结束"| Z(["将单调栈中字符拼成结果返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2030 Smallest K-Length Subsequence With Occurrences of a Letter.js](./2030%20Smallest%20K-Length%20Subsequence%20With%20Occurrences%20of%20a%20Letter.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @param {character} letter
 * @param {number} repetition
 * @return {string}
 */
var smallestSubsequence = function(s, k, letter, repetition) {
  const n = s.length;
  let letterTotal = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] === letter) letterTotal++;
  }

  const stack = [];
  let stackLetterCount = 0;
  let remainingCount = letterTotal;

  for (let i = 0; i < n; i++) {
    const char = s[i];

    if (char === letter) {
      remainingCount--;
    }

    while (
      stack.length > 0 && stack[stack.length - 1] > char && stack.length - 1 + (n - i) >= k
      && (stack[stack.length - 1] !== letter || stackLetterCount + remainingCount > repetition)
    ) {
      if (stack[stack.length - 1] === letter) {
        stackLetterCount--;
      }
      stack.pop();
    }

    if (stack.length < k) {
      if (char === letter) {
        stackLetterCount++;
      }

      const neededLetters = repetition - stackLetterCount;
      const remainingPositions = k - stack.length - 1;
      if (char === letter || remainingPositions >= neededLetters) {
        stack.push(char);
      }
    }
  }

  if (stackLetterCount < repetition) {
    let missingLetters = repetition - stackLetterCount;
    const result = [...stack];

    for (let i = k - 1; i >= 0 && missingLetters > 0; i--) {
      if (result[i] !== letter) {
        result[i] = letter;
        missingLetters--;
      }
    }

    return result.join('');
  }

  return stack.join('');
};
```

### Go

> 源码：[2030 Smallest K-Length Subsequence With Occurrences of a Letter.go](./2030%20Smallest%20K-Length%20Subsequence%20With%20Occurrences%20of%20a%20Letter.go)

```go
// @desc see:https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/description/

func smallestSubsequence(s string, k int, letter byte, repetition int) string {
	n := len(s)
	letterTotal := 0
	for i := 0; i < n; i++ {
		if s[i] == letter {
			letterTotal++
		}
	}

	stack := make([]byte, 0, k)
	stackLetterCount := 0
	remainingCount := letterTotal

	for i := 0; i < n; i++ {
		ch := s[i]
		if ch == letter {
			remainingCount--
		}

		for len(stack) > 0 && stack[len(stack)-1] > ch && len(stack)-1+(n-i) >= k &&
			(stack[len(stack)-1] != letter || stackLetterCount+remainingCount > repetition) {
			if stack[len(stack)-1] == letter {
				stackLetterCount--
			}
			stack = stack[:len(stack)-1]
		}

		if len(stack) < k {
			if ch == letter {
				stackLetterCount++
			}
			neededLetters := repetition - stackLetterCount
			remainingPositions := k - len(stack) - 1
			if ch == letter || remainingPositions >= neededLetters {
				stack = append(stack, ch)
			}
		}
	}

	if stackLetterCount < repetition {
		missingLetters := repetition - stackLetterCount
		for i := len(stack) - 1; i >= 0 && missingLetters > 0; i-- {
			if stack[i] != letter {
				stack[i] = letter
				missingLetters--
			}
		}
	}

	return string(stack)
}
```

### Rust

> 源码：[2030 Smallest K-Length Subsequence With Occurrences of a Letter.rs](./2030%20Smallest%20K-Length%20Subsequence%20With%20Occurrences%20of%20a%20Letter.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/description/

impl Solution {
    pub fn smallest_subsequence(s: String, k: i32, letter: char, repetition: i32) -> String {
        let s = s.into_bytes();
        let mut n = s.len() as u16;
        let mut k = k as u16;
        let letter = letter as u8;
        let mut repetition = repetition as u16;
        let mut remaining_letters = s.iter().fold(0, |count, &c| count + u16::from(c == letter));
        let mut stack = Vec::with_capacity(usize::from(k));

        for c in s {
            if c == letter {
                while let Some(&top) = stack.last() {
                    if c < top && k < n {
                        stack.pop();
                        k += 1;
                    } else {
                        break;
                    }
                }

                remaining_letters -= 1;

                if k != 0 {
                    stack.push(c);
                    k -= 1;
                    repetition = repetition.wrapping_sub(1);
                }
            } else {
                if c < letter {
                    while let Some(&top) = stack.last() {
                        if c < top && k < n {
                            if top == letter {
                                if repetition == remaining_letters {
                                    break;
                                }

                                repetition = repetition.wrapping_add(1);
                            }

                            stack.pop();
                            k += 1;
                        } else {
                            break;
                        }
                    }
                } else {
                    while let Some(&top) = stack.last() {
                        if c < top && k < n {
                            stack.pop();
                            k += 1;
                        } else {
                            break;
                        }
                    }
                }

                if k != 0 && repetition != k {
                    stack.push(c);
                    k -= 1;
                }
            }

            n -= 1;
        }

        String::from_utf8(stack).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2030](https://leetcode.cn/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/description/) · [LeetCode #2030](https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/description/)。
