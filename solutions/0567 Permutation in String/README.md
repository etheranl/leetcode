# [567. 字符串的排列 (Permutation in String)](https://leetcode.cn/problems/permutation-in-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`双指针`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/permutation-in-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/permutation-in-string/description/) | 源码：[JavaScript](./567%20Permutation%20in%20String.js) · [Go](./567%20Permutation%20in%20String.go) · [Rust](./567%20Permutation%20in%20String.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>s1</code>&nbsp;和&nbsp;<code>s2</code> ，写一个函数来判断 <code>s2</code> 是否包含 <code>s1</code><strong>&nbsp;</strong>的 <span data-keyword="permutation-string">排列</span>。如果是，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>换句话说，<code>s1</code> 的排列之一是 <code>s2</code> 的 <strong>子串</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s1 = "ab" s2 = "eidbaooo"
<strong>输出：</strong>true
<strong>解释：</strong>s2 包含 s1 的排列之一 ("ba").
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s1= "ab" s2 = "eidboaoo"
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s1.length, s2.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s1</code> 和 <code>s2</code> 仅包含小写字母</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 判断 $\textit{s2}$ 是否包含 $\textit{s1}$ 的某个排列，即是否存在长度 $|\textit{s1}|$ 的窗口与 $\textit{s1}$ 字母计数相同。枚举窗口再排序比较偏慢。
>
> 滑动窗口维护与 $\textit{s1}$ 的差额计数，并用 $\textit{need}$ 记录尚有多少字符未对齐。右端纳入、左端滑出，当 $\textit{need}=0$ 即找到排列。窗口长度固定，一次扫描完成。

我们用一个数组 $\textit{cnt}$ 记录当前需要匹配的字符及其个数，用一个变量 $\textit{need}$ 记录当前还需要匹配的字符种类数，初始时 $\textit{cnt}$ 为字符串 $\textit{s1}$ 中各字符出现次数，而 $\textit{need}$ 为 $\textit{s1}$ 中不同字符的个数。

然后我们遍历字符串 $\textit{s2}$，对于每个字符，我们将其在 $\textit{cnt}$ 中的对应值减一，如果减一后的值等于 $0$，说明当前字符在 $\textit{s1}$ 中出现次数已经满足要求，我们将 $\textit{need}$ 减一。如果当前下标 $i$ 大于等于 $\textit{s1}$ 的长度，我们需要将 $\textit{s2}[i-\textit{s1}]\textit{cnt}$ 中对应值加一，如果加一后的值等于 $1$，说明当前字符在 $\textit{s1}$ 中出现次数不再满足要求，我们将 $\textit{need}$ 加一。在遍历过程中，如果 $\textit{need}$ 的值等于 $0$，说明所有字符的出现次数都满足要求，我们就找到了一个满足要求的子串，返回 $\textit{true}$。

否则，如果遍历结束后没有找到满足要求的子串，我们返回 $\textit{false}$。

时间复杂度 $O(m + n)$，空间复杂度 $O(|\Sigma|)$。其中 $m$ 和 $n$ 分别是字符串 $\textit{s1}$ 和 $\textit{s2}$ 的长度，而 $\Sigma$ 是字符集，这道题中字符集为小写字母，所以空间复杂度是常数级别的。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> A permutation of $\textit{s1}$ is a window of length $|\textit{s1}|$ with the same counts. Sorting every window is wasteful.
>
> A sliding window stores the remaining counts versus $\textit{s1}$ and $\textit{need}$ is how many letters are still off. Add the right end, drop the left, and succeed when $\textit{need}=0$. Fixed length, one scan.

We use an array $\textit{cnt}$ to record the characters and their counts that need to be matched, and a variable $\textit{need}$ to record the number of different characters that still need to be matched. Initially, $\textit{cnt}$ contains the character counts from the string $\textit{s1}$, and $\textit{need}$ is the number of different characters in $\textit{s1}$.

