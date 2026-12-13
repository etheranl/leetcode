# [411. 最短独占单词缩写 (Minimum Unique Word Abbreviation) 🔒](https://leetcode.cn/problems/minimum-unique-word-abbreviation/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-unique-word-abbreviation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-unique-word-abbreviation/description/) | 源码：[JavaScript](./411%20Minimum%20Unique%20Word%20Abbreviation.js) · [Go](./411%20Minimum%20Unique%20Word%20Abbreviation.go) · [Rust](./411%20Minimum%20Unique%20Word%20Abbreviation.rs)

## 题目描述

<p>通过将任意数量的 <strong>不相邻</strong> 子字符串替换为它们的长度，可以完成对字符串的 <strong>缩写</strong> 。 例如，像 <code>"substitution"</code> 这样的字符串可以缩写为（但不限于）：</p>

<ul>
	<li><code>"s10n"</code> (<code>"s <strong>ubstitutio</strong> n"</code>)</li>
	<li><code>"sub4u4"</code> (<code>"sub <strong>stit</strong> u <strong>tion</strong>"</code>)</li>
	<li><code>"12"</code> (<code>"<strong>substitution</strong>"</code>)</li>
	<li><code>"su3i1u2on"</code> (<code>"su <strong>bst</strong> i <strong>t</strong> u <strong>ti</strong> on"</code>)</li>
	<li><code>"substitution"</code> (不替换子字符串)</li>
</ul>

<p>注意：<code>"s55n"</code> (<code>"s <strong>ubsti</strong> <strong>tutio</strong> n"</code>) 不是&nbsp;<code>"substitution"</code> 的有效缩写形式，因为它试图替换两个相邻的子字符串。</p>

<p>缩写的 <strong>长度</strong> 是未被替换的字母数加上被替换的字符串数。例如，缩写 <code>"s10n"</code> 的长度为 <code>3</code>（<code>2</code> 个字母 + <code>1</code> 个子字符串），而 <code>"su3i1u2on"</code> 的长度为 <code>9</code>（<code>6</code> 个字母 + <code>3</code> 子字符串）。</p>

<p>给你一个目标字符串 <code>target</code> 和一个字符串数组 <code>dictionary</code> 作为字典，为<em> </em><code>target</code> 找出并返回一个&nbsp;<strong>最短 </strong>长度的缩写字符串，同时这个缩写字符串 <strong>不是</strong> 字典&nbsp;<code>dictionary</code> 中其他字符串的缩写形式。如果有多个有效答案，可以返回其中任意一个。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>target = "apple", dictionary = ["blade"]
<strong>输出：</strong>"a4"
<strong>解释：</strong>"apple" 的最短缩写形式为 "5" ，但这也是 "blade" 的缩写形式之一。
下一组最短缩写是 "a4" 和 "4e" ，其中 "4e" 也是 "blade" 的缩写形式之一，而 "a4" 不是。
因此，返回 "a4" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>target = "apple", dictionary = ["blade","plain","amber"]
<strong>输出：</strong>"1p3"
<strong>解释：</strong>"5" 同时是 "apple" 和字典中所有单词的缩写形式。
"a4" 同时是 "apple" 和 "amber" 的缩写形式。
"4e" 同时是 "apple" 和 "blade" 的缩写形式。
"1p3"、"2p2" 和 "3l1" 是 "apple" 的下一组最短缩写形式。
因为它们不是字典中其他单词的缩写形式，返回其中任意一个都是正确的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>target.length == m</code></li>
	<li><code>dictionary.length == n</code></li>
	<li><code>1 &lt;= m &lt;= 21</code></li>
	<li><code>0 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= dictionary[i].length&nbsp;&lt;= 100</code></li>
	<li>如果 <code>n &gt; 0</code> ，那么 <code>log<sub>2</sub>(n) + m &lt;= 21</code></li>
	<li><code>target</code>&nbsp;和&nbsp;<code>dictionary[i]</code>&nbsp;仅包含小写字符</li>
	<li><code>dictionary</code>&nbsp;不包含 <code>target</code>。</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 仓库中该题的代码标签为空，尚无实现。题意是：在 $\textit{target}$ 的所有合法缩写中，找一个长度最短、且不会与字典里任何单词冲突的缩写。
