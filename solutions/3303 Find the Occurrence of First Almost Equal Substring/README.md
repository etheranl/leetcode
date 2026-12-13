# [3303. 第一个几乎相等子字符串的下标 (Find the Occurrence of First Almost Equal Substring)](https://leetcode.cn/problems/find-the-occurrence-of-first-almost-equal-substring/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`字符串匹配`、`KMP 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-occurrence-of-first-almost-equal-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/description/) | 源码：[JavaScript](./3303%20Find%20the%20Occurrence%20of%20First%20Almost%20Equal%20Substring.js) · [Go](./3303%20Find%20the%20Occurrence%20of%20First%20Almost%20Equal%20Substring.go) · [Rust](./3303%20Find%20the%20Occurrence%20of%20First%20Almost%20Equal%20Substring.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>s</code>&nbsp;和&nbsp;<code>pattern</code>&nbsp;。</p>

<p>如果一个字符串&nbsp;<code>x</code>&nbsp;修改 <strong>至多</strong>&nbsp;一个字符会变成 <code>y</code>&nbsp;，那么我们称它与&nbsp;<code>y</code> <strong>几乎相等</strong>&nbsp;。</p>

<p>请你返回 <code>s</code>&nbsp;中下标 <strong>最小</strong>&nbsp;的&nbsp;<span data-keyword="substring-nonempty">子字符串</span>&nbsp;，它与 <code>pattern</code>&nbsp;<strong>几乎相等</strong>&nbsp;。如果不存在，返回 <code>-1</code>&nbsp;。</p>

<p><strong>子字符串</strong> 是字符串中的一个 <strong>非空</strong>、连续的字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "abcdefg", pattern = "bcdffg"</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>将子字符串&nbsp;<code>s[1..6] == "bcdefg"</code>&nbsp;中&nbsp;<code>s[4]</code>&nbsp;变为 <code>"f"</code>&nbsp;，得到&nbsp;<code>"bcdffg"</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "ababbababa", pattern = "bacaba"</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><b>解释：</b></p>

<p>将子字符串&nbsp;<code>s[4..9] == "bababa"</code>&nbsp;中 <code>s[6]</code>&nbsp;变为 <code>"c"</code>&nbsp;，得到&nbsp;<code>"bacaba"</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "abcd", pattern = "dba"</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "dde", pattern = "d"</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pattern.length &lt; s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 和&nbsp;<code>pattern</code>&nbsp;都只包含小写英文字母。</li>
</ul>

<p>&nbsp;</p>
<b>进阶：</b>如果题目变为&nbsp;<strong>至多</strong>&nbsp;<code>k</code>&nbsp;个&nbsp;<strong>连续</strong>&nbsp;字符可以被修改，你可以想出解法吗？

## 解题思路（中文）

### 方法一

