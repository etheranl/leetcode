# [2060. 同源字符串检测 (Check if an Original String Exists Given Two Encoded Strings)](https://leetcode.cn/problems/check-if-an-original-string-exists-given-two-encoded-strings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-an-original-string-exists-given-two-encoded-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/description/) | 源码：[JavaScript](./2060%20Check%20if%20an%20Original%20String%20Exists%20Given%20Two%20Encoded%20Strings.js) · [Go](./2060%20Check%20if%20an%20Original%20String%20Exists%20Given%20Two%20Encoded%20Strings.go) · [Rust](./2060%20Check%20if%20an%20Original%20String%20Exists%20Given%20Two%20Encoded%20Strings.rs)

## 题目描述

<p>原字符串由小写字母组成，可以按下述步骤编码：</p>

<ul>
	<li>任意将其 <strong>分割</strong> 为由若干 <strong>非空</strong> 子字符串组成的一个 <strong>序列</strong> 。</li>
	<li>任意选择序列中的一些元素（也可能不选择），然后将这些元素替换为元素各自的长度（作为一个数字型的字符串）。</li>
	<li>重新 <strong>顺次连接</strong> 序列，得到编码后的字符串。</li>
</ul>

<p>例如，编码 <code>"abcdefghijklmnop"</code> 的一种方法可以描述为：</p>

<ul>
	<li>将原字符串分割得到一个序列：<code>["ab", "cdefghijklmn", "o", "p"]</code> 。</li>
	<li>选出其中第二个和第三个元素并分别替换为它们自身的长度。序列变为 <code>["ab", "12", "1", "p"]</code> 。</li>
	<li>重新顺次连接序列中的元素，得到编码后的字符串：<code>"ab121p"</code> 。</li>
</ul>

<p>给你两个编码后的字符串 <code>s1</code> 和 <code>s2</code> ，由小写英文字母和数字 <code>1-9</code> 组成。如果存在能够同时编码得到 <code>s1</code> 和 <code>s2</code> 原字符串，返回 <code>true</code> ；否则，返回 <code>false</code>。</p>

<p><strong>注意：</strong>生成的测试用例满足 <code>s1</code> 和 <code>s2</code> 中连续数字数不超过 <code>3</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s1 = "internationalization", s2 = "i18n"
<strong>输出：</strong>true
<strong>解释：</strong>"internationalization" 可以作为原字符串
- "internationalization" 
  -&gt; 分割：      ["internationalization"]
  -&gt; 不替换任何元素
  -&gt; 连接：      "internationalization"，得到 s1
- "internationalization"
  -&gt; 分割：      ["i", "nternationalizatio", "n"]
  -&gt; 替换：      ["i", "18",                 "n"]
  -&gt; 连接：      "i18n"，得到 s2
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s1 = "l123e", s2 = "44"
<strong>输出：</strong>true
<strong>解释：</strong>"leetcode" 可以作为原字符串
- "leetcode" 
  -&gt; 分割：       ["l", "e", "et", "cod", "e"]
  -&gt; 替换：       ["l", "1", "2",  "3",   "e"]
  -&gt; 连接：       "l123e"，得到 s1
- "leetcode" 
  -&gt; 分割：       ["leet", "code"]
  -&gt; 替换：       ["4",    "4"]
  -&gt; 连接：       "44"，得到 s2
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s1 = "a5b", s2 = "c5b"
<strong>输出：</strong>false
<strong>解释：</strong>不存在这样的原字符串
- 编码为 s1 的字符串必须以字母 'a' 开头
- 编码为 s2 的字符串必须以字母 'c' 开头
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>s1 = "112s", s2 = "g841"
<strong>输出：</strong>true
<strong>解释：</strong>"gaaaaaaaaaaaas" 可以作为原字符串
- "gaaaaaaaaaaaas"
  -&gt; 分割：       ["g", "aaaaaaaaaaaa", "s"]
  -&gt; 替换：       ["1", "12",           "s"]
  -&gt; 连接：       "112s"，得到 s1
- "gaaaaaaaaaaaas"
  -&gt; 分割：       ["g", "aaaaaaaa", "aaaa", "s"]
  -&gt; 替换：       ["g", "8",        "4",    "1"]
  -&gt; 连接         "g841"，得到 s2
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>s1 = "ab", s2 = "a2"
<strong>输出：</strong>false
<strong>解释：</strong>不存在这样的原字符串
- 编码为 s1 的字符串由两个字母组成
- 编码为 s2 的字符串由三个字母组成
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s1.length, s2.length &lt;= 40</code></li>
	<li><code>s1</code> 和 <code>s2</code> 仅由数字 <code>1-9</code> 和小写英文字母组成</li>
	<li><code>s1</code> 和 <code>s2</code> 中连续数字数不超过 <code>3</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 编码串长 $\le 40$，连续数字不超过三位，数字表示一段未知长度的原文字。直接还原原串方案过多。对齐过程可用「两指针 + 当前长度差」描述：字母消耗差，数字把差加上或减去该段长度。