>
> $m\le 21$，且 $\log_2 n+m\le 21$，说明可以按「保留哪些位置」枚举缩写。相邻被替换的片段必须合并计数，长度等于保留字母数加上替换段数。
>
> 冲突判定只需对与 $\textit{target}$ 等长的字典词进行：缩写在被替换位置上不约束字母，若某字典词在所有保留位上都相同，则该缩写不唯一。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> This problem's language tabs are empty in the repository; there is no implemented algorithm yet. We still need a shortest abbreviation of $\textit{target}$ that is not valid for any dictionary word.
>
> $m\le 21$ and $\log_2 n+m\le 21$ allow enumerating which positions to keep. Adjacent replaced spans merge into one number, and the length is the number of kept letters plus the number of replaced spans.
>
> Only dictionary words of the same length can conflict: an abbreviation is unique if no such word matches $\textit{target}$ on every kept position.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标串 target 与字典 dictionary"]) --> A["筛选出与 target 长度相同的字典词 validDict"]
    A --> B["枚举二进制保留掩码 mask 从 0 到 2^m - 1"]
    B --> C["根据 mask 计算对应缩写长度 len"]
    C --> D{"len 小于当前最优且不与 validDict 冲突?"}
    D -->|"是"| E["更新最短长度与最优掩码结果"]
    D -->|"否"| B
    E --> B
    B --> Z(["按最优掩码还原最短独占缩写并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[411 Minimum Unique Word Abbreviation.js](./411%20Minimum%20Unique%20Word%20Abbreviation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-unique-word-abbreviation/description/
 */

/**
 * @param {string} target
 * @param {string[]} dictionary
 * @return {string}
 */
var minAbbreviation = function(target, dictionary) {
  let minLength = target.length;
  let result = target;
  const validDict = dictionary.filter(word => word.length === target.length);

  for (let mask = 0; mask < (1 << target.length); mask++) {
    const abbr = getAbbr(target, mask);
    if (abbr.length <= minLength) {
      let isValid = true;
      for (const word of validDict) {
        if (conflicts(abbr, word)) {
          isValid = false;
          break;
        }
      }
      if (isValid) {
        if (abbr.length < minLength) {
          minLength = abbr.length;
          result = abbr;
        } else if (abbr.length === minLength && abbr < result) {
          result = abbr;
        }
      }
    }
  }

  return result;

  function getAbbr(str, mask) {
    let abbr = '';
    let count = 0;
    for (let i = 0; i < str.length; i++) {
      if (mask & (1 << i)) {
        if (count) {
          abbr += count;
          count = 0;
        }
        abbr += str[i];
      } else {
        count++;
      }
    }
    if (count) abbr += count;
    return abbr;
  }

  function conflicts(abbr, word) {
    let i = 0;
    let j = 0;
    while (i < abbr.length && j < word.length) {
      if (i < abbr.length && j < word.length && abbr[i] === word[j]) {
        i++;
        j++;
      } else if (i < abbr.length && /\d/.test(abbr[i])) {
        let num = 0;
        while (i < abbr.length && /\d/.test(abbr[i])) {
          num = num * 10 + Number(abbr[i++]);
        }
        j += num;
      } else {
        return false;
      }
    }
    return i === abbr.length && j === word.length;
  }
};
```

### Go

> 源码：[411 Minimum Unique Word Abbreviation.go](./411%20Minimum%20Unique%20Word%20Abbreviation.go)

```go
// @desc see:https://leetcode.com/problems/minimum-unique-word-abbreviation/description/

import (
	"strconv"
	"strings"
)

func minAbbreviation(target string, dictionary []string) string {
	n := len(target)
	minLength := n
	result := target

	var validDict []string
	for _, word := range dictionary {
		if len(word) == n {
			validDict = append(validDict, word)
		}
	}

	getAbbr := func(mask int) string {
		var b strings.Builder
		count := 0
		for i := 0; i < n; i++ {
			if mask&(1<<i) != 0 {
				if count > 0 {
					b.WriteString(strconv.Itoa(count))
					count = 0
				}
				b.WriteByte(target[i])
			} else {
				count++
			}
		}
		if count > 0 {
			b.WriteString(strconv.Itoa(count))
		}
		return b.String()
	}

	conflicts := func(abbr, word string) bool {
		i, j := 0, 0
		for i < len(abbr) && j < len(word) {
			if abbr[i] == word[j] {
				i++
				j++
			} else if abbr[i] >= '0' && abbr[i] <= '9' {
				num := 0
				for i < len(abbr) && abbr[i] >= '0' && abbr[i] <= '9' {
					num = num*10 + int(abbr[i]-'0')
					i++
				}
				j += num
			} else {
				return false
			}
		}
		return i == len(abbr) && j == len(word)
	}

	for mask := 0; mask < (1 << n); mask++ {
		abbr := getAbbr(mask)
		if len(abbr) <= minLength {
			isValid := true
			for _, word := range validDict {
				if conflicts(abbr, word) {
					isValid = false
					break
				}
			}
			if isValid {
				if len(abbr) < minLength {
					minLength = len(abbr)
					result = abbr
				} else if len(abbr) == minLength && abbr < result {
					result = abbr
				}
			}
		}
	}

	return result
}
```

### Rust

> 源码：[411 Minimum Unique Word Abbreviation.rs](./411%20Minimum%20Unique%20Word%20Abbreviation.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-unique-word-abbreviation/description/

impl Solution {
    pub fn min_abbreviation(target: String, dictionary: Vec<String>) -> String {
        let n = target.len();
        let target: Vec<char> = target.chars().collect();
        let dictionary: Vec<Vec<char>> = dictionary
            .into_iter()
            .filter(|s| s.len() == n)
            .map(|s| s.chars().collect())
            .collect();
        let mut mask: u32 = 0;
        let mut res: u32 = !0;
        Self::dfs(0, &mut mask, &mut res, &target, &dictionary, n);
        Self::abbreviate(&target, res, n)
    }

    fn dfs(
        start: usize,
        mask: &mut u32,
        res: &mut u32,
        target: &[char],
        dictionary: &[Vec<char>],
        n: usize,
    ) {
        if start == n {
            for word in dictionary.iter() {
                if Self::conflict(target, word, *mask, n) {
                    return;
                }
            }
            if Self::length(*mask, n) < Self::length(*res, n) {
                *res = *mask;
            }
        } else {
            Self::dfs(start + 1, mask, res, target, dictionary, n);
            *mask |= 1 << start;
            Self::dfs(start + 1, mask, res, target, dictionary, n);
            *mask &= !(1 << start);
        }
    }

    fn conflict(target: &[char], word: &[char], mask: u32, n: usize) -> bool {
        (0..n).all(|i| mask & 1 << i == 0 || target[i] == word[i])
    }

    fn abbreviate(target: &[char], mask: u32, n: usize) -> String {
        let mut i = 0;
        let mut res = "".to_string();
        while i < n {
            if mask & 1 << i == 0 {
                let mut size = 1;
                while i + 1 < n && mask & 1 << (i + 1) == 0 {
                    size += 1;
                    i += 1;
                }
                res.push_str(&size.to_string());
            } else {
                res.push(target[i]);
            }
            i += 1;
        }
        res
    }

    fn length(mask: u32, n: usize) -> usize {
        let mut i = 0;
        let mut res = 0;
        while i < n {
            if mask & 1 << i == 0 {
                while i + 1 < n && mask & 1 << (i + 1) == 0 {
                    i += 1;
                }
            }
            res += 1;
            i += 1;
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #411](https://leetcode.cn/problems/minimum-unique-word-abbreviation/description/) · [LeetCode #411](https://leetcode.com/problems/minimum-unique-word-abbreviation/description/)。
