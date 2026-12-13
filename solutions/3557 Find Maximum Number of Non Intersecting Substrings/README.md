# [3557. 不相交子字符串的最大数量 (Find Maximum Number of Non Intersecting Substrings)](https://leetcode.cn/problems/find-maximum-number-of-non-intersecting-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/find-maximum-number-of-non-intersecting-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-maximum-number-of-non-intersecting-substrings/description/) | 源码：[JavaScript](./3557%20Find%20Maximum%20Number%20of%20Non%20Intersecting%20Substrings.js) · [Go](./3557%20Find%20Maximum%20Number%20of%20Non%20Intersecting%20Substrings.go) · [Rust](./3557%20Find%20Maximum%20Number%20of%20Non%20Intersecting%20Substrings.rs)

## 题目描述

<p>给你一个字符串 <code>word</code>。</p>

<p>返回以&nbsp;<strong>首尾字母相同&nbsp;</strong>且&nbsp;<strong>长度至少为 4&nbsp;</strong>的&nbsp;<strong>不相交子字符串&nbsp;</strong>的最大数量。</p>

<p><strong>子字符串&nbsp;</strong>是字符串中连续的&nbsp;<b>非空&nbsp;</b>字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">word = "abcdeafdef"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>两个子字符串是 <code>"abcdea"</code> 和 <code>"fdef"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">word = "bcdaaaab"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>唯一的子字符串是 <code>"aaaa"</code>。注意我们&nbsp;<strong>不能&nbsp;</strong>同时选择 <code>"bcdaaaab"</code>，因为它和另一个子字符串有重叠。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>word</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子串须首尾同字母且长度至少 $4$，并两两不交，求最多个数。 $n \le 2 \cdot 10^5$，不能枚举所有区间。
>
> 贪心从左扫描：对每个字母记录上一次可用的起点，一旦当前位置与该起点距离至少 $3$ 即可收割一段并清空该字母的起点。先结束的短段不妨碍后面再选，个数最大。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A substring must start and end with the same letter and have length at least $4$; selected ones must be disjoint. $n \le 2 \cdot 10^5$ forbids enumerating intervals.
>
> Scan left to right. Remember the last unused start of each letter; when the current index is at least $3$ past that start, take the piece and clear the start. Finishing a short piece early never blocks a later choice, so the count is maximal.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word"]) --> A["初始化 26 字母首次位置数组 first 为 -1"]
    A --> B["从左遍历第 i 个字符 c"]
    B --> C{"first[c] 是否为 -1?"}
    C -->|"是"| D["记录首现位置 first[c] = i"]
    C -->|"否"| E{"i - first[c] + 1 ≥ 4?"}
    E -->|"是"| F["段数 ans 加 1 并重置整个 first"]
    E -->|"否"| G["保留现状继续扫描"]
    D --> Z(["扫描结束返回最大不交段数"])
    F --> Z
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3557 Find Maximum Number of Non Intersecting Substrings.js](./3557%20Find%20Maximum%20Number%20of%20Non%20Intersecting%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-maximum-number-of-non-intersecting-substrings/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
var maxSubstrings = function(word) {
  const first = new Int32Array(26).fill(-1);
  let ans = 0;
  for (let i = 0; i < word.length; i++) {
    const c = word.charCodeAt(i) - 97;
    if (first[c] === -1) {
      first[c] = i;
    } else if (i - first[c] + 1 >= 4) {
      ans++;
      first.fill(-1);
    }
  }
  return ans;
};
```

### Go

> 源码：[3557 Find Maximum Number of Non Intersecting Substrings.go](./3557%20Find%20Maximum%20Number%20of%20Non%20Intersecting%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/find-maximum-number-of-non-intersecting-substrings/description/

func maxSubstrings1(word string) (ans int) {
	pos := [26]int{}
	for i, b := range word {
		b -= 'a'
		if pos[b] == 0 {
			pos[b] = i + 1
		} else if i-pos[b] > 1 {
			ans++
			clear(pos[:])
		}
	}
	return
}

func maxSubstrings(word string) (ans int) {
	seen := 0
	for i := 3; i < len(word); i++ {
		seen |= 1 << (word[i-3] - 'a')
		if seen>>(word[i]-'a')&1 > 0 { // 再次遇到 word[i]
			ans++
			seen = 0
			i += 3
		}
	}
	return
}

func maxSubstringsDP(word string) int {
	pos := [26][]int{}
	n := len(word)
	f := make([]int, n+1)
	for i, b := range word {
		b -= 'a'
		for len(pos[b]) > 1 && i-pos[b][1] > 2 {
			pos[b] = pos[b][1:]
		}
		f[i+1] = f[i] // 不选 s[i]
		if len(pos[b]) > 0 && i-pos[b][0] > 2 {
			f[i+1] = max(f[i+1], f[pos[b][0]]+1) // 选 s[i]
		}
		pos[b] = append(pos[b], i)
	}
	return f[n]
}
```

### Rust

> 源码：[3557 Find Maximum Number of Non Intersecting Substrings.rs](./3557%20Find%20Maximum%20Number%20of%20Non%20Intersecting%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/find-maximum-number-of-non-intersecting-substrings/description/

impl Solution {
    pub fn max_substrings(word: String) -> i32 {
        let w = word.as_bytes();
        let mut ans = 0i32;
        let mut seen = 0u32;
        let mut i = 3usize;
        while i < w.len() {
            seen |= 1 << (w[i - 3] - b'a');
            if ((seen >> (w[i] - b'a')) & 1) != 0 {
                ans += 1;
                seen = 0;
                i += 4;
            } else {
                i += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3557](https://leetcode.cn/problems/find-maximum-number-of-non-intersecting-substrings/description/) · [LeetCode #3557](https://leetcode.com/problems/find-maximum-number-of-non-intersecting-substrings/description/)。
