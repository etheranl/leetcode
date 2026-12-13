# [3889. 镜像频次距离 (Mirror Frequency Distance)](https://leetcode.cn/problems/mirror-frequency-distance/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/mirror-frequency-distance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/mirror-frequency-distance/description/) | 源码：[JavaScript](./3889%20Mirror%20Frequency%20Distance.js) · [Go](./3889%20Mirror%20Frequency%20Distance.go) · [Rust](./3889%20Mirror%20Frequency%20Distance.rs)

## 题目描述

<p>给你一个由小写英文字母和数字组成的字符串 <code>s</code>。</p>

<p>对于每个字符，其&nbsp;<strong>镜像字符</strong>&nbsp;根据逆序定义其字符集合：</p>

<ul>
	<li>对于字母，某字符的镜像字符是字母表中从末尾与其位置相同的字母。
	<ul>
		<li>例如，<code>'a'</code> 的镜像字符是 <code>'z'</code>，<code>'b'</code> 的镜像字符是 <code>'y'</code>，以此类推。</li>
	</ul>
	</li>
	<li>对于数字，某字符的镜像字符是范围 <code>'0'</code> 到 <code>'9'</code> 中从末尾与其位置相同的数字。
	<ul>
		<li>例如，<code>'0'</code> 的镜像字符是 <code>'9'</code>，<code>'1'</code> 的镜像字符是 <code>'8'</code>，以此类推。</li>
	</ul>
	</li>
</ul>

<p>对于字符串中每个<strong>&nbsp;唯一</strong>&nbsp;字符 <code>c</code>：</p>

<ul>
	<li>设 <code>m</code> 为其<strong>&nbsp;镜像字符</strong>&nbsp;。</li>
	<li>设 <code>freq(x)</code> 表示字符 <code>x</code> 在字符串中出现的次数。</li>
	<li>计算其与镜像字符出现次数之间的&nbsp;<strong>绝对差</strong>，定义为：<code>|freq(c) - freq(m)|</code></li>
</ul>

<p>镜像对 <code>(c, m)</code> 和 <code>(m, c)</code> 被视为相同，只能被计算&nbsp;<strong>一次&nbsp;</strong>。</p>

<p>返回一个整数，表示所有这些<strong>&nbsp;不同的镜像对</strong>&nbsp;的绝对差之和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "ab1z9"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>对于每个镜像对：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>c</code></th>
			<th style="border: 1px solid black;"><code>m</code></th>
			<th style="border: 1px solid black;"><code>freq(c)</code></th>
			<th style="border: 1px solid black;"><code>freq(m)</code></th>
			<th style="border: 1px solid black;"><code>|freq(c) - freq(m)|</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">a</td>
			<td style="border: 1px solid black;">z</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">b</td>
			<td style="border: 1px solid black;">y</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">8</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">9</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 <code>0 + 1 + 1 + 1 = 3</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "4m7n"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>c</code></th>
			<th style="border: 1px solid black;"><code>m</code></th>
			<th style="border: 1px solid black;"><code>freq(c)</code></th>
			<th style="border: 1px solid black;"><code>freq(m)</code></th>
			<th style="border: 1px solid black;"><code>|freq(c) - freq(m)|</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">m</td>
			<td style="border: 1px solid black;">n</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 <code>1 + 0 + 1 = 2</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><strong>输入：</strong>s = "byby"</span></p>

<p><span class="example-io"><strong>输出：</strong>0</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>c</code></th>
			<th style="border: 1px solid black;"><code>m</code></th>
			<th style="border: 1px solid black;"><code>freq(c)</code></th>
			<th style="border: 1px solid black;"><code>freq(m)</code></th>
			<th style="border: 1px solid black;"><code>|freq(c) - freq(m)|</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">b</td>
			<td style="border: 1px solid black;">y</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 0 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;仅由小写英文字母和数字组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 字母与数字各自关于字符表镜像，对每个无序镜像对累加频次绝对差。一次计数即可。
>
> 同一对 $(c,m)$ 与 $(m,c)$ 只算一次，需标记已访问。
>
> 先统计频次，再对每个未访问字符求镜像并累加 $|\textit{freq}(c)-\textit{freq}(m)|$，同时标记 $c$。
>
> 镜像不在串中时频次视为 $0$。

先用哈希表 $\textit{freq}$ 统计字符串 $s$ 中每个字符的出现次数。

