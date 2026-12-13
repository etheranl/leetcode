# [3817. 数字字符串中的好索引 (Good Indices in a Digit String) 🔒](https://leetcode.cn/problems/good-indices-in-a-digit-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/good-indices-in-a-digit-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/good-indices-in-a-digit-string/description/) | 源码：[JavaScript](./3817%20Good%20Indices%20in%20a%20Digit%20String.js) · [Go](./3817%20Good%20Indices%20in%20a%20Digit%20String.go) · [Rust](./3817%20Good%20Indices%20in%20a%20Digit%20String.rs)

## 题目描述

<p>给定一个由数字组成的字符串&nbsp;<code>s</code>。</p>

<p>如果存在一个 <span data-keyword="substring-nonempty">子串</span>，它以索引 <code>i</code> 结尾并且等于 <code>i</code> 的十进制表示，则称索引 <code>i</code> 为好索引。</p>

<p>返回一个包含所有好索引的整数数组，并按 <strong>升序排列</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "0234567890112"</span></p>

<p><span class="example-io"><b>输出：</b>[0,11,12]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>
	<p>在索引 0 处，索引的十进制表示为 <code>"0"</code>。子串 <code>s[0]</code> 是 <code>"0"</code>，匹配成功，所以索引 <code>0</code> 是好的。</p>
	</li>
	<li>
	<p>在索引 11 处，索引的十进制表示是&nbsp;<code>"11"</code>。子串&nbsp;<code>s[10..11]</code>&nbsp;是&nbsp;<code>"11"</code>，匹配成功，所以索引&nbsp;<code>11</code>&nbsp;是好的。</p>
	</li>
	<li>
	<p>在索引 12&nbsp;处，索引的十进制表示是 <code>"12"</code>。子串&nbsp;<code>s[11..12]</code>&nbsp;是&nbsp;<code>"12"</code>，匹配成功，所以索引&nbsp;<code>12</code>&nbsp;是好的。</p>
	</li>
</ul>

<p>没有其他索引在其结束处有一个子串等于其十进制表示。因此，答案是&nbsp;<code>[0, 11, 12]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "01234"</span></p>

<p><span class="example-io"><b>输出：</b>[0,1,2,3,4]</span></p>

<p><strong>解释：</strong></p>

<p>对于 0 到 4 的每个索引&nbsp;<code>i</code>，<code>i</code>&nbsp;的十进制表示都是单个数字，并且子串&nbsp;<code>s[i]</code>&nbsp;匹配这个数字。</p>

<p>因此，每个索引都存在一个有效的子字符串，使得所有索引都是好的。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "12345"</span></p>

<p><span class="example-io"><b>输出：</b>[]</span></p>

<p><strong>解释：</strong></p>

<p>没有索引的子字符串以它结尾并与它的十进制表示匹配。</p>

<p>因此，没有好索引，结果是一个空数组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含&nbsp;<code>'0'</code> 到&nbsp;<code>'9'</code>&nbsp;的数字。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 下标 $i$ 为好下标，当且仅当以 $i$ 结尾的某子串恰好等于 $i$ 的十进制写法。 $|s| \le 10^5$，而 $i$ 的十进制长度至多 $6$。
>
> 对每个 $i$ 只需比较长度为 $|\textit{str}(i)|$ 的后缀，不必枚举全部子串。
>
> 因此遍历每个下标，取 $s[i+1-k:i+1]$ 与 $\textit{str}(i)$ 比较即可。
>
> 总比较量为 $O(n)$ 量级，满足约束。

我们注意到，字符串 $s$ 的长度最大为 $10^5$，而索引 $i$ 的十进制表示的长度最多为 $6$（因为 $10^5$ 的十进制表示为 $100000$，长度为 $6$）。因此，我们只需要检查每个索引 $i$ 的十进制表示对应的子串是否与之相等。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Index $i$ is good iff some substring ending at $i$ equals the decimal writing of $i$. $|s| \le 10^5$, yet that writing has length at most $6$.
>
> For each $i$ it suffices to compare a suffix of length $|\textit{str}(i)|$; other substrings cannot match.
>
> We scan every index and test $s[i+1-k:i+1]$ against $\textit{str}(i)$.
>
> The total comparison work is linear in $n$.

We observe that the maximum length of string $s$ is $10^5$, and the length of the decimal representation of index $i$ is at most $6$ (since the decimal representation of $10^5$ is $100000$, which has a length of $6$). Therefore, we only need to check for each index $i$ whether the substring corresponding to its decimal representation is equal to it.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 s"]) --> A["初始化答案数组 ans"]
    A --> B["遍历下标 i = 0 至 n - 1"]
    B --> C["取 i 的十进制字符串 t 与长度 k"]
    C --> D{"子串 s[i+1-k .. i+1] 等于 t?"}
    D -->|"是"| E["将下标 i 加入 ans"]
    D -->|"否"| B
    E --> B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3817 Good Indices in a Digit String.js](./3817%20Good%20Indices%20in%20a%20Digit%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/good-indices-in-a-digit-string/description/
 */

function goodIndices(s) {
    const ans = [];
    for(let i = 0; i < s.length; i++){
        const t = String(i);
        const k = t.length;
        if (s.slice(i + 1 - k, i + 1) === t) {
            ans.push(i);
        }
    }
    return ans;
}
```

### Go

> 源码：[3817 Good Indices in a Digit String.go](./3817%20Good%20Indices%20in%20a%20Digit%20String.go)

```go
// @desc see:https://leetcode.com/problems/good-indices-in-a-digit-string/description/

func goodIndices(s string) (ans []int) {
	for i := range s {
		t := strconv.Itoa(i)
		k := len(t)
		if s[i+1-k:i+1] == t {
			ans = append(ans, i)
		}
	}
	return
}
```

### Rust

> 源码：[3817 Good Indices in a Digit String.rs](./3817%20Good%20Indices%20in%20a%20Digit%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/good-indices-in-a-digit-string/description/

impl Solution {
    pub fn good_indices(s: String) -> Vec<i32> {
        let bytes = s.as_bytes();
        let mut ans = Vec::new();
        for i in 0..bytes.len() {
            let t = i.to_string();
            let k = t.len();
            if &bytes[i + 1 - k..=i] == t.as_bytes() {
                ans.push(i as i32);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3817](https://leetcode.cn/problems/good-indices-in-a-digit-string/description/) · [LeetCode #3817](https://leetcode.com/problems/good-indices-in-a-digit-string/description/)。
