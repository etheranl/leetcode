# [3662. 按频率筛选字符 (Filter Characters by Frequency) 🔒](https://leetcode.cn/problems/filter-characters-by-frequency/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/filter-characters-by-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/filter-characters-by-frequency/description/) | 源码：[JavaScript](./3662%20Filter%20Characters%20by%20Frequency.js) · [Go](./3662%20Filter%20Characters%20by%20Frequency.go) · [Rust](./3662%20Filter%20Characters%20by%20Frequency.rs)

## 题目描述

<p>给定一个包含小写英文字母的字符串&nbsp;<code>s</code> 和一个整数&nbsp;<code>k</code>。</p>

<p>你的任务是构造一个新的字符串，其中只包含在整个字符串&nbsp;<code>s</code> 中出现次数 <strong>少于</strong> <code>k</code> 次的字符。新字符串中字符的顺序必须与 <code>s</code> 中的 <strong>顺序相同</strong>。</p>

<p>返回结果字符串。如果没有字符满足，返回一个空字符串。</p>

<p>注意：出现次数少于 <code>k</code> 次的字符的每次出现都被保留。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "aadbbcccca", k = 3</span></p>

<p><span class="example-io"><b>输出：</b>"dbb"</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code>&nbsp;中字符出现的频率：</p>

<ul>
	<li><code>'a'</code>&nbsp;出现 3 次</li>
	<li><code>'d'</code> 出现 1&nbsp;次</li>
	<li><code>'b'</code> 出现 2&nbsp;次</li>
	<li><code>'c'</code> 出现 4&nbsp;次</li>
</ul>

<p>只有&nbsp;<code>'d'</code> 和&nbsp;<code>'b'</code>&nbsp;出现少于 3 次。保持它们的顺序，结果是&nbsp;<code>"dbb"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "xyz", k = 2</span></p>

<p><span class="example-io"><b>输出：</b>"xyz"</span></p>

<p><strong>解释：</strong></p>

<p>所有字符（<code>'x'</code>，<code>'y'</code>，<code>'z'</code>）只出现一次，比 2 少。因此返回整个字符串。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 保留原串中出现次数小于 $k$ 的字符，顺序不变。先计数再过滤，避免一边删一边改频次。
>
> $\textit{Counter}$ 得到全局次数后，第二次扫描把次数小于 $k$ 的字符依次写入答案。
>
> $n\le 100$，两次线性扫描足够。

我们先遍历字符串 $s$，统计每个字符出现的频率，记录在哈希表或数组 $\textit{cnt}$ 中。

然后再遍历字符串 $s$，将出现次数少于 $k$ 的字符添加到结果字符串中，最后返回结果字符串。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $\Sigma$ 是字符集大小。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Keep characters whose global frequency is strictly below $k$, in the original order. Count first, then filter, so deletions do not change the frequencies mid-scan.
>
> A $\textit{Counter}$ stores the totals; a second pass appends characters with count less than $k$.
>
> $n\le 100$ makes two linear scans enough.

First, we iterate through the string $s$ and count the frequency of each character, storing the results in a hash table or array $\textit{cnt}$.

Then, we iterate through the string $s$ again, adding characters whose frequency is less than $k$ to the result string. Finally, we return the result string.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the size of the character set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与阈值 k"]) --> A["首遍遍历 s 统计各字符频次 cnt[c]"]
    A --> B["次遍顺序遍历 s 中每个字符 c"]
    B --> C{"cnt[c] 小于 k?"}
    C -->|"是"| D["将字符 c 追加到结果串 ans"]
    C -->|"否"| E["跳过字符 c"]
    D --> F{"遍历完毕?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["拼接并返回结果字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3662 Filter Characters by Frequency.js](./3662%20Filter%20Characters%20by%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/filter-characters-by-frequency/description/
 */

function filterCharacters(s, k) {
    const cnt = {};
    for (const c of s){
        cnt[c] = (cnt[c] || 0) + 1;
    }
    const ans = [];
    for (const c of s){
        if (cnt[c] < k) {
            ans.push(c);
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[3662 Filter Characters by Frequency.go](./3662%20Filter%20Characters%20by%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/filter-characters-by-frequency/description/

func filterCharacters(s string, k int) string {
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	ans := []rune{}
	for _, c := range s {
		if cnt[c-'a'] < k {
			ans = append(ans, c)
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[3662 Filter Characters by Frequency.rs](./3662%20Filter%20Characters%20by%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/filter-characters-by-frequency/description/

impl Solution {
    pub fn filter_characters(s: String, k: i32) -> String {
        let mut cnt = [0i32; 26];
        for b in s.bytes() {
            cnt[(b - b'a') as usize] += 1;
        }
        s.bytes()
            .filter(|&b| cnt[(b - b'a') as usize] < k)
            .map(|b| b as char)
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3662](https://leetcode.cn/problems/filter-characters-by-frequency/description/) · [LeetCode #3662](https://leetcode.com/problems/filter-characters-by-frequency/description/)。