再遍历 $\textit{freq}$ 中的每个键值对 $(c, v)$，其中 $c$ 是字符， $v$ 是它出现的次数。对每个字符 $c$，算出镜像字符 $m$，并计算 $|\textit{freq}(c) - \textit{freq}(m)|$。为避免同一镜像对被算两次，用哈希集合 $\textit{vis}$ 记录已经访问过的字符。

最后返回所有不同镜像对的绝对差之和。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $\Sigma$ 是 $s$ 中不同字符的集合。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Letters and digits mirror inside their own alphabets; we sum absolute frequency gaps over unordered mirror pairs. One count pass suffices.
>
> $(c,m)$ and $(m,c)$ are the same pair, so visited characters must be marked.
>
> Count frequencies, then for each unseen $c$ add $|\textit{freq}(c)-\textit{freq}(m)|$ and mark $c$.
>
> A missing mirror contributes frequency $0$.

We first use a hash table $\textit{freq}$ to count the frequency of each character in string $s$.

Then, we iterate over each key-value pair $(c, v)$ in $\textit{freq}$, where $c$ is the character and $v$ is the number of times character $c$ appears in string $s$. For each character $c$, we compute its mirror character $m$ and calculate $|\textit{freq}(c) - \textit{freq}(m)|$. To avoid counting mirror pairs twice, we use a hash set $\textit{vis}$ to track already-visited characters.

Finally, we return the sum of absolute differences over all distinct mirror pairs.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of string $s$, and $\Sigma$ is the set of distinct characters in string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["哈希表 freq 统计每个字符出现次数，建已访问集 vis"]
    A --> B["遍历 freq 中的字符 c"]
    B --> C{"c 已在 vis 中?"}
    C -->|"是"| B
    C -->|"否"| D["按字母表或数字表求镜像字符 m"]
    D --> E["累加差值 |freq[c] - freq[m]| 并把 c 与 m 记入 vis"]
    E --> B
    B -->|"遍历完成"| Z(["返回累计镜像频次距离 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3889 Mirror Frequency Distance.js](./3889%20Mirror%20Frequency%20Distance.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/mirror-frequency-distance/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function mirrorFrequency(s) {
    const freq = new Map();
    for (const c of s){
        freq.set(c, (freq.get(c) || 0) + 1);
    }
    let ans = 0;
    const vis = new Set();
    for (const [c, v] of freq.entries()){
        let m;
        if (/[a-z]/.test(c)) {
            m = String.fromCharCode('a'.charCodeAt(0) + 25 - (c.charCodeAt(0) - 'a'.charCodeAt(0)));
        } else {
            m = String(9 - Number(c));
        }
        if (vis.has(m)) {
            continue;
        }
        vis.add(c);
        const mv = freq.get(m) || 0;
        ans += Math.abs(v - mv);
    }
    return ans;
}
```

### Go

> 源码：[3889 Mirror Frequency Distance.go](./3889%20Mirror%20Frequency%20Distance.go)

```go
// @desc see:https://leetcode.com/problems/mirror-frequency-distance/description/

func mirrorFrequency(s string) int {
	freq := make(map[rune]int)
	for _, c := range s {
		freq[c]++
	}

	ans := 0
	vis := make(map[rune]bool)

	for c, v := range freq {
		var m rune
		if c >= 'a' && c <= 'z' {
			m = 'a' + 25 - (c - 'a')
		} else {
			m = '0' + (9 - (c - '0'))
		}

		if vis[m] {
			continue
		}
		vis[c] = true

		mv := freq[m]
		ans += abs(v - mv)
	}

	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3889 Mirror Frequency Distance.rs](./3889%20Mirror%20Frequency%20Distance.rs)

```rust
// @desc see:https://leetcode.com/problems/mirror-frequency-distance/description/

impl Solution {
    pub fn mirror_frequency(s: String) -> i32 {
        let mut counts = [0; 18];

        for c in s.into_bytes() {
            match c {
                b'0'..b'5' => counts[usize::from(c) - usize::from(b'0')] += 1,
                b'5'..=b'9' => counts[usize::from(b'9') - usize::from(c)] -= 1,
                b'a'..b'n' => counts[5 + usize::from(c) - usize::from(b'a')] += 1,
                _ => counts[5 + usize::from(b'z') - usize::from(c)] -= 1,
            }
        }

        counts.iter().copied().map(i32::abs).sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3889](https://leetcode.cn/problems/mirror-frequency-distance/description/) · [LeetCode #3889](https://leetcode.com/problems/mirror-frequency-distance/description/)。
