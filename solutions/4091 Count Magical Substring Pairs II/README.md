# [4091. 统计神奇子字符串对 II (Count Magical Substring Pairs II)](https://leetcode.cn/problems/count-magical-substring-pairs-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/count-magical-substring-pairs-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-magical-substring-pairs-ii/description/) | 源码：[JavaScript](./4091%20Count%20Magical%20Substring%20Pairs%20II.js) · [Go](./4091%20Count%20Magical%20Substring%20Pairs%20II.go) · [Rust](./4091%20Count%20Magical%20Substring%20Pairs%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 且仅由小写英文字母组成的字符串 <code>s</code>。</p>

<p>对于满足 <code>0 &lt;= i &lt;= j &lt; k &lt; n</code> 的每一个下标三元组 <code>(i, j, k)</code>，定义：</p>

<ul>
	<li><code>s1 = s[i..j]</code></li>
	<li><code>s2 = s[j + 1..k]</code></li>
</ul>

<p>如果 <code>s1</code> 中<strong>不同</strong>字符的数量<strong>等于</strong> <code>s2</code> 中<strong>不同</strong>字符的数量，则称这对<strong>子字符串</strong> <code>(s1, s2)</code> 是<strong>神奇</strong>的。</p>

<p>返回满足 <code>(s1, s2)</code> 是<strong>神奇</strong>对的<strong>三元组</strong> <code>(i, j, k)</code> 的数量。</p>

<p><strong>子字符串</strong>是字符串中连续的<b>非空</b>字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aba"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p dir="ltr">有 2 个有效的三元组：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">编号</th>
			<th scope="col" style="text-align:center;"><code>(i, j, k)</code></th>
			<th scope="col" style="text-align:center;"><code>s1</code></th>
			<th scope="col" style="text-align:center;"><code>s2</code></th>
			<th scope="col" style="text-align:center;"><code>distinct(s1)</code></th>
			<th scope="col" style="text-align:center;"><code>distinct(s2)</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">(0, 0, 1)</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">"b"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">(1, 1, 2)</td>
			<td style="text-align:center;">"b"</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "kkk"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p dir="ltr">有 4 个有效的三元组：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">编号</th>
			<th scope="col" style="text-align:center;"><code>(i, j, k)</code></th>
			<th scope="col" style="text-align:center;"><code>s1</code></th>
			<th scope="col" style="text-align:center;"><code>s2</code></th>
			<th scope="col" style="text-align:center;"><code>distinct(s1)</code></th>
			<th scope="col" style="text-align:center;"><code>distinct(s2)</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">(0, 0, 1)</td>
			<td style="text-align:center;">"k"</td>
			<td style="text-align:center;">"k"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">(0, 0, 2)</td>
			<td style="text-align:center;">"k"</td>
			<td style="text-align:center;">"kk"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">(0, 1, 2)</td>
			<td style="text-align:center;">"kk"</td>
			<td style="text-align:center;">"k"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">4</td>
			<td style="text-align:center;">(1, 1, 2)</td>
			<td style="text-align:center;">"k"</td>
			<td style="text-align:center;">"k"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcac"</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p dir="ltr">有 7 个有效的三元组：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">编号</th>
			<th scope="col" style="text-align:center;"><code>(i, j, k)</code></th>
			<th scope="col" style="text-align:center;"><code>s1</code></th>
			<th scope="col" style="text-align:center;"><code>s2</code></th>
			<th scope="col" style="text-align:center;"><code>distinct(s1)</code></th>
			<th scope="col" style="text-align:center;"><code>distinct(s2)</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">(0, 0, 1)</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">"b"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">(1, 1, 2)</td>
			<td style="text-align:center;">"b"</td>
			<td style="text-align:center;">"c"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">(2, 2, 3)</td>
			<td style="text-align:center;">"c"</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">4</td>
			<td style="text-align:center;">(3, 3, 4)</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">"c"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">5</td>
			<td style="text-align:center;">(0, 1, 3)</td>
			<td style="text-align:center;">"ab"</td>
			<td style="text-align:center;">"ca"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">6</td>
			<td style="text-align:center;">(0, 1, 4)</td>
			<td style="text-align:center;">"ab"</td>
			<td style="text-align:center;">"cac"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">7</td>
			<td style="text-align:center;">(1, 2, 4)</td>
			<td style="text-align:center;">"bc"</td>
			<td style="text-align:center;">"ac"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 按分割点把左右两边各扫一遍是 $O(n^2)$ 的。这里 $n$ 达到 $10^5$，不能再对每个 $j$ 重新扩展。仍然只需要知道：以某个位置结尾的子串里，不同字符数恰好为 $k$ 的有多少个。
