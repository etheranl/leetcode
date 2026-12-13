# [3076. 数组中的最短非公共子字符串 (Shortest Uncommon Substring in an Array)](https://leetcode.cn/problems/shortest-uncommon-substring-in-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-uncommon-substring-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-uncommon-substring-in-an-array/description/) | 源码：[JavaScript](./3076%20Shortest%20Uncommon%20Substring%20in%20an%20Array.js) · [Go](./3076%20Shortest%20Uncommon%20Substring%20in%20an%20Array.go) · [Rust](./3076%20Shortest%20Uncommon%20Substring%20in%20an%20Array.rs)

## 题目描述

<p>给你一个数组 <code>arr</code>&nbsp;，数组中有 <code>n</code>&nbsp;个 <b>非空</b>&nbsp;字符串。</p>

<p>请你求出一个长度为 <code>n</code>&nbsp;的字符串数组&nbsp;<code>answer</code>&nbsp;，满足：</p>

<ul>
	<li><code>answer[i]</code>&nbsp;是 <code>arr[i]</code>&nbsp;<strong>最短</strong>&nbsp;的子字符串，且它不是 <code>arr</code>&nbsp;中其他任何字符串的子字符串。如果有多个这样的子字符串存在，<code>answer[i]</code>&nbsp;应该是它们中字典序最小的一个。如果不存在这样的子字符串，<code>answer[i]</code>&nbsp;为空字符串。</li>
</ul>

<p>请你返回数组<em>&nbsp;</em><code>answer</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>arr = ["cab","ad","bad","c"]
<b>输出：</b>["ab","","ba",""]
<b>解释：</b>求解过程如下：
- 对于字符串 "cab" ，最短没有在其他字符串中出现过的子字符串是 "ca" 或者 "ab" ，我们选择字典序更小的子字符串，也就是 "ab" 。
- 对于字符串 "ad" ，不存在没有在其他字符串中出现过的子字符串。
- 对于字符串 "bad" ，最短没有在其他字符串中出现过的子字符串是 "ba" 。
- 对于字符串 "c" ，不存在没有在其他字符串中出现过的子字符串。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>arr = ["abc","bcd","abcd"]
<b>输出：</b>["","","abcd"]
<b>解释：</b>求解过程如下：
- 对于字符串 "abc" ，不存在没有在其他字符串中出现过的子字符串。
- 对于字符串 "bcd" ，不存在没有在其他字符串中出现过的子字符串。
- 对于字符串 "abcd" ，最短没有在其他字符串中出现过的子字符串是 "abcd" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == arr.length</code></li>
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= arr[i].length &lt;= 20</code></li>
	<li><code>arr[i]</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n \le 100$、 $m \le 20$，每个串的子串不超过 $O(m^2)$ 个。对每个子串检查是否出现在其它串中，总量可接受。
>
> 最短且字典序最小的要求，适合先按长度、再按起点枚举，以便一旦找到即可结束该串。
>
> 三重循环生成 $\textit{sub}$，用「其它串都不包含」更新当前答案。

我们注意到数据规模很小，所以可以直接枚举每个字符串的所有子串，然后判断是否是其他字符串的子串。

具体地，我们先枚举每个字符串 `arr[i]`，然后从小到大枚举每个子串的长度 $j$，然后枚举每个子串的起始位置 $l$，可以得到当前子串为 `sub = arr[i][l:l+j]`，然后判断 $\textit{sub}$ 是否是其他字符串的子串，如果是的话，就跳过当前子串，否则更新答案。

时间复杂度 $O(n^2m^4)$，空间复杂度 $O(m)$。其中 $n$ 是字符串数组 $\textit{arr}$ 的长度，而 $m$ 是字符串的最大长度，本题中 $m \le 20$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $n \le 100$ and $m \le 20$, so each string has $O(m^2)$ substrings. Testing each against the other strings is acceptable.
>
> We want the shortest string and, on ties, the lexicographically smallest, so we enumerate by increasing length and then by start, and stop a string once a candidate exists.
>
> A triple loop builds $\textit{sub}$ and keeps it when no other string contains it.

