# [471. 编码最短长度的字符串 (Encode String with Shortest Length) 🔒](https://leetcode.cn/problems/encode-string-with-shortest-length/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/encode-string-with-shortest-length/description/) · [LeetCode 英文题面](https://leetcode.com/problems/encode-string-with-shortest-length/description/) | 源码：[JavaScript](./471%20Encode%20String%20with%20Shortest%20Length.js) · [Go](./471%20Encode%20String%20with%20Shortest%20Length.go) · [Rust](./471%20Encode%20String%20with%20Shortest%20Length.rs)

## 题目描述

<p>给定一个 <strong>非空</strong> 字符串，将其编码为具有最短长度的字符串。</p>

<p>编码规则是：<code>k[encoded_string]</code>，其中在方括号 <code>encoded_string</code><em> </em>中的内容重复 <code>k</code> 次。</p>

<p><strong>注：</strong></p>

<ul>
	<li><em>k</em> 为正整数</li>
	<li>如果编码的过程不能使字符串缩短，则不要对其进行编码。如果有多种编码方式，返回 <strong>任意一种</strong> 即可</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aaa"
<strong>输出：</strong>"aaa"
<strong>解释：</strong>无法将其编码为更短的字符串，因此不进行编码。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aaaaa"
<strong>输出：</strong>"5[a]"
<strong>解释：</strong>"5[a]" 比 "aaaaa" 短 1 个字符。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "aaaaaaaaaa"
<strong>输出：</strong>"10[a]"
<strong>解释：</strong>"a9[a]" 或 "9[a]a" 都是合法的编码，和 "10[a]" 一样长度都为 5。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>s = "aabcaabcd"
<strong>输出：</strong>"2[aabc]d"
<strong>解释：</strong>"aabc" 出现两次，因此一种答案可以是 "2[aabc]d"。
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>s = "abbbabbbcabbbabbbc"
<strong>输出：</strong>"2[2[abbb]c]"
<strong>解释：</strong>"abbbabbbc" 出现两次，但是 "abbbabbbc" 可以编码为 "2[abbb]c"，因此一种答案可以是 "2[2[abbb]c]"。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 150</code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（区间 DP）

> **思考**
>
> 要把 $s$ 收成最短编码，可整体写成 $k[t]$，也可在某处切开分别编码。 $n\le 150$，适合区间 DP。
>
> $f[i][j]$ 为 $s[i..j]$ 的最短编码。先用「倍增串查找周期」得到整段压缩 $g(i,j)$（长度小于 $5$ 则不压），再枚举切点与 $f[i][k]+f[k+1][j]$ 比长度。 $i$ 从大到小、 $j$ 从小到大，保证子区间已算完。
>
> 周期检测复用第 $459$ 题的技巧；括号里填的是周期串自己的最短编码，而不是原文。

在这道题中，我们需要判断一个字符串是否能够进行压缩，也即是说，一个字符串是否能通过其子串重复多次构成。我们可以利用第 $459$ 题的方法来判断，定义一个方法 $g(i, j)$，表示将字符串 $s[i...j]$ 进行压缩后得到的字符串。

接下来，我们用动态规划的方法，将字符串 $s$ 编码成一个最短长度的字符串。

我们定义 $f[i][j]$ 表示将字符串 $s[i..j]$ 编码后的最短字符串。如果直接将 $s[i..j]$ 进行压缩编码，那么 $f[i][j] = g(i, j)$，如果我们将其分成两个子串进行编码，那么 $f[i][j]$ 的值为 $f[i][k] + f[k + 1][j]$ 的最小值，其中 $i \le k < j$。取两种情况下长度较小的字符串即可。