>
> 数字可拆成不同实际长度（如 `12` 可为 $12$、 $1$ 后接 $2$ 等），须在 DFS 中枚举。差的绝对值有上界，状态可记忆化。
>
> 题面代码栏为空，思考按这一带差的双指针搜索书写。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Encoded strings have length $\le 40$ and runs of at most three digits, each standing for a wildcard block. Expanding every original is hopeless. Alignment is a pair of indices plus a length difference: letters consume the difference, digits add or subtract a block length.
>
> A digit run may split into several actual lengths, which DFS must try. The difference is bounded, so the state memoizes.
>
> The code tabs are empty; the reasoning follows this difference-guided search.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入编码字符串 s1 与 s2"]) --> A["定义状态集合 dp[i][j] 存放当前长度差 delta"]
    A --> B["初始化 dp[0][0] 包含 0 并顺序枚举 (i, j, delta)"]
    B --> C{"当前为数字段?"}
    C -->|"是"| D["枚举连续 1 至 3 位数字值, 更新差值并推进 i 或 j"]
    C -->|"否"| E["字母优先抵消 delta, 或 delta == 0 时匹配相等字符"]
    D --> B
    E --> B
    B -->|"转移结束"| Z(["返回 dp[n][m] 是否包含 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2060 Check if an Original String Exists Given Two Encoded Strings.js](./2060%20Check%20if%20an%20Original%20String%20Exists%20Given%20Two%20Encoded%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
function possiblyEquals(s1, s2) {
    const n = s1.length, m = s2.length;
    let dp = Array.from({
        length: n + 1
    }, (v)=>Array.from({
            length: m + 1
        }, (w)=>new Set()));
    dp[0][0].add(0);
    for(let i = 0; i <= n; i++){
        for(let j = 0; j <= m; j++){
            for (let delta of dp[i][j]){
                let num = 0;
                if (delta <= 0) {
                    for(let p = i; i < Math.min(i + 3, n); p++){
                        if (isDigit(s1[p])) {
                            num = num * 10 + Number(s1[p]);
                            dp[p + 1][j].add(delta + num);
                        } else {
                            break;
                        }
                    }
                }
                num = 0;
                if (delta >= 0) {
                    for(let q = j; q < Math.min(j + 3, m); q++){
                        if (isDigit(s2[q])) {
                            num = num * 10 + Number(s2[q]);
                            dp[i][q + 1].add(delta - num);
                        } else {
                            break;
                        }
                    }
                }
                if (i < n && delta < 0 && !isDigit(s1[i])) {
                    dp[i + 1][j].add(delta + 1);
                }
                if (j < m && delta > 0 && !isDigit(s2[j])) {
                    dp[i][j + 1].add(delta - 1);
                }
                if (i < n && j < m && delta == 0 && s1[i] == s2[j]) {
                    dp[i + 1][j + 1].add(0);
                }
            }
        }
    }
    return dp[n][m].has(0);
}
function isDigit(char) {
    return /^\d{1}$/g.test(char);
}
```

### Go

> 源码：[2060 Check if an Original String Exists Given Two Encoded Strings.go](./2060%20Check%20if%20an%20Original%20String%20Exists%20Given%20Two%20Encoded%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/description/

import "unicode"
func possiblyEquals(s1, s2 string) bool {
	n, m := len(s1), len(s2)
	const mx, bias = 2000, 1000
	vis := make([][][mx]bool, n+1)
	for i := range vis {
		vis[i] = make([][mx]bool, m+1)
	}
	var dfs func(i, j, d int) bool
	dfs = func(i, j, d int) bool {
		if i == n && j == m {
			return d == 0 // 匹配成功
		}
		if vis[i][j][d+bias] {
			return false
		}
		vis[i][j][d+bias] = true
		// 原始字符串长度相同时，若 s1[i] == s2[j]，则 s1[:i] 和 s2[:j] 均可以向后扩展一个字母
		if d == 0 && i < n && j < m && s1[i] == s2[j] && dfs(i+1, j+1, 0) {
			return true
		}
		if d <= 0 && i < n { // s1[:i] 的原始字符串长度不超过 s2[:j] 的原始字符串长度时，扩展 s1[:i]
			if unicode.IsDigit(rune(s1[i])) { // 数字
				for p, v := i, 0; p < n && unicode.IsDigit(rune(s1[p])); p++ {
					v = v*10 + int(s1[p]&15)
					if dfs(p+1, j, d+v) {
						return true
					}
				}
			} else if d < 0 && dfs(i+1, j, d+1) { // 字符，扩展一位，注意这里需要 d != bias
				return true
			}
		}
		if d >= 0 && j < m { // s2[:j] 的原始字符串长度不超过 s1[:i] 的原始字符串长度时，扩展 s2[:j]
			if unicode.IsDigit(rune(s2[j])) { // 数字
				for q, v := j, 0; q < m && unicode.IsDigit(rune(s2[q])); q++ {
					v = v*10 + int(s2[q]&15)
					if dfs(i, q+1, d-v) {
						return true
					}
				}
			} else if d > 0 && dfs(i, j+1, d-1) { // 字符，扩展一位，注意这里需要 d != bias
				return true
			}
		}
		return false
	}
	return dfs(0, 0, 0)
}
```

### Rust

> 源码：[2060 Check if an Original String Exists Given Two Encoded Strings.rs](./2060%20Check%20if%20an%20Original%20String%20Exists%20Given%20Two%20Encoded%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/description/

impl Solution {
    pub fn possibly_equals(s1: String, s2: String) -> bool {
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2060](https://leetcode.cn/problems/check-if-an-original-string-exists-given-two-encoded-strings/description/) · [LeetCode #2060](https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/description/)。