Then we traverse the string $\textit{s2}$. For each character, we decrement its corresponding value in $\textit{cnt}$. If the decremented value equals $0$, it means the current character's count in $\textit{s1}$ is satisfied, and we decrement $\textit{need}$. If the current index $i$ is greater than or equal to the length of $\textit{s1}$, we need to increment the corresponding value in $\textit{cnt}$ for $\textit{s2}[i-\textit{s1}]$. If the incremented value equals $1$, it means the current character's count in $\textit{s1}$ is no longer satisfied, and we increment $\textit{need}$. During the traversal, if the value of $\textit{need}$ equals $0$, it means all character counts are satisfied, and we have found a valid substring, so we return $\textit{true}$.

Otherwise, if the traversal ends without finding a valid substring, we return $\textit{false}$.

The time complexity is $O(m + n)$, and the space complexity is $O(|\Sigma|)$, where $m$ and $n$ are the lengths of strings $\textit{s1}$ and $\textit{s2}$, respectively, and $\Sigma$ is the character set. In this problem, the character set is lowercase letters, so the space complexity is constant.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s1, s2"]) --> A{"|s1| 大于 |s2|?"}
    A -->|"是"| B(["返回 false"])
    A -->|"否"| C["初始化 count[26] 与未匹配种数 diff"]
    C --> D["定长滑动窗口右端纳入、左端滑出并更新 diff"]
    D --> E{"diff 等于 0?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| D
    D --> Z(["扫描结束返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[567 Permutation in String.js](./567%20Permutation%20in%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/permutation-in-string/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkInclusion = function (s1, s2) {
  if (s1.length > s2.length) return false;
  const count = new Array(26).fill(0);
  let diff = 0;
  const shift = (code, delta) => {
    if (count[code] === 0) diff++;
    count[code] += delta;
    if (count[code] === 0) diff--;
  };
  for (let i = 0; i < s1.length; i++) {
    shift(s1.charCodeAt(i) - 97, 1);
    shift(s2.charCodeAt(i) - 97, -1);
  }
  if (diff === 0) return true;
  for (let i = s1.length; i < s2.length; i++) {
    shift(s2.charCodeAt(i) - 97, -1);
    shift(s2.charCodeAt(i - s1.length) - 97, 1);
    if (diff === 0) return true;
  }
  return false;
};
```

### Go

> 源码：[567 Permutation in String.go](./567%20Permutation%20in%20String.go)

```go
// @desc see:https://leetcode.com/problems/permutation-in-string/description/

func checkInclusion(s1 string, s2 string) bool {
	need := 0
	cnt := [26]int{}

	for _, c := range s1 {
		if cnt[c-'a']++; cnt[c-'a'] == 1 {
			need++
		}
	}

	m, n := len(s1), len(s2)
	for i := 0; i < n; i++ {
		c := s2[i] - 'a'
		if cnt[c]--; cnt[c] == 0 {
			need--
		}
		if i >= m {
			c = s2[i-m] - 'a'
			if cnt[c]++; cnt[c] == 1 {
				need++
			}
		}
		if need == 0 {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[567 Permutation in String.rs](./567%20Permutation%20in%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/permutation-in-string/description/

impl Solution {
    pub fn check_inclusion(s1: String, s2: String) -> bool {
        let mut need = 0;
        let mut cnt = vec![0; 26];

        for c in s1.chars() {
            let index = (c as u8 - b'a') as usize;
            if cnt[index] == 0 {
                need += 1;
            }
            cnt[index] += 1;
        }

        let m = s1.len();
        let n = s2.len();
        let s2_bytes = s2.as_bytes();

        for i in 0..n {
            let c = (s2_bytes[i] - b'a') as usize;
            cnt[c] -= 1;
            if cnt[c] == 0 {
                need -= 1;
            }

            if i >= m {
                let c = (s2_bytes[i - m] - b'a') as usize;
                cnt[c] += 1;
                if cnt[c] == 1 {
                    need += 1;
                }
            }

            if need == 0 {
                return true;
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #567](https://leetcode.cn/problems/permutation-in-string/description/) · [LeetCode #567](https://leetcode.com/problems/permutation-in-string/description/)。
