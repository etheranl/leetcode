# [3692. 众数频率字符 (Majority Frequency Characters)](https://leetcode.cn/problems/majority-frequency-characters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/majority-frequency-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/majority-frequency-characters/description/) | 源码：[JavaScript](./3692%20Majority%20Frequency%20Characters.js) · [Go](./3692%20Majority%20Frequency%20Characters.go) · [Rust](./3692%20Majority%20Frequency%20Characters.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code>。</p>

<p>对于一个值 <code>k</code>，<strong>频率组</strong> 是在 <code>s</code> 中恰好出现 <code>k</code> 次的字符集合。</p>

<p><strong>众数频率组</strong> 是包含 <strong>不同&nbsp;</strong>字符数量最多的频率组。</p>

<p>返回一个字符串，包含众数频率组中的所有字符，字符的顺序 <strong>不限&nbsp;</strong>。如果两个或多个频率组的大小并列最大，则选择其频率 <code>k</code> <strong>较大&nbsp;</strong>的那个组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "aaabbbccdddde"</span></p>

<p><strong>输出:</strong> <span class="example-io">"ab"</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">频率 (k)</th>
			<th style="border: 1px solid black;">组中不同字符</th>
			<th style="border: 1px solid black;">组大小</th>
			<th style="border: 1px solid black;">是否众数?</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">{d}</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">{a, b}</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><strong>是</strong></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">{c}</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">{e}</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
	</tbody>
</table>

<p>字符 <code>'a'</code> 和 <code>'b'</code> 的频率相同，都为 3，它们在众数频率组中。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abcd"</span></p>

<p><strong>输出:</strong> <span class="example-io">"abcd"</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">频率 (k)</th>
			<th style="border: 1px solid black;">组中不同字符</th>
			<th style="border: 1px solid black;">组大小</th>
			<th style="border: 1px solid black;">是否众数?</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">{a, b, c, d}</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;"><strong>是</strong></td>
		</tr>
	</tbody>
</table>

<p>所有字符的频率都相同，都为 1，它们都在众数频率组中。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "pfpfgi"</span></p>

<p><strong>输出:</strong> <span class="example-io">"fp"</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">频率 (k)</th>
			<th style="border: 1px solid black;">组中不同字符</th>
			<th style="border: 1px solid black;">组大小</th>
			<th style="border: 1px solid black;">是否众数?</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">{p, f}</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><strong>是</strong></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">{g, i}</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">否 (组大小并列，选择频率更大的 k = 2)</td>
		</tr>
	</tbody>
</table>

<p>字符 <code>'p'</code> 和 <code>'f'</code> 的频率相同，都为 2，它们在众数频率组中。频率为 1 的组大小并列，但我们选择频率更高的组 2。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 按出现次数分组，取人数最多的频率组；并列时取频率更大的组。两次哈希即可。
>
> $\textit{cnt}$ 统计字符次数， $f[v]$ 收集次数为 $v$ 的字符。扫描 $f$ 维护最大组大小及对应频率。
>
> 将该组字符拼接返回。组内顺序不影响题目判定。

我们先用一个数组或哈希表 $\textit{cnt}$ 统计字符串中每个字符的出现频率。然后，我们再用一个哈希表 $f$，将出现频率 $k$ 相同的字符放在同一个列表中，即 $f[k]$ 存储所有出现频率为 $k$ 的字符。

接下来，我们遍历哈希表 $f$，找到组大小最大的频率组。如果有多个频率组的大小并列最大，则选择其频率 $k$ 较大的那个组。最后，我们将该频率组中的所有字符连接成一个字符串并返回。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution: Hash Table

> **Thinking**
>
> Group characters by frequency, keep the largest group, and on a tie keep the larger frequency. Two maps suffice.
>
> $\textit{cnt}$ counts characters; $f[v]$ collects those with count $v$. A scan of $f$ tracks the best group size and its frequency.
>
> Concatenate that group. Internal order is irrelevant.

We first use an array or hash table $\textit{cnt}$ to count the frequency of each character in the string. Then, we use another hash table $f$ to group characters with the same frequency $k$ into the same list, i.e., $f[k]$ stores all characters with frequency $k$.

Next, we iterate through the hash table $f$ to find the frequency group with the maximum group size. If multiple frequency groups have the same maximum size, we choose the one with the larger frequency $k$. Finally, we concatenate all characters in that frequency group into a string and return it.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["哈希表 cnt 统计每个字符出现次数"]
    A --> B["按次数 v 反向分组入表 f[v]"]
    B --> C["遍历 f 比较组大小与对应频率 v"]
    C --> D{"组更大或同大但频率更高?"}
    D -->|"是"| E["更新最优组答案字符串"]
    D -->|"否"| F{"所有频率组遍历完毕?"}
    E --> F
    F -->|"否"| C
    F -->|"是"| Z(["返回众数频率字符组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3692 Majority Frequency Characters.js](./3692%20Majority%20Frequency%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/majority-frequency-characters/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function majorityFrequencyGroup(s) {
    const cnt = {};
    for (const c of s){
        cnt[c] = (cnt[c] || 0) + 1;
    }
    const f = new Map();
    for (const [c, v] of Object.entries(cnt)){
        if (!f.has(v)) {
            f.set(v, []);
        }
        f.get(v).push(c);
    }
    let [mx, mv] = [
        0,
        0
    ];
    let ans = '';
    f.forEach((cs, v)=>{
        if (mx < cs.length || mx == cs.length && mv < v) {
            mx = cs.length;
            mv = v;
            ans = cs.join('');
        }
    });
    return ans;
}
```

### Go

> 源码：[3692 Majority Frequency Characters.go](./3692%20Majority%20Frequency%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/majority-frequency-characters/description/

func majorityFrequencyGroup(s string) string {
	cnt := make([]int, 26)
	for _, c := range s {
		cnt[c-'a']++
	}

	f := make(map[int][]byte)
	for i, v := range cnt {
		if v > 0 {
			f[v] = append(f[v], byte('a'+i))
		}
	}

	mx, mv := 0, 0
	var ans []byte
	for v, cs := range f {
		if len(cs) > mx || (len(cs) == mx && v > mv) {
			mx = len(cs)
			mv = v
			ans = cs
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[3692 Majority Frequency Characters.rs](./3692%20Majority%20Frequency%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/majority-frequency-characters/description/

impl Solution {
    pub fn majority_frequency_group(s: String) -> String {
        let mut counts = [0_u8; 26];

        for c in s.into_bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        let mut groups = [const { String::new() }; 100];

        (b'a'..).zip(&counts).for_each(|(c, &count)| {
            if let Some(group) = groups.get_mut(usize::from(count).wrapping_sub(1)) {
                group.push(char::from(c));
            }
        });

        groups.into_iter().fold(
            String::new(),
            |result, group| {
                if group.len() < result.len() { result } else { group }
            },
        )
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3692](https://leetcode.cn/problems/majority-frequency-characters/description/) · [LeetCode #3692](https://leetcode.com/problems/majority-frequency-characters/description/)。
