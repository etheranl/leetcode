# [1234. 替换子串得到平衡字符串 (Replace the Substring for Balanced String)](https://leetcode.cn/problems/replace-the-substring-for-balanced-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/replace-the-substring-for-balanced-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/replace-the-substring-for-balanced-string/description/) | 源码：[JavaScript](./1234%20Replace%20the%20Substring%20for%20Balanced%20String.js) · [Go](./1234%20Replace%20the%20Substring%20for%20Balanced%20String.go) · [Rust](./1234%20Replace%20the%20Substring%20for%20Balanced%20String.rs)

## 题目描述

<p>有一个只含有&nbsp;<code>'Q', 'W', 'E',&nbsp;'R'</code>&nbsp;四种字符，且长度为 <code>n</code>&nbsp;的字符串。</p>

<p>假如在该字符串中，这四个字符都恰好出现&nbsp;<code>n/4</code>&nbsp;次，那么它就是一个「平衡字符串」。</p>

<p>&nbsp;</p>

<p>给你一个这样的字符串 <code>s</code>，请通过「替换一个子串」的方式，使原字符串 <code>s</code> 变成一个「平衡字符串」。</p>

<p>你可以用和「待替换子串」长度相同的&nbsp;<strong>任何</strong> 其他字符串来完成替换。</p>

<p>请返回待替换子串的最小可能长度。</p>

<p>如果原字符串自身就是一个平衡字符串，则返回 <code>0</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "QWER"
<strong>输出：</strong>0
<strong>解释：</strong>s 已经是平衡的了。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "QQWE"
<strong>输出：</strong>1
<strong>解释：</strong>我们需要把一个 'Q' 替换成 'R'，这样得到的 "RQWE" (或 "QRWE") 是平衡的。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "QQQW"
<strong>输出：</strong>2
<strong>解释：</strong>我们可以把前面的 "QQ" 替换成 "ER"。 
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>s = "QQQQ"
<strong>输出：</strong>3
<strong>解释：</strong>我们可以替换后 3 个 'Q'，使 s = "QWER"。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10^5</code></li>
	<li><code>s.length</code>&nbsp;是&nbsp;<code>4</code>&nbsp;的倍数</li>
	<li><code>s</code>&nbsp;中只含有&nbsp;<code>'Q'</code>, <code>'W'</code>, <code>'E'</code>,&nbsp;<code>'R'</code>&nbsp;四种字符</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 双指针

> **思考**
>
> 平衡要求四种字符各占 $n/4$。 $n \le 10^5$，不能枚举被替换子串。窗外四种计数都不超过 $n/4$ 当且仅当该窗口覆盖了全部超额字符，且窗口越长越容易满足，具有单调性。
>
> 先统计全串频次；已平衡则答案为 $0$。否则右端吞入字符（窗外计数减一），当窗外均合法时收缩左端并更新最短窗口。双指针维护「窗外已平衡」的最短覆盖。

我们先用一个哈希表或数组 `cnt` 统计字符串 $s$ 中每个字符的数量，如果所有字符的数量都不超过 $n/4$，那么字符串 $s$ 就是平衡字符串，直接返回 $0$。

否则，我们使用双指针 $j$ 和 $i$ 分别维护窗口的左右边界，初始时 $j = 0$。

接下来，从左到右遍历字符串 $s$，每次遍历到一个字符，就将该字符的数量减 $1$，然后判断当前窗口是否满足条件，即窗口外的字符数量都不超过 $n/4$。如果满足条件，那么就更新答案，然后将窗口的左边界右移，直到不满足条件为止。

最后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 是字符串 $s$ 的长度；而 $C$ 是字符集的大小，本题中 $C = 4$。

## Solution Explanation (English)

### Solution 1: Counting + Two Pointers

> **Thinking**
>
> Balance means each of the four letters occurs $n/4$ times. $n \le 10^5$ forbids enumerating the replaced substring. The outside of a window is balanced iff the window covers every excess letter, and a longer window is easier to satisfy, so the condition is monotone.
>
> We count the whole string; if it is already balanced the answer is $0$. Otherwise the right end swallows a letter (decrementing the outside count) and, while the outside is legal, the left end shrinks and we record the shortest window. Two pointers maintain the shortest cover whose exterior is balanced.

First, we use a hash table or array `cnt` to count the number of each character in string $s$. If the count of all characters does not exceed $n/4$, then the string $s$ is balanced, and we directly return $0$.