Given the small data scale, we can directly enumerate all substrings of each string and then determine whether it is a substring of other strings.

Specifically, we first enumerate each string `arr[i]`, then enumerate the length $j$ of each substring from small to large, and then enumerate the starting position $l$ of each substring. We can get the current substring as `sub = arr[i][l:l+j]`. Then we determine whether $\textit{sub}$ is a substring of other strings. If it is, we skip the current substring; otherwise, we update the answer.

The time complexity is $O(n^2m^4)$, and the space complexity is $O(m)$, where $n$ is the length of the string array $\textit{arr}$, and $m$ is the maximum length of the string. In this problem, $m \le 20$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 arr"]) --> A["枚举目标串 arr[i]"]
    A --> B["按长度 j = 1..m 依次枚举所有子串 sub"]
    B --> C{"是否有其它串 arr[k] 包含 sub?"}
    C -->|"否"| D["用 sub 更新最短且字典序最小的 ans[i]"]
    C -->|"是"| E["跳过该子串"]
    D --> F{"当前长度检查完且已找到合法子串?"}
    E --> F
    F -->|"是"| G["提前结束当前 arr[i] 的更长枚举"]
    F -->|"否"| B
    G --> Z(["所有串处理完毕返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3076 Shortest Uncommon Substring in an Array.js](./3076%20Shortest%20Uncommon%20Substring%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-uncommon-substring-in-an-array/description/
 */

/**
 * @param {string[]} arr
 * @return {string[]}
 */
function shortestSubstrings(arr) {
    const n = arr.length;
    const ans = Array(n).fill('');
    for(let i = 0; i < n; ++i){
        const m = arr[i].length;
        for(let j = 1; j <= m && ans[i] === ''; ++j){
            for(let l = 0; l <= m - j; ++l){
                const sub = arr[i].slice(l, l + j);
                if (ans[i] === '' || sub.localeCompare(ans[i]) < 0) {
                    let ok = true;
                    for(let k = 0; k < n && ok; ++k){
                        if (k !== i && arr[k].includes(sub)) {
                            ok = false;
                        }
                    }
                    if (ok) {
                        ans[i] = sub;
                    }
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3076 Shortest Uncommon Substring in an Array.go](./3076%20Shortest%20Uncommon%20Substring%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/shortest-uncommon-substring-in-an-array/description/

func shortestSubstrings(arr []string) []string {
	ans := make([]string, len(arr))
	for i, s := range arr {
		m := len(s)
		for j := 1; j <= m && len(ans[i]) == 0; j++ {
			for l := 0; l <= m-j; l++ {
				sub := s[l : l+j]
				if len(ans[i]) == 0 || ans[i] > sub {
					ok := true
					for k, t := range arr {
						if k != i && strings.Contains(t, sub) {
							ok = false
							break
						}
					}
					if ok {
						ans[i] = sub
					}
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3076 Shortest Uncommon Substring in an Array.rs](./3076%20Shortest%20Uncommon%20Substring%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-uncommon-substring-in-an-array/description/

impl Solution {
    pub fn shortest_substrings(arr: Vec<String>) -> Vec<String> {
        let mut ans = vec![String::new(); arr.len()];
        for (i, s) in arr.iter().enumerate() {
            let m = s.len();
            for len in 1..=m {
                if !ans[i].is_empty() {
                    break;
                }
                for l in 0..=m - len {
                    let sub = &s[l..l + len];
                    if ans[i].is_empty() || ans[i].as_str() > sub {
                        let ok = arr
                            .iter()
                            .enumerate()
                            .all(|(k, t)| k == i || !t.contains(sub));
                        if ok {
                            ans[i] = sub.to_string();
                        }
                    }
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
- 题目来源：[力扣中文 #3076](https://leetcode.cn/problems/shortest-uncommon-substring-in-an-array/description/) · [LeetCode #3076](https://leetcode.com/problems/shortest-uncommon-substring-in-an-array/description/)。
