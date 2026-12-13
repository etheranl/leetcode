# [395. 至少有 K 个重复字符的最长子串 (Longest Substring with At Least K Repeating Characters)](https://leetcode.cn/problems/longest-substring-with-at-least-k-repeating-characters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`分治`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-substring-with-at-least-k-repeating-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/description/) | 源码：[JavaScript](./395%20Longest%20Substring%20with%20At%20Least%20K%20Repeating%20Characters.js) · [Go](./395%20Longest%20Substring%20with%20At%20Least%20K%20Repeating%20Characters.go) · [Rust](./395%20Longest%20Substring%20with%20At%20Least%20K%20Repeating%20Characters.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个整数 <code>k</code> ，请你找出 <code>s</code> 中的最长子串，&nbsp;要求该子串中的每一字符出现次数都不少于 <code>k</code> 。返回这一子串的长度。</p>

<p data-pm-slice="1 1 []">如果不存在这样的子字符串，则返回 0。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aaabb", k = 3
<strong>输出：</strong>3
<strong>解释：</strong>最长子串为 "aaa" ，其中 'a' 重复了 3 次。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "ababbc", k = 2
<strong>输出：</strong>5
<strong>解释：</strong>最长子串为 "ababb" ，其中 'a' 重复了 2 次， 'b' 重复了 3 次。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：分治

> **思考**
>
> 最长子串使得其中每个出现过的字符次数都 $\ge k$。滑动窗口的种类约束不直接对应「每个都够 $k$ 次」。若某字符全局不足 $k$，则含它的串一律非法，可作分割点。
>
> 统计区间内频次，找出一个不足 $k$ 的字符，按它切开递归；若没有这样的字符则整段合法。最深 $26$ 层。

对于字符串 $s$，如果存在某个字符 $c$，其出现次数小于 $k$，则任何包含 $c$ 的子串都不可能满足题目要求。因此我们可以将 $s$ 按照每个不满足条件的字符 $c$ 进行分割，分割得到的每个子串都是原字符串的一个「子问题」，我们可以递归地求解每个子问题，最终的答案即为所有子问题的最大值。

时间复杂度 $O(n \times C)$，空间复杂度 $O(C^2)$。其中 $n$ 为字符串 $s$ 的长度，而 $C$ 为字符集的大小。本题中 $C \leq 26$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Longest substring in which every present character occurs at least $k$ times. A distinct-count window does not capture “all $\ge k$”. A character that appears fewer than $k$ times in the whole range cannot appear in any legal substring, so it is a split point.
>
> Count the range, split on a rare character, and recurse; if none exists the range is legal. Depth is at most $26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与次数下限 k"]) --> A["统计当前区间各字母出现次数"]
    A --> B{"是否存在出现次数小于 k 的字符 c?"}
    B -->|"否"| C(["整段均达标，返回当前串长度"])
    B -->|"是"| D["按字符 c 将字符串分割为若干子串"]
    D --> E["对各子串递归求解至少 k 次的最长长度"]
    E --> Z(["取所有递归分支最大值返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[395 Longest Substring with At Least K Repeating Characters.js](./395%20Longest%20Substring%20with%20At%20Least%20K%20Repeating%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var longestSubstring = function (s, k) {
  let best = 0;
  for (let unique = 1; unique <= 26; unique++) {
    const count = new Array(26).fill(0);
    let left = 0, distinct = 0, atLeastK = 0;
    for (let right = 0; right < s.length; right++) {
      const r = s.charCodeAt(right) - 97;
      if (count[r]++ === 0) distinct++;
      if (count[r] === k) atLeastK++;
      while (distinct > unique) {
        const l = s.charCodeAt(left++) - 97;
        if (count[l] === k) atLeastK--;
        if (--count[l] === 0) distinct--;
      }
      if (distinct === atLeastK) best = Math.max(best, right - left + 1);
    }
  }
  return best;
};
```

### Go

> 源码：[395 Longest Substring with At Least K Repeating Characters.go](./395%20Longest%20Substring%20with%20At%20Least%20K%20Repeating%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/description/

func longestSubstring(s string, k int) int {
	var dfs func(l, r int) int
	dfs = func(l, r int) int {
		cnt := [26]int{}
		for i := l; i <= r; i++ {
			cnt[s[i]-'a']++
		}
		var split byte
		for i, v := range cnt {
			if v > 0 && v < k {
				split = byte(i + 'a')
				break
			}
		}
		if split == 0 {
			return r - l + 1
		}
		i := l
		ans := 0
		for i <= r {
			for i <= r && s[i] == split {
				i++
			}
			if i > r {
				break
			}
			j := i
			for j <= r && s[j] != split {
				j++
			}
			t := dfs(i, j-1)
			ans = max(ans, t)
			i = j
		}
		return ans
	}
	return dfs(0, len(s)-1)
}
```

### Rust

> 源码：[395 Longest Substring with At Least K Repeating Characters.rs](./395%20Longest%20Substring%20with%20At%20Least%20K%20Repeating%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/description/

impl Solution {
    fn helper(s: &[u8], k: i32) -> usize {
        let mut counts = [0; 26];

        for c in s {
            counts[usize::from(c - b'a')] += 1;
        }

        let mut iter = s.split(|c| counts[usize::from(c - b'a')] < k);
        let first = iter.next().unwrap();

        if first.len() == s.len() {
            first.len()
        } else {
            let mut result = Self::helper(first, k);

            for item in iter {
                result = result.max(Self::helper(item, k));
            }

            result
        }
    }

    pub fn longest_substring(s: String, k: i32) -> i32 {
        Self::helper(s.as_bytes(), k) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #395](https://leetcode.cn/problems/longest-substring-with-at-least-k-repeating-characters/description/) · [LeetCode #395](https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/description/)。