Otherwise, we use two pointers $j$ and $i$ to maintain the left and right boundaries of the window, initially $j = 0$.

Next, we traverse the string $s$ from left to right. Each time we encounter a character, we decrease its count by $1$, then we check whether the current window meets the condition, that is, the count of characters outside the window does not exceed $n/4$. If the condition is met, we update the answer, then move the left boundary of the window to the right until the condition is not met.

Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string $s$; and $C$ is the size of the character set, in this problem $C = 4$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 并计算目标频次 m = n/4"]) --> A["统计全串 Q, W, E, R 计数"]
    A --> B{"计数均已 ≤ m?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D["右端扩张使窗外计数减 1"]
    D --> E{"窗外四字符均 ≤ m?"}
    E -->|"是"| F["更新最短长度，左端收缩恢复计数"]
    E -->|"否"| G{"右指针到达末尾?"}
    F --> E
    G -->|"否"| D
    G -->|"是"| Z(["返回最短待替换子串长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1234 Replace the Substring for Balanced String.js](./1234%20Replace%20the%20Substring%20for%20Balanced%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/replace-the-substring-for-balanced-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var balancedString = function(s) {
  const target = s.length / 4;
  const charCount = { Q: 0, W: 0, E: 0, R: 0 };

  for (const char of s) {
    charCount[char]++;
  }

  if (Object.values(charCount).every(count => count === target)) return 0;

  let result = s.length;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    charCount[s[right]]--;

    while (left <= right && Object.values(charCount).every(count => count <= target)) {
      result = Math.min(result, right - left + 1);
      charCount[s[left]]++;
      left++;
    }
  }

  return result;
};
```

### Go

> 源码：[1234 Replace the Substring for Balanced String.go](./1234%20Replace%20the%20Substring%20for%20Balanced%20String.go)

```go
// @desc see:https://leetcode.com/problems/replace-the-substring-for-balanced-string/description/

func balancedString(s string) int {
	cnt := [4]int{}
	t := "QWER"
	n := len(s)
	for i := range s {
		cnt[strings.IndexByte(t, s[i])]++
	}
	m := n / 4
	if cnt[0] == m && cnt[1] == m && cnt[2] == m && cnt[3] == m {
		return 0
	}
	ans := n
	for i, j := 0, 0; i < n; i++ {
		cnt[strings.IndexByte(t, s[i])]--
		for j <= i && cnt[0] <= m && cnt[1] <= m && cnt[2] <= m && cnt[3] <= m {
			ans = min(ans, i-j+1)
			cnt[strings.IndexByte(t, s[j])]++
			j++
		}
	}
	return ans
}
```

### Rust

> 源码：[1234 Replace the Substring for Balanced String.rs](./1234%20Replace%20the%20Substring%20for%20Balanced%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/replace-the-substring-for-balanced-string/description/

impl Solution {
    pub fn balanced_string(s: String) -> i32 {
        let s = s.as_bytes();
        let mut q_count = 0;
        let mut w_count = 0;
        let mut e_count = 0;
        let mut r_count = 0;

        for &c in s {
            match c {
                b'Q' => q_count += 1,
                b'W' => w_count += 1,
                b'E' => e_count += 1,
                _ => r_count += 1,
            }
        }

        let n = s.len();
        let limit = n / 4;

        let mut invalid = u8::from(q_count > limit)
            + u8::from(w_count > limit)
            + u8::from(e_count > limit)
            + u8::from(r_count > limit);

        if invalid == 0 {
            0
        } else {
            let mut start = 0;
            let mut end = 0;
            let mut result = n;

            for &c in s {
                let count = match c {
                    b'Q' => &mut q_count,
                    b'W' => &mut w_count,
                    b'E' => &mut e_count,
                    _ => &mut r_count,
                };

                *count -= 1;

                if *count == limit {
                    invalid -= 1;
                }

                end += 1;

                while invalid == 0 {
                    result = result.min(end - start);

                    let old = s[start];

                    let count = match old {
                        b'Q' => &mut q_count,
                        b'W' => &mut w_count,
                        b'E' => &mut e_count,
                        _ => &mut r_count,
                    };

                    if *count == limit {
                        invalid += 1;
                    }

                    *count += 1;

                    start += 1;
                }
            }

            result as _
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1234](https://leetcode.cn/problems/replace-the-substring-for-balanced-string/description/) · [LeetCode #1234](https://leetcode.com/problems/replace-the-substring-for-balanced-string/description/)。