在枚举 $i$ 和 $j$ 时，我们可以从大到小枚举 $i$，然后从小到大枚举 $j$，这样我们在计算 $f[i][j]$ 时， $f[i][k]$ 和 $f[k + 1][j]$ 的值都已经被计算过了。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A shortest encoding may wrap the whole substring as $k[t]$ or split it. $n\le 150$ fits interval DP.
>
> $f[i][j]$ is the shortest encoding of $s[i..j]$. First compress the whole piece via the doubled-string period test (skip length $<5$), then try every cut $f[i][k]+f[k+1][j]$. Decreasing $i$ and increasing $j$ makes every subinterval ready.
>
> The period test is the same device as problem 459. The brackets store the period's own shortest encoding, not the raw text.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["按子串长度从小到大枚举区间 [i, j]"]
    A --> B["初始化最短编码 f[i][j] = 原串 s[i..j]"]
    B --> C["用倍增串检测子串最小重复周期 k"]
    C --> D{"长度 ≥ 5 且存在真周期?"}
    D -->|"是"| E["尝试压缩为 cnt[f[i][i+k-1]] 并更新最短值"]
    D -->|"否"| F["跳过周期压缩"]
    E --> G["枚举分割点 k 比较 f[i][k] + f[k+1][j] 取更短者"]
    F --> G
    G --> A
    A -->|"区间 DP 完成"| Z(["返回 f[0][n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[471 Encode String with Shortest Length.js](./471%20Encode%20String%20with%20Shortest%20Length.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/encode-string-with-shortest-length/description/
 */

function encode(s) {
    const n = s.length;
    const f = new Array(n).fill(0).map(()=>new Array(n).fill(''));
    const g = (i, j)=>{
        const t = s.slice(i, j + 1);
        if (t.length < 5) {
            return t;
        }
        const k = t.repeat(2).indexOf(t, 1);
        if (k < t.length) {
            const cnt = Math.floor(t.length / k);
            return cnt + '[' + f[i][i + k - 1] + ']';
        }
        return t;
    };
    for(let i = n - 1; i >= 0; --i){
        for(let j = i; j < n; ++j){
            f[i][j] = g(i, j);
            if (j - i + 1 > 4) {
                for(let k = i; k < j; ++k){
                    const t = f[i][k] + f[k + 1][j];
                    if (t.length < f[i][j].length) {
                        f[i][j] = t;
                    }
                }
            }
        }
    }
    return f[0][n - 1];
}
```

### Go

> 源码：[471 Encode String with Shortest Length.go](./471%20Encode%20String%20with%20Shortest%20Length.go)

```go
// @desc see:https://leetcode.com/problems/encode-string-with-shortest-length/description/

func encode(s string) string {
	n := len(s)
	f := make([][]string, n)
	for i := range f {
		f[i] = make([]string, n)
	}
	g := func(i, j int) string {
		t := s[i : j+1]
		if len(t) < 5 {
			return t
		}
		k := strings.Index((t + t)[1:], t) + 1
		if k < len(t) {
			cnt := len(t) / k
			return strconv.Itoa(cnt) + "[" + f[i][i+k-1] + "]"
		}
		return t
	}
	for i := n - 1; i >= 0; i-- {
		for j := i; j < n; j++ {
			f[i][j] = g(i, j)
			if j-i+1 > 4 {
				for k := i; k < j; k++ {
					t := f[i][k] + f[k+1][j]
					if len(t) < len(f[i][j]) {
						f[i][j] = t
					}
				}
			}
		}
	}
	return f[0][n-1]
}
```

### Rust

> 源码：[471 Encode String with Shortest Length.rs](./471%20Encode%20String%20with%20Shortest%20Length.rs)

```rust
// @desc see:https://leetcode.com/problems/encode-string-with-shortest-length/description/

use std::collections::HashMap;

impl Solution {
    pub fn encode(s: String) -> String {
        let mut memo: HashMap<String, String> = HashMap::new();
        Self::dp(s, &mut memo)
    }

    fn dp(s: String, memo: &mut HashMap<String, String>) -> String {
        if let Some(res) = memo.get(&s) {
            return res.to_string();
        }
        let n = s.len();
        let mut res = s.to_string();
        for i in 1..n {
            if n % i == 0 {
                let k = n / i;
                if (0..k).all(|j| s[0..i] == s[j * i..(j + 1) * i]) {
                    let t = format!("{}[{}]", k, Self::dp(s[0..i].to_string(), memo));
                    if t.len() < res.len() {
                        res = t;
                    }
                }
            }
        }
        for i in 1..n {
            let t = format!(
                "{}{}",
                Self::dp(s[0..i].to_string(), memo),
                Self::dp(s[i..].to_string(), memo)
            );
            if t.len() < res.len() {
                res = t;
            }
        }
        memo.insert(s, res.to_string());
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #471](https://leetcode.cn/problems/encode-string-with-shortest-length/description/) · [LeetCode #471](https://leetcode.com/problems/encode-string-with-shortest-length/description/)。
