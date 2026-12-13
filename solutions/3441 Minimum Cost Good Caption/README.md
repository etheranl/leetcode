# [3441. 变成好标题的最少代价 (Minimum Cost Good Caption)](https://leetcode.cn/problems/minimum-cost-good-caption/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-good-caption/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-good-caption/description/) | 源码：[JavaScript](./3441%20Minimum%20Cost%20Good%20Caption.js) · [Go](./3441%20Minimum%20Cost%20Good%20Caption.go) · [Rust](./3441%20Minimum%20Cost%20Good%20Caption.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的字符串&nbsp;<code>caption</code>&nbsp;。如果字符串中 <strong>每一个</strong>&nbsp;字符都位于连续出现 <strong>至少 3 次</strong>&nbsp;的组中，那么我们称这个字符串是 <strong>好</strong>&nbsp;标题。</p>

<p>比方说：</p>

<ul>
	<li><code>"aaabbb"</code>&nbsp;和&nbsp;<code>"aaaaccc"</code>&nbsp;都是 <strong>好</strong>&nbsp;标题。</li>
	<li><code>"aabbb"</code> 和&nbsp;<code>"ccccd"</code>&nbsp;都 <strong>不是</strong>&nbsp;好标题。</li>
</ul>

<p>你可以对字符串执行以下操作 <strong>任意</strong>&nbsp;次：</p>

<p>选择一个下标&nbsp;<code>i</code>（其中&nbsp;<code>0 &lt;= i &lt; n</code>&nbsp;）然后将该下标处的字符变为：</p>

<ul>
	<li>该字符在字母表中 <strong>前</strong>&nbsp;一个字母（前提是&nbsp;<code>caption[i] != 'a'</code>&nbsp;）</li>
	<li>该字符在字母表中 <strong>后</strong>&nbsp;一个字母（<code>caption[i] != 'z'</code>&nbsp;）</li>
</ul>

<p>你的任务是用 <strong>最少</strong>&nbsp;操作次数将&nbsp;<code>caption</code>&nbsp;变为 <strong>好</strong>&nbsp;标题。如果存在 <strong>多种</strong>&nbsp;好标题，请返回它们中 <strong>字典序最小</strong>&nbsp;的一个。如果 <strong>无法</strong>&nbsp;得到好标题，请你返回一个空字符串&nbsp;<code>""</code>&nbsp;。</p>
在字符串 <code>a</code>&nbsp;和 <code>b</code>&nbsp;中，如果两个字符串第一个不同的字符处，字符串&nbsp;<code>a</code>&nbsp;的字母比 <code>b</code>&nbsp;的字母在字母表里出现的顺序更早，那么我们称字符串 <code>a</code>&nbsp;的 <strong>字典序</strong>&nbsp;比 <code>b</code>&nbsp;<strong>小</strong>&nbsp;。如果两个字符串前&nbsp;<code>min(a.length, b.length)</code>&nbsp;个字符都相同，那么较短的一个字符串字典序比另一个字符串小。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>caption = "cdcd"</span></p>

<p><span class="example-io"><b>输出：</b>"cccc"</span></p>

<p><strong>解释：</strong></p>

<p>无法用少于 2 个操作将字符串变为好标题。2 次操作得到好标题的方案包括：</p>

<ul>
	<li><code>"dddd"</code>&nbsp;：将&nbsp;<code>caption[0]</code>&nbsp;和&nbsp;<code>caption[2]</code>&nbsp;变为它们后一个字符&nbsp;<code>'d'</code>&nbsp;。</li>
	<li><code>"cccc"</code>&nbsp;：将&nbsp;&nbsp;<code>caption[1]</code> 和&nbsp;<code>caption[3]</code>&nbsp;变为它们前一个字符&nbsp;<code>'c'</code>&nbsp;。</li>
</ul>

<p>由于&nbsp;<code>"cccc"</code>&nbsp;字典序比&nbsp;<code>"dddd"</code>&nbsp;小，所以返回&nbsp;<code>"cccc"</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>caption = "aca"</span></p>

<p><span class="example-io"><b>输出：</b>"aaa"</span></p>

<p><b>解释：</b></p>

<p>无法用少于 2 个操作将字符串变为好标题。2 次操作得到好标题的方案包括：</p>

<ul>
	<li>操作 1：将&nbsp;<code>caption[1]</code>&nbsp;变为&nbsp;<code>'b'</code>&nbsp;，<code>caption = "aba"</code>&nbsp;。</li>
	<li>操作 2：将&nbsp;<code>caption[1]</code>&nbsp;变为&nbsp;<code>'a'</code>&nbsp;，<code>caption = "aaa"</code>&nbsp;。</li>