>
> 以固定右端点结尾时，子串向左加长，不同字符数只会不降。因此“不超过 $k$”的最长后缀，比“不超过 $k-1$”的最长后缀，多出来的正好是不同字符数恰好为 $k$ 的那些后缀。
>
> 对每个上界 $k=1,\ldots,26$ 用双指针维护这个最长后缀，右端点只增、左端点只增。原串给出以每个下标结尾的个数，反转后再做一遍，给出从每个下标向右延伸的个数。分割点两侧按 $k$ 相乘后求和。

记 $f[r][k]$ 为以 $r$ 结尾、不同字符数不超过 $k$ 的最长子串的长度，并令 $f[r][0]=0$。以 $r$ 结尾的子串越长，不同字符数越多，所以长度不超过 $f[r][k]$ 的后缀，不同字符数都不超过 $k$。不同字符数恰好为 $k$ 的个数是 $f[r][k]-f[r][k-1]$。

对每个 $k\in[1,26]$ 做一次双指针。右端点 $r$ 从左向右移动，把 $s[r]$ 纳入窗口；窗口内不同字符数大于 $k$ 时，不断右移左端点，直到不超过 $k$。此时窗口就是以 $r$ 结尾、不同字符数不超过 $k$ 的最长子串， $f[r][k]$ 等于窗口长度。每个 $k$ 上左端点只增不减。

对原串算出的 $f$ 统计以某个下标结尾的子串。把 $s$ 反转后再计算一次。反转串中以 $n-2-j$ 结尾的子串，对应原串里从下标 $j+1$ 起向右延伸的子串。对每个分割点 $j$，枚举不同字符数 $k$，把两侧恰好为 $k$ 的个数相乘，加进答案。

时间复杂度 $O(|\Sigma|n)$，空间复杂度 $O(|\Sigma|n)$。其中 $n$ 是字符串长度， $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Scanning both sides of every split is $O(n^2)$. Here $n$ reaches $10^5$, so each $j$ cannot be expanded again from scratch. What is still needed is how many substrings ending at a given position have exactly $k$ distinct characters.
>
> Among substrings that end at a fixed index, extending further to the left never decreases the distinct count. The longest suffix with at most $k$ distinct characters is therefore longer than the longest suffix with at most $k-1$ by exactly the suffixes whose distinct count is $k$.
>
> For each upper bound $k=1,\ldots,26$, two pointers maintain that longest suffix. The right endpoint only moves forward, and so does the left endpoint. The original string gives the counts of substrings ending at each index. The same computation on the reversed string gives the counts of substrings that start at each index and extend to the right. Multiply the two sides for each $k$ and sum over the split points.

Let $f[r][k]$ be the length of the longest substring ending at $r$ with at most $k$ distinct characters, and set $f[r][0]=0$. A longer substring ending at $r$ has at least as many distinct characters, so every suffix of length at most $f[r][k]$ has at most $k$ distinct characters. The number of those suffixes with exactly $k$ distinct characters is $f[r][k]-f[r][k-1]$.

For each $k\in[1,26]$, run one two-pointer scan. Move the right endpoint $r$ from left to right and insert $s[r]$ into the window. While the window has more than $k$ distinct characters, move the left endpoint right until the count is at most $k$. The window is then the longest substring ending at $r$ with at most $k$ distinct characters, and $f[r][k]$ is its length. For each $k$ the left endpoint only moves forward.

The array computed on $s$ counts substrings that end at a given index. Reverse $s$ and compute the array again. A substring of the reversed string that ends at index $n-2-j$ corresponds to a substring of $s$ that starts at index $j+1$ and extends to the right. For each split $j$, iterate over the distinct count $k$, multiply the two sides' counts of substrings with exactly $k$ distinct characters, and add the product to the answer.

