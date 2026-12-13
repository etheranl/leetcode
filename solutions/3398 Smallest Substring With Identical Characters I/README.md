# [3398. 字符相同的最短子字符串 I (Smallest Substring With Identical Characters I)](https://leetcode.cn/problems/smallest-substring-with-identical-characters-i/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-substring-with-identical-characters-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-substring-with-identical-characters-i/description/) | 源码：[JavaScript](./3398%20Smallest%20Substring%20With%20Identical%20Characters%20I.js) · [Go](./3398%20Smallest%20Substring%20With%20Identical%20Characters%20I.go) · [Rust](./3398%20Smallest%20Substring%20With%20Identical%20Characters%20I.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的二进制字符串 <code>s</code> 和一个整数 <code>numOps</code>。</p>

<p>你可以对 <code>s</code> 执行以下操作，<strong>最多</strong> <code>numOps</code> 次：</p>

<ul>
	<li>选择任意下标&nbsp;<code>i</code>（其中 <code>0 &lt;= i &lt; n</code>），并&nbsp;<strong>翻转</strong> <code>s[i]</code>，即如果 <code>s[i] == '1'</code>，则将 <code>s[i]</code> 改为 <code>'0'</code>，反之亦然。</li>
</ul>

<p>你需要&nbsp;<strong>最小化</strong> <code>s</code> 的最长 <strong>相同 <span data-keyword="substring-nonempty">子字符串</span></strong> 的长度，<strong>相同子字符串&nbsp;</strong>是指子字符串中的所有字符都 <strong>相同</strong>。</p>

<p>返回执行所有操作后可获得的&nbsp;<strong>最小&nbsp;</strong>长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "000001", numOps = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong>&nbsp;</p>

<p>将 <code>s[2]</code> 改为 <code>'1'</code>，<code>s</code> 变为 <code>"001001"</code>。最长的所有字符相同的子串为 <code>s[0..1]</code> 和 <code>s[3..4]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "0000", numOps = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong>&nbsp;</p>

<p>将 <code>s[0]</code> 和 <code>s[2]</code> 改为 <code>'1'</code>，<code>s</code> 变为 <code>"1010"</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "0101", numOps = 0</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 1000</code></li>
	<li><code>s</code> 仅由 <code>'0'</code> 和 <code>'1'</code> 组成。</li>
	<li><code>0 &lt;= numOps &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 至多翻转 $\textit{numOps}$ 位，使最长的相同字符段尽量短。 $n \le 1000$，对目标长度 $m$ 二分。
>
> $m=1$ 时只能变成 `0101...` 或 `1010...`，取与 $s$ 差异较小的那种。 $m>1$ 时，每段连续相同字符长度为 $k$ 则至少翻 $\lfloor k/(m+1) \rfloor$ 次。
>
> 若总翻转次数不超过 $\textit{numOps}$，则 $m$ 可行。二分最小可行 $m$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We may flip at most $\textit{numOps}$ bits to minimize the longest run of equal characters. With $n \le 1000$ we binary-search the target length $m$.
>
> For $m=1$ the string must become `0101...` or `1010...`; we take the closer pattern. For $m>1$ a run of length $k$ needs $\lfloor k/(m+1) \rfloor$ flips.
>
> $m$ is feasible when the total flips are at most $\textit{numOps}$. The smallest such $m$ is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 串 s 与操作上限 numOps"]) --> A["初始化二分边界 [1, n] 并取中点 m"]
    A --> B{"目标最长段 m 是否等于 1?"}
    B -->|"是"| C["统计与 0101 和 1010 两种交替串的最小差异"]
    B -->|"否"| D["累加各连续同字符段 floor(len / (m+1))"]
    C --> E{"所需翻转次数 ≤ numOps?"}
    D --> E
    E -->|"是"| F["缩小右界 r = m 尝试更短长度"]
    E -->|"否"| G["增大左界 l = m + 1"]
    F --> Z(["返回最小可行段长 l"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3398 Smallest Substring With Identical Characters I.js](./3398%20Smallest%20Substring%20With%20Identical%20Characters%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-substring-with-identical-characters-i/description/
 */

/**
 * @param {string} s
 * @param {number} numOps
 * @return {number}
 */
function minLength(s, numOps) {
    const n = s.length;
    const check = (m)=>{
        let cnt = 0;
        if (m === 1) {
            const t = '01';
            for(let i = 0; i < n; ++i){
                if (s[i] === t[i & 1]) {
                    ++cnt;
                }
            }
            cnt = Math.min(cnt, n - cnt);
        } else {
            let k = 0;
            for(let i = 0; i < n; ++i){
                ++k;
                if (i === n - 1 || s[i] !== s[i + 1]) {
                    cnt += Math.floor(k / (m + 1));
                    k = 0;
                }
            }
        }
        return cnt <= numOps;
    };
    let [l, r] = [
        1,
        n
    ];
    while(l < r){
        const mid = l + r >> 1;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
}
```

### Go

> 源码：[3398 Smallest Substring With Identical Characters I.go](./3398%20Smallest%20Substring%20With%20Identical%20Characters%20I.go)

```go
// @desc see:https://leetcode.com/problems/smallest-substring-with-identical-characters-i/description/

func minLength(s string, numOps int) int {
	check := func(m int) bool {
		m++
		cnt := 0
		if m == 1 {
			t := "01"
			for i := range s {
				if s[i] == t[i&1] {
					cnt++
				}
			}
			cnt = min(cnt, len(s)-cnt)
		} else {
			k := 0
			for i := range s {
				k++
				if i == len(s)-1 || s[i] != s[i+1] {
					cnt += k / (m + 1)
					k = 0
				}
			}
		}
		return cnt <= numOps
	}
	return 1 + sort.Search(len(s), func(m int) bool { return check(m) })
}
```

### Rust

> 源码：[3398 Smallest Substring With Identical Characters I.rs](./3398%20Smallest%20Substring%20With%20Identical%20Characters%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-substring-with-identical-characters-i/description/

impl Solution {
    fn check(lengths: &[u16], mut num_ops: u16, max_length: u16) -> bool {
        if max_length == 1 {
            [false, true].iter().copied().any(|mut flip| {
                let mut num_ops = num_ops;

                for &length in lengths {
                    let required = u16::midpoint(u16::from(flip), length);

                    if num_ops < required {
                        return false;
                    }

                    num_ops -= required;
                    flip ^= length % 2 == 0;
                }

                true
            })
        } else {
            for &length in lengths {
                if length > max_length {
                    let required = length / (max_length + 1);

                    if num_ops < required {
                        return false;
                    }

                    num_ops -= required;
                }
            }

            true
        }
    }

    pub fn min_length(s: String, num_ops: i32) -> i32 {
        let num_ops = num_ops as u16;
        let mut lengths = Vec::with_capacity(s.len());
        let mut max_length = 0;
        let mut length = 0;
        let mut prev = 0;

        for c in s.bytes() {
            if c == prev {
                length += 1;
            } else {
                lengths.push(length);
                max_length = u16::max(max_length, length);
                length = 1;
            }

            prev = c;
        }

        lengths.push(length);
        max_length = u16::max(max_length, length);

        let mut left = 1;
        let mut right = max_length;

        while left < right {
            let middle = left.midpoint(right);

            if Self::check(&lengths, num_ops, middle) {
                right = middle;
            } else {
                left = middle + 1;
            }
        }

        i32::from(left)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3398](https://leetcode.cn/problems/smallest-substring-with-identical-characters-i/description/) · [LeetCode #3398](https://leetcode.com/problems/smallest-substring-with-identical-characters-i/description/)。