</ul>

<p>所以返回&nbsp;<code>"aaa"</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>caption = "bc"</span></p>

<p><span class="example-io"><b>输出：</b>""</span></p>

<p><strong>解释：</strong></p>

<p>由于字符串的长度小于 3 ，无法将字符串变为好标题。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= caption.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>caption</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 好标题要求每个字符都落在一段长度至少为 $3$ 的连续相同段中。修改一个字母的代价为字母表距离， $n\le 5\times 10^4$。
>
> 一段可以比 $3$ 更长，但太长不如拆成若干段。决策是「从位置 $i$ 开始下一段涂成字母 $c$、长度为 $L\ge 3$」。
>
> DP $f[i][c]$ 表示从 $i$ 做到结尾、且当前段字母为 $c$ 的最小代价；转移枚举下一段长度与字母。为复原字典序最小串，再记录前驱。滚动或按段长优化后可达线性对数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A good caption partitions the string into runs of identical letters of length at least $3$. Changing a letter costs alphabet distance, and $n\le 5\times 10^4$.
>
> A run may be longer than $3$, but an overly long run can be split. The decision at $i$ is the next run's letter $c$ and length $L\ge 3$.
>
> DP $f[i][c]$ is the minimum cost from $i$ onward with the current run letter $c$. Transitions enumerate the next run; predecessors reconstruct the lexicographically smallest string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 caption"]) --> A{"长度 n 小于 3?"}
    A -->|"是"| B(["无解，返回空串"])
    A -->|"否"| C["倒序计算 dpCost[i][c] 维护同字符段长 ≥ 3 最小代价"]
    C --> D["比较延续当前段或新开长为 3 后缀，取最小且字典序更优"]
    D --> E["记录每步最优字母与段长"]
    E --> F["从位置 0 按转移链回溯拼接结果"]
    F --> Z(["返回最小代价好标题"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3441 Minimum Cost Good Caption.js](./3441%20Minimum%20Cost%20Good%20Caption.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-good-caption/description/
 */

/**
 * @param {string} caption
 * @return {string}
 */
var minCostGoodCaption = function(caption) {
    const n = caption.length;
    if (n < 3) return '';
    const cap = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        cap[i] = caption.charCodeAt(i) - 97;
    }

    const rows = n - 2;
    const dpCost = new Int32Array(rows * 26);
    const dpLen = new Uint8Array(rows * 26);
    const mnCost = new Int32Array(rows);
    const mnChar = new Uint8Array(rows);

    for (let i = rows - 1; i >= 0; i--) {
        const base = i * 26;
        let bestC = 0x7fffffff;
        let bestJ = 0;
        const c0 = cap[i];
        const c1 = cap[i + 1];
        const c2 = cap[i + 2];
        for (let j = 0; j < 26; j++) {
            const d0 = c0 >= j ? c0 - j : j - c0;
            let cost;
            let len;
            if (i === rows - 1) {
                const d1 = c1 >= j ? c1 - j : j - c1;
                const d2 = c2 >= j ? c2 - j : j - c2;
                cost = d0 + d1 + d2;
                len = 3;
            } else {
                cost = dpCost[base + 26 + j] + d0;
                len = 1;
                if (i + 3 < rows) {
                    const d1 = c1 >= j ? c1 - j : j - c1;
                    const d2 = c2 >= j ? c2 - j : j - c2;
                    const cand = mnCost[i + 3] + d0 + d1 + d2;
                    if (cand < cost || (cand === cost && mnChar[i + 3] < j)) {
                        cost = cand;
                        len = 3;
                    }
                }
            }
            dpCost[base + j] = cost;
            dpLen[base + j] = len;
            if (cost < bestC) {
                bestC = cost;
                bestJ = j;
            }
        }
        mnCost[i] = bestC;
        mnChar[i] = bestJ;
    }

    const out = new Array(n);
    let i = 0;
    let j = mnChar[0];
    let l = 1;
    while (i < n) {
        if (l === 3) {
            j = mnChar[i];
        }
        l = dpLen[i * 26 + j];
        const ch = String.fromCharCode(97 + j);
        for (let k = 0; k < l; k++) {
            out[i + k] = ch;
        }
        i += l;
    }
    return out.join('');
};
```

### Go

> 源码：[3441 Minimum Cost Good Caption.go](./3441%20Minimum%20Cost%20Good%20Caption.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-good-caption/description/

import (
	"bytes"
	"math"
	"slices"
)
func minCostGoodCaption(s string) string {
	n := len(s)
	if n < 3 {
		return ""
	}

	f := make([]int, n+1)
	f[n-1], f[n-2] = math.MaxInt/2, math.MaxInt/2
	t := make([]byte, n+1)
	size := make([]uint8, n)

	for i := n - 3; i >= 0; i-- {
		sub := []byte(s[i : i+3])
		slices.Sort(sub)
		a, b, c := sub[0], sub[1], sub[2]
		s3 := int(t[i+3])
		res := f[i+3] + int(c-a)
		mask := int(b)<<24 | s3<<16 | s3<<8 | s3 // 4 个 byte 压缩成一个 int，方便比较字典序
		size[i] = 3

		if i+4 <= n {
			sub := []byte(s[i : i+4])
			slices.Sort(sub)
			a, b, c, d := sub[0], sub[1], sub[2], sub[3]
			s4 := int(t[i+4])
			res4 := f[i+4] + int(c-a+d-b)
			mask4 := int(b)<<24 | int(b)<<16 | s4<<8 | s4
			if res4 < res || res4 == res && mask4 < mask {
				res, mask = res4, mask4
				size[i] = 4
			}
		}

		if i+5 <= n {
			sub := []byte(s[i : i+5])
			slices.Sort(sub)
			a, b, c, d, e := sub[0], sub[1], sub[2], sub[3], sub[4]
			res5 := f[i+5] + int(d-a+e-b)
			mask5 := int(c)<<24 | int(c)<<16 | int(c)<<8 | int(t[i+5])
			if res5 < res || res5 == res && mask5 < mask {
				res, mask = res5, mask5
				size[i] = 5
			}
		}

		f[i] = res
		t[i] = byte(mask >> 24)
	}

	ans := make([]byte, 0, n)
	for i := 0; i < n; i += int(size[i]) {
		ans = append(ans, bytes.Repeat([]byte{t[i]}, int(size[i]))...)
	}
	return string(ans)
}

func minCostGoodCaption3(s string) string {
	n := len(s)
	if n < 3 {
		return ""
	}

	f := make([]int, n+1)
	f[n-1], f[n-2] = math.MaxInt/2, math.MaxInt/2
	t := make([]byte, n+1)
	size := make([]uint8, n)

	for i := n - 3; i >= 0; i-- {
		sub := []byte(s[i : i+3])
		slices.Sort(sub)
		a, b, c := sub[0], sub[1], sub[2]
		s3 := int(t[i+3])
		res := []int{f[i+3] + int(c-a), int(b), s3, s3, s3}
		size[i] = 3

		if i+4 <= n {
			sub := []byte(s[i : i+4])
			slices.Sort(sub)
			a, b, c, d := sub[0], sub[1], sub[2], sub[3]
			s4 := int(t[i+4])
			tp := []int{f[i+4] + int(c-a+d-b), int(b), int(b), s4, s4}
			if slices.Compare(tp, res) < 0 {
				res = tp
				size[i] = 4
			}
		}

		if i+5 <= n {
			sub := []byte(s[i : i+5])
			slices.Sort(sub)
			a, b, c, d, e := sub[0], sub[1], sub[2], sub[3], sub[4]
			tp := []int{f[i+5] + int(d-a+e-b), int(c), int(c), int(c), int(t[i+5])}
			if slices.Compare(tp, res) < 0 {
				res = tp
				size[i] = 5
			}
		}

		f[i] = res[0]
		t[i] = byte(res[1])
	}

	ans := make([]byte, 0, n)
	for i := 0; i < n; i += int(size[i]) {
		ans = append(ans, bytes.Repeat([]byte{t[i]}, int(size[i]))...)
	}
	return string(ans)
}

func minCostGoodCaption2(s string) string {
	n := len(s)
	if n < 3 {
		return ""
	}

	f := make([][26]int, n+1)
	minJ := make([]int, n+1)
	nxt := make([][26]int, n+1)
	for i := n - 1; i >= 0; i-- {
		mn := math.MaxInt
		for j := 0; j < 26; j++ {
			res := f[i+1][j] + abs(int(s[i]-'a')-j)
			res2 := math.MaxInt
			if i <= n-6 {
				res2 = f[i+3][minJ[i+3]] + abs(int(s[i]-'a')-j) + abs(int(s[i+1]-'a')-j) + abs(int(s[i+2]-'a')-j)
			}
			if res2 < res || res2 == res && minJ[i+3] < j {
				res = res2
				nxt[i][j] = minJ[i+3]
			} else {
				nxt[i][j] = j
			}
			f[i][j] = res
			if res < mn {
				mn = res
				minJ[i] = j
			}
		}
	}

	ans := make([]byte, n)
	i, j := 0, minJ[0]
	for i < n {
		ans[i] = 'a' + byte(j)
		k := nxt[i][j]
		if k == j {
			i++
		} else {
			ans[i+1] = ans[i]
			ans[i+2] = ans[i]
			i += 3
			j = k
		}
	}
	return string(ans)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

func minCostGoodCaption1(s string) string {
	n := len(s)
	if n < 3 {
		return ""
	}

	memo := make([][27]int, n)
	from := make([][27]int, n)
	for i := range memo {
		for j := range memo[i] {
			memo[i][j] = -1
		}
	}
	var dfs func(int, int) int
	dfs = func(i, j int) (res int) {
		if i == n {
			return
		}
		p := &memo[i][j]
		if *p != -1 {
			return *p
		}
		defer func() { *p = res }()

		x := int(s[i] - 'a')

		if i > n-3 {
			from[i][j] = j
			return dfs(i+1, j) + abs(x-j)
		}

		res = math.MaxInt
		for k := range 26 {
			var r int
			if k == j {
				r = dfs(i+1, k) + abs(x-k)
			} else {
				r = dfs(i+3, k) + abs(x-k) + abs(int(s[i+1]-'a')-k) + abs(int(s[i+2]-'a')-k)
			}
			if r < res {
				res = r
				from[i][j] = k
			}
		}
		return
	}
	dfs(0, 26)

	ans := make([]byte, n)
	i, j := 0, 26
	for i < n {
		k := from[i][j]
		ans[i] = 'a' + byte(k)
		if k == j {
			i++
		} else {
			ans[i+1] = ans[i]
			ans[i+2] = ans[i+1]
			i += 3
			j = k
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[3441 Minimum Cost Good Caption.rs](./3441%20Minimum%20Cost%20Good%20Caption.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-good-caption/description/

impl Solution {
    pub fn min_cost_good_caption(caption: String) -> String {
        let s = caption.as_bytes();
        let n = s.len();
        if n < 3 {
            return String::new();
        }

        let mut f = vec![0i32; n + 1];
        f[n - 1] = i32::MAX / 2;
        f[n - 2] = i32::MAX / 2;
        let mut t = vec![0u8; n + 1];
        let mut size = vec![0u8; n];

        for i in (0..=n - 3).rev() {
            let mut sub3 = [s[i], s[i + 1], s[i + 2]];
            sub3.sort_unstable();
            let s3 = t[i + 3] as u32;
            let mut res = f[i + 3] + (sub3[2] - sub3[0]) as i32;
            let mut mask = ((sub3[1] as u32) << 24) | (s3 << 16) | (s3 << 8) | s3;
            size[i] = 3;

            if i + 4 <= n {
                let mut sub4 = [s[i], s[i + 1], s[i + 2], s[i + 3]];
                sub4.sort_unstable();
                let s4 = t[i + 4] as u32;
                let res4 = f[i + 4] + (sub4[2] - sub4[0] + sub4[3] - sub4[1]) as i32;
                let mask4 = ((sub4[1] as u32) << 24) | ((sub4[1] as u32) << 16) | (s4 << 8) | s4;
                if res4 < res || (res4 == res && mask4 < mask) {
                    res = res4;
                    mask = mask4;
                    size[i] = 4;
                }
            }

            if i + 5 <= n {
                let mut sub5 = [s[i], s[i + 1], s[i + 2], s[i + 3], s[i + 4]];
                sub5.sort_unstable();
                let res5 = f[i + 5] + (sub5[3] - sub5[0] + sub5[4] - sub5[1]) as i32;
                let mask5 = ((sub5[2] as u32) << 24)
                    | ((sub5[2] as u32) << 16)
                    | ((sub5[2] as u32) << 8)
                    | (t[i + 5] as u32);
                if res5 < res || (res5 == res && mask5 < mask) {
                    res = res5;
                    mask = mask5;
                    size[i] = 5;
                }
            }

            f[i] = res;
            t[i] = (mask >> 24) as u8;
        }

        let mut ans = Vec::with_capacity(n);
        let mut i = 0;
        while i < n {
            let sz = size[i] as usize;
            for _ in 0..sz {
                ans.push(t[i]);
            }
            i += sz;
        }
        String::from_utf8(ans).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3441](https://leetcode.cn/problems/minimum-cost-good-caption/description/) · [LeetCode #3441](https://leetcode.com/problems/minimum-cost-good-caption/description/)。