The time complexity is $O(|\Sigma|n)$, and the space complexity is $O(|\Sigma|n)$, where $n$ is the length of the string and $|\Sigma|=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长字符串 s"]) --> A["对 k = 1..26 用双指针求最多 k 种字符的最长后缀"]
    A --> B["作差得正向以 r 结尾且恰含 k 种字符的左串计数 f[r][k]"]
    B --> C["同理在反转串上求以 j+1 开头恰含 k 种字符的右串计数 g"]
    C --> D["枚举分割点 j 与字符数 k 累加 f[j][k] × g[j+1][k]"]
    D --> Z(["返回神奇子字符串对总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4091 Count Magical Substring Pairs II.js](./4091%20Count%20Magical%20Substring%20Pairs%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-magical-substring-pairs-ii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function countMagicalPairs(s) {
    const calc = (s)=>{
        const n = s.length;
        const f = Array.from({
            length: n
        }, ()=>new Array(27).fill(0));
        for(let k = 1; k <= 26; k++){
            const cnt = new Array(26).fill(0);
            let l = 0;
            let distinct = 0;
            for(let r = 0; r < n; r++){
                const c = s.charCodeAt(r) - 97;
                if (cnt[c]++ === 0) {
                    distinct++;
                }
                while(distinct > k){
                    if (--cnt[s.charCodeAt(l++) - 97] === 0) {
                        distinct--;
                    }
                }
                f[r][k] = r - l + 1;
            }
        }
        return f;
    };
    const n = s.length;
    const left = calc(s);
    const right = calc(s.split('').reverse().join(''));
    let ans = 0;
    for(let j = 0; j < n - 1; j++){
        const r = n - 2 - j;
        for(let k = 1; k <= 26; k++){
            ans += (left[j][k] - left[j][k - 1]) * (right[r][k] - right[r][k - 1]);
        }
    }
    return ans;
}
```

### Go

> 源码：[4091 Count Magical Substring Pairs II.go](./4091%20Count%20Magical%20Substring%20Pairs%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-magical-substring-pairs-ii/description/

func calc(s string) [][]int64 {
	n := len(s)
	f := make([][]int64, n)
	for i := range f {
		f[i] = make([]int64, 27)
	}
	for k := 1; k <= 26; k++ {
		var cnt [26]int
		l, distinct := 0, 0
		for r := 0; r < n; r++ {
			c := s[r] - 'a'
			if cnt[c] == 0 {
				distinct++
			}
			cnt[c]++
			for distinct > k {
				c = s[l] - 'a'
				cnt[c]--
				if cnt[c] == 0 {
					distinct--
				}
				l++
			}
			f[r][k] = int64(r - l + 1)
		}
	}
	return f
}

func countMagicalPairs(s string) int64 {
	n := len(s)
	left := calc(s)
	b := []byte(s)
	for i, j := 0, n-1; i < j; i, j = i+1, j-1 {
		b[i], b[j] = b[j], b[i]
	}
	right := calc(string(b))
	var ans int64
	for j := 0; j < n-1; j++ {
		r := n - 2 - j
		for k := 1; k <= 26; k++ {
			ans += (left[j][k] - left[j][k-1]) *
				(right[r][k] - right[r][k-1])
		}
	}
	return ans
}
```

### Rust

> 源码：[4091 Count Magical Substring Pairs II.rs](./4091%20Count%20Magical%20Substring%20Pairs%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-magical-substring-pairs-ii/description/

impl Solution {
    pub fn count_magical_pairs(s: String) -> i64 {
        fn calc(b: &[u8]) -> Vec<[i64; 27]> {
            let n = b.len();
            let mut f = vec![[0i64; 27]; n];
            for k in 1..=26 {
                let mut cnt = [0usize; 26];
                let (mut l, mut distinct) = (0usize, 0usize);
                for r in 0..n {
                    let c = (b[r] - b'a') as usize;
                    if cnt[c] == 0 {
                        distinct += 1;
                    }
                    cnt[c] += 1;
                    while distinct > k {
                        let lc = (b[l] - b'a') as usize;
                        cnt[lc] -= 1;
                        if cnt[lc] == 0 {
                            distinct -= 1;
                        }
                        l += 1;
                    }
                    f[r][k] = (r - l + 1) as i64;
                }
            }
            f
        }

        let b = s.as_bytes();
        let n = b.len();
        if n < 2 {
            return 0;
        }
        let left = calc(b);
        let mut rev = b.to_vec();
        rev.reverse();
        let right = calc(&rev);

        let mut ans = 0i64;
        for j in 0..n - 1 {
            let r = n - 2 - j;
            for k in 1..=26 {
                ans += (left[j][k] - left[j][k - 1]) * (right[r][k] - right[r][k - 1]);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4091](https://leetcode.cn/problems/count-magical-substring-pairs-ii/description/) · [LeetCode #4091](https://leetcode.com/problems/count-magical-substring-pairs-ii/description/)。
