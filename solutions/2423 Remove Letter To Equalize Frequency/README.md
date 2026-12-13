# [2423. 删除字符使频率相同 (Remove Letter To Equalize Frequency)](https://leetcode.cn/problems/remove-letter-to-equalize-frequency/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-letter-to-equalize-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-letter-to-equalize-frequency/description/) | 源码：[JavaScript](./2423%20Remove%20Letter%20To%20Equalize%20Frequency.js) · [Go](./2423%20Remove%20Letter%20To%20Equalize%20Frequency.go) · [Rust](./2423%20Remove%20Letter%20To%20Equalize%20Frequency.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>word</code>&nbsp;，字符串只包含小写英文字母。你需要选择 <strong>一个</strong>&nbsp;下标并 <strong>删除</strong>&nbsp;下标处的字符，使得 <code>word</code>&nbsp;中剩余每个字母出现 <strong>频率</strong>&nbsp;相同。</p>

<p>如果删除一个字母后，<code>word</code>&nbsp;中剩余所有字母的出现频率都相同，那么返回 <code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>字母&nbsp;<code>x</code>&nbsp;的 <strong>频率</strong><strong>&nbsp;</strong>是这个字母在字符串中出现的次数。</li>
	<li>你 <strong>必须</strong>&nbsp;恰好删除一个字母，不能一个字母都不删除。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>word = "abcc"
<b>输出：</b>true
<b>解释：</b>选择下标 3 并删除该字母：word 变成 "abc" 且每个字母出现频率都为 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>word = "aazz"
<b>输出：</b>false
<b>解释：</b>我们必须删除一个字母，所以要么 "a" 的频率变为 1 且 "z" 的频率为 2 ，要么两个字母频率反过来。所以不可能让剩余所有字母出现频率相同。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= word.length &lt;= 100</code></li>
	<li><code>word</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> $|\textit{word}| \le 100$，删除哪一个字符可以枚举。频次是否「全部相同」只取决于 $26$ 个计数，不必每次重扫字符串。
>
> 先统计各字母次数，再对每个出现过的字母试减一，看剩余正频次是否恰有一种。还原后试下一个。

我们先用哈希表或者一个长度为 $26$ 的数组 $\textit{cnt}$ 统计字符串中每个字母出现的次数。

接下来，枚举 $26$ 个字母，如果字母 $c$ 在字符串中出现过，我们将其出现次数减一，然后判断剩余的字母出现次数是否相同。如果相同，返回 `true`，否则将 $c$ 的出现次数加一，继续枚举下一个字母。

枚举结束，说明无法通过删除一个字母使得剩余字母出现次数相同，返回 `false`。

时间复杂度 $O(n + C^2)$，空间复杂度 $O(C)$。其中 $n$ 为字符串 $\textit{word}$ 的长度，而 $C$ 为字符集的大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> With $|\textit{word}|\le 100$, we can try deleting each distinct letter. Equality of remaining frequencies depends only on $26$ counts.
>
> Count letters, then for each key decrement once and test whether the positive frequencies form a singleton set. Restore and try the next letter.

First, we use a hash table or an array of length $26$ named $\textit{cnt}$ to count the number of occurrences of each letter in the string.

Next, we enumerate the $26$ letters. If letter $c$ appears in the string, we decrement its count by one, then check whether the counts of the remaining letters are the same. If they are, return `true`. Otherwise, increment the count of $c$ by one and continue to enumerate the next letter.

If the enumeration ends, it means that it is impossible to make the counts of the remaining letters the same by deleting one letter, so return `false`.

The time complexity is $O(n + C^2)$, and the space complexity is $O(C)$, where $n$ is the length of the string $\textit{word}$, and $C$ is the size of the character set. In this problem, $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word"]) --> A["统计 26 个字母频次存入数组 cnt"]
    A --> B["枚举存在计数 cnt[i] 大于 0 的字母 i"]
    B --> C["试探性将 cnt[i] 减 1"]
    C --> D{"剩余所有非零频次是否完全相等?"}
    D -->|"是"| E(["满足条件，直接返回 true"])
    D -->|"否"| F["恢复 cnt[i] 加 1，枚举下一字母"]
    F --> G{"26 个字母是否枚举完毕?"}
    G -->|"否"| B
    G -->|"是"| Z(["无合法删除方案，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2423 Remove Letter To Equalize Frequency.js](./2423%20Remove%20Letter%20To%20Equalize%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-letter-to-equalize-frequency/description/
 */

/**
 * @param {string} word
 * @return {boolean}
 */
function equalFrequency(word) {
    const cnt = new Array(26).fill(0);
    for (const c of word){
        cnt[c.charCodeAt(0) - 97]++;
    }
    for(let i = 0; i < 26; ++i){
        if (cnt[i]) {
            cnt[i]--;
            let x = 0;
            let ok = true;
            for (const v of cnt){
                if (v === 0) {
                    continue;
                }
                if (x && v !== x) {
                    ok = false;
                    break;
                }
                x = v;
            }
            if (ok) {
                return true;
            }
            cnt[i]++;
        }
    }
    return false;
}
```

### Go

> 源码：[2423 Remove Letter To Equalize Frequency.go](./2423%20Remove%20Letter%20To%20Equalize%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/remove-letter-to-equalize-frequency/description/

func equalFrequency(word string) bool {
	cnt := [26]int{}
	for _, c := range word {
		cnt[c-'a']++
	}
	for i := range cnt {
		if cnt[i] > 0 {
			cnt[i]--
			x := 0
			ok := true
			for _, v := range cnt {
				if v == 0 {
					continue
				}
				if x > 0 && v != x {
					ok = false
					break
				}
				x = v
			}
			if ok {
				return true
			}
			cnt[i]++
		}
	}
	return false
}
```

### Rust

> 源码：[2423 Remove Letter To Equalize Frequency.rs](./2423%20Remove%20Letter%20To%20Equalize%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-letter-to-equalize-frequency/description/

impl Solution {
    pub fn equal_frequency(word: String) -> bool {
        let mut counts = [0_u8; 26];

        for c in word.into_bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        counts.sort_unstable();

        let start = counts.iter().rposition(|&count| count == 0).map_or(0, |i| i + 1);
        if counts[start] == 1
            && counts
                .get(start + 1)
                .is_none_or(|&first_count| counts[start + 2..].iter().all(|&count| count == first_count))
        {
            return true;
        }

        let target = *counts.last().unwrap() - 1;

        counts[start..25].iter().all(|&count| count == target)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2423](https://leetcode.cn/problems/remove-letter-to-equalize-frequency/description/) · [LeetCode #2423](https://leetcode.com/problems/remove-letter-to-equalize-frequency/description/)。