> **思考**
>
> 「几乎相等」即长度为 $|\textit{pattern}|$ 的窗口与模式的 Hamming 距离至多为 $1$。若逐窗口逐位比较，复杂度为 $O(|s||\textit{pattern}|)$，在长度至 $10^5$ 时不可接受。
>
> 至多一处失配，等价于模式的某前缀与对应后缀能覆盖整个窗口，中间至多空出一位。这可用正反向的 Z 数组或字符串哈希在线性时间内判定。
>
> 对每个起点检查「前缀匹配长度 + 后缀匹配长度 $\ge |\textit{pattern}|-1$」，取最小合法下标；若不存在则返回 $-1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A window is almost equal to $\textit{pattern}$ when their Hamming distance is at most one. Comparing every window character by character costs $O(|s||\textit{pattern}|)$, which is too slow for lengths up to $10^5$.
>
> At most one mismatch means a prefix match and a suffix match together cover the window, leaving at most one gap. Forward and reverse Z-arrays (or string hashes) can test this in linear time.
>
> For each start we check whether the prefix-match length plus the suffix-match length is at least $|\textit{pattern}|-1$, and return the leftmost valid index, or $-1$ if none exists.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s 与 pattern"]) --> A["拼接 pattern + s 求正向 Z 数组 pre"]
    A --> B["拼接反转串 rev(pattern) + rev(s) 求反向 Z 数组 suf"]
    B --> C["枚举 s 中每个起始下标 i"]
    C --> D["查正向匹配长 pre[m + i] 与反向匹配长 suf[m + n - i - m]"]
    D --> E{"前后匹配长度和 ≥ m - 1?"}
    E -->|"是"| Z1(["找到最小合法下标，返回 i"])
    E -->|"否"| C
    C --> Z2(["全部不满足返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3303 Find the Occurrence of First Almost Equal Substring.js](./3303%20Find%20the%20Occurrence%20of%20First%20Almost%20Equal%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/description/
 */

/**
 * @param {string} s
 * @param {string} pattern
 * @return {number}
 */
var minStartingIndex = function(s, pattern) {
  function zFunction(str) {
    const len = str.length;
    const z = new Int32Array(len);
    for (let i = 1, l = 0, r = 0; i < len; i++) {
      if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
      while (i + z[i] < len && str.charCodeAt(z[i]) === str.charCodeAt(i + z[i])) {
        z[i]++;
      }
      if (i + z[i] - 1 > r) {
        l = i;
        r = i + z[i] - 1;
      }
    }
    return z;
  }

  const n = s.length;
  const m = pattern.length;
  const revP = pattern.split('').reverse().join('');
  const revS = s.split('').reverse().join('');
  const z1 = zFunction(pattern + s);
  const z2 = zFunction(revP + revS);

  for (let i = 0; i <= n - m; i++) {
    if (z1[m + i] + 1 + z2[n - i] >= m) {
      return i;
    }
  }
  return -1;
};
```

### Go

> 源码：[3303 Find the Occurrence of First Almost Equal Substring.go](./3303%20Find%20the%20Occurrence%20of%20First%20Almost%20Equal%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/description/

import "slices"
func calcZ(s string) []int {
	n := len(s)
	z := make([]int, n)
	boxL, boxR := 0, 0 // z-box 左右边界
	for i := 1; i < n; i++ {
		if i <= boxR {
			z[i] = min(z[i-boxL], boxR-i+1)
		}
		for i+z[i] < n && s[z[i]] == s[i+z[i]] {
			boxL, boxR = i, i+z[i]
			z[i]++
		}
	}
	return z
}

func rev(s string) string {
	t := []byte(s)
	slices.Reverse(t)
	return string(t)
}

func minStartingIndex(s, pattern string) int {
	preZ := calcZ(pattern + s)
	sufZ := calcZ(rev(pattern) + rev(s))
	slices.Reverse(sufZ) // 也可以不反转，下面写 sufZ[len(sufZ)-i]
	m := len(pattern)
	for i := m; i <= len(s); i++ {
		if preZ[i]+sufZ[i-1] >= m-1 {
			return i - m
		}
	}
	return -1
}
```

### Rust

> 源码：[3303 Find the Occurrence of First Almost Equal Substring.rs](./3303%20Find%20the%20Occurrence%20of%20First%20Almost%20Equal%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/description/

impl Solution {
    pub fn min_starting_index(s: String, pattern: String) -> i32 {
        fn calc_z(s: &[u8]) -> Vec<usize> {
            let n = s.len();
            let mut z = vec![0usize; n];
            let mut box_l = 0usize;
            let mut box_r = 0usize;
            for i in 1..n {
                if i <= box_r {
                    z[i] = z[i - box_l].min(box_r - i + 1);
                }
                while i + z[i] < n && s[z[i]] == s[i + z[i]] {
                    box_l = i;
                    box_r = i + z[i];
                    z[i] += 1;
                }
            }
            z
        }

        let s_bytes = s.as_bytes();
        let p_bytes = pattern.as_bytes();
        let m = p_bytes.len();
        let n = s_bytes.len();

        let mut fwd = Vec::with_capacity(m + n);
        fwd.extend_from_slice(p_bytes);
        fwd.extend_from_slice(s_bytes);
        let pre_z = calc_z(&fwd);

        let mut bwd = Vec::with_capacity(m + n);
        bwd.extend(p_bytes.iter().rev().copied());
        bwd.extend(s_bytes.iter().rev().copied());
        let mut suf_z = calc_z(&bwd);
        suf_z.reverse();

        for i in m..=n {
            if pre_z[i] + suf_z[i - 1] >= m - 1 {
                return (i - m) as i32;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3303](https://leetcode.cn/problems/find-the-occurrence-of-first-almost-equal-substring/description/) · [LeetCode #3303](https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/description/)。
