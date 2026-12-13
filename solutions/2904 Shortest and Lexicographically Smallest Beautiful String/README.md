# [2904. 最短且字典序最小的美丽子字符串 (Shortest and Lexicographically Smallest Beautiful String)](https://leetcode.cn/problems/shortest-and-lexicographically-smallest-beautiful-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-and-lexicographically-smallest-beautiful-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/description/) | 源码：[JavaScript](./2904%20Shortest%20and%20Lexicographically%20Smallest%20Beautiful%20String.js) · [Go](./2904%20Shortest%20and%20Lexicographically%20Smallest%20Beautiful%20String.go) · [Rust](./2904%20Shortest%20and%20Lexicographically%20Smallest%20Beautiful%20String.rs)

## 题目描述

<p>给你一个二进制字符串 <code>s</code> 和一个正整数 <code>k</code> 。</p>

<p>如果 <code>s</code> 的某个子字符串中 <code>1</code> 的个数恰好等于 <code>k</code> ，则称这个子字符串是一个 <strong>美丽子字符串</strong> 。</p>

<p>令 <code>len</code> 等于 <strong>最短</strong> 美丽子字符串的长度。</p>

<p>返回长度等于 <code>len</code> 且字典序 <strong>最小</strong> 的美丽子字符串。如果 <code>s</code> 中不含美丽子字符串，则返回一个 <strong>空</strong> 字符串。</p>

<p>对于相同长度的两个字符串 <code>a</code> 和 <code>b</code> ，如果在 <code>a</code> 和 <code>b</code> 出现不同的第一个位置上，<code>a</code> 中该位置上的字符严格大于 <code>b</code> 中的对应字符，则认为字符串 <code>a</code> 字典序 <strong>大于</strong> 字符串 <code>b</code> 。</p>

<ul>
	<li>例如，<code>"abcd"</code> 的字典序大于 <code>"abcc"</code> ，因为两个字符串出现不同的第一个位置对应第四个字符，而 <code>d</code> 大于 <code>c</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "100011001", k = 3
<strong>输出：</strong>"11001"
<strong>解释：</strong>示例中共有 7 个美丽子字符串：
1. 子字符串 "<u>100011</u>001" 。
2. 子字符串 "<u>1000110</u>01" 。
3. 子字符串 "<u>10001100</u>1" 。
4. 子字符串 "1<u>00011001</u>" 。
5. 子字符串 "10<u>0011001</u>" 。
6. 子字符串 "100<u>011001</u>" 。
7. 子字符串 "1000<u>11001</u>" 。
最短美丽子字符串的长度是 5 。
长度为 5 且字典序最小的美丽子字符串是子字符串 "11001" 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "1011", k = 2
<strong>输出：</strong>"11"
<strong>解释：</strong>示例中共有 3 个美丽子字符串：
1. 子字符串 "<u>101</u>1" 。
2. 子字符串 "1<u>011</u>" 。
3. 子字符串 "10<u>11</u>" 。
最短美丽子字符串的长度是 2 。
长度为 2 且字典序最小的美丽子字符串是子字符串 "11" 。 
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "000", k = 1
<strong>输出：</strong>""
<strong>解释：</strong>示例中不存在美丽子字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 美丽子串含恰好 $k$ 个 $1$。 $n \le 100$，枚举全部 $O(n^2)$ 个子串并统计 $1$ 的个数可行。对每个合法子串，按「更短优先，长度相同则字典序更小」更新答案即可。
>
> 实现中左端点 $i$ 固定后，右端点从 $i+k$ 起扫，因至少需要 $k$ 个字符才能放下 $k$ 个 $1$。

我们可以枚举所有子字符串 $s[i: j]$，其中 $i \lt j$，并检查它们是否是美丽子字符串。如果是，我们就更新答案。

时间复杂度 $O(n^3)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A beautiful substring contains exactly $k$ ones. $n \le 100$ lets us enumerate all $O(n^2)$ substrings and count ones. Among valid pieces, keep the shorter one, breaking ties by lexicographic order.
>
> The inner scan may start at $i+k$, since at least $k$ characters are needed to hold $k$ ones.

We can enumerate all substrings $s[i: j]$, where $i \lt j$, and check if they are beautiful substrings. If so, we update the answer.

The time complexity is $O(n^3)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s 与目标 k"]) --> A["初始化空串 ans"]
    A --> B["枚举左端点 i 与右端点 j ≥ i + k"]
    B --> C["统计子串 s[i..j) 中 1 的个数 cnt"]
    C --> D{"cnt == k 且更短或字典序更小?"}
    D -->|"是"| E["更新最优串 ans = s[i..j)"]
    D -->|"否"| F["继续枚举下一个区间"]
    E --> F
    F --> Z(["返回最短美丽串 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2904 Shortest and Lexicographically Smallest Beautiful String.js](./2904%20Shortest%20and%20Lexicographically%20Smallest%20Beautiful%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function shortestBeautifulSubstring(s, k) {
    const n = s.length;
    let ans = '';
    for(let i = 0; i < n; ++i){
        for(let j = i + k; j <= n; ++j){
            const t = s.slice(i, j);
            const cnt = t.split('').filter((c)=>c === '1').length;
            if (cnt === k && (ans === '' || j - i < ans.length || j - i === ans.length && t < ans)) {
                ans = t;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2904 Shortest and Lexicographically Smallest Beautiful String.go](./2904%20Shortest%20and%20Lexicographically%20Smallest%20Beautiful%20String.go)

```go
// @desc see:https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/description/

func shortestBeautifulSubstring(s string, k int) (ans string) {
	n := len(s)
	for i := 0; i < n; i++ {
		for j := i + k; j <= n; j++ {
			t := s[i:j]
			cnt := 0
			for _, c := range t {
				if c == '1' {
					cnt++
				}
			}
			if cnt == k && (ans == "" || j-i < len(ans) || (j-i == len(ans) && t < ans)) {
				ans = t
			}
		}
	}
	return
}
```

### Rust

> 源码：[2904 Shortest and Lexicographically Smallest Beautiful String.rs](./2904%20Shortest%20and%20Lexicographically%20Smallest%20Beautiful%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/description/

impl Solution {
    pub fn shortest_beautiful_substring(s: String, k: i32) -> String {
        let n = s.len();
        let mut ans = String::new();

        for i in 0..n {
            for j in i + (k as usize)..=n {
                let t = &s[i..j];
                if (t.matches('1').count() as i32) == k
                    && (ans.is_empty() || j - i < ans.len() || (j - i == ans.len() && t < &ans))
                {
                    ans = t.to_string();
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2904](https://leetcode.cn/problems/shortest-and-lexicographically-smallest-beautiful-string/description/) · [LeetCode #2904](https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/description/)。
