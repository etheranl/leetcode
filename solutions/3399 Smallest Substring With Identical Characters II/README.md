# [3399. 字符相同的最短子字符串 II (Smallest Substring With Identical Characters II)](https://leetcode.cn/problems/smallest-substring-with-identical-characters-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-substring-with-identical-characters-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-substring-with-identical-characters-ii/description/) | 源码：[JavaScript](./3399%20Smallest%20Substring%20With%20Identical%20Characters%20II.js) · [Go](./3399%20Smallest%20Substring%20With%20Identical%20Characters%20II.go) · [Rust](./3399%20Smallest%20Substring%20With%20Identical%20Characters%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的二进制字符串 <code>s</code> 和一个整数 <code>numOps</code>。</p>

<p>你可以对 <code>s</code> 执行以下操作，<strong>最多</strong> <code>numOps</code> 次：</p>

<ul>
	<li>选择任意下标&nbsp;<code>i</code>（其中 <code>0 &lt;= i &lt; n</code>），并&nbsp;<strong>翻转</strong> <code>s[i]</code>，即如果 <code>s[i] == '1'</code>，则将 <code>s[i]</code> 改为 <code>'0'</code>，反之亦然。</li>
</ul>

<p>你需要&nbsp;<strong>最小化</strong> <code>s</code> 的最长 <strong>相同 <span data-keyword="substring-nonempty">子字符串</span></strong> 的长度，<strong>相同子字符串</strong>是指子字符串中的所有字符都相同。</p>

<p>返回执行所有操作后可获得的&nbsp;<strong>最小&nbsp;</strong>长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong>输入:</strong> s = "000001", numOps = 1</p>

<p><strong>输出:</strong> 2</p>

<p><strong>解释:</strong>&nbsp;</p>

<p>将 <code>s[2]</code> 改为 <code>'1'</code>，<code>s</code> 变为 <code>"001001"</code>。最长的所有字符相同的子串为 <code>s[0..1]</code> 和 <code>s[3..4]</code>。</p>

<p><strong>示例 2：</strong></p>

<p><strong>输入:</strong> s = "0000", numOps = 2</p>

<p><strong>输出:</strong> 1</p>

<p><strong>解释:</strong>&nbsp;</p>

<p>将 <code>s[0]</code> 和 <code>s[2]</code> 改为 <code>'1'</code>，<code>s</code> 变为 <code>"1010"</code>。</p>

<p><strong>示例 3：</strong></p>

<p><strong>输入:</strong> s = "0101", numOps = 0</p>

<p><strong>输出:</strong> 1</p>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由 <code>'0'</code> 和 <code>'1'</code> 组成。</li>
	<li><code>0 &lt;= numOps &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 题意与 I 相同，仅规模更大，但判定仍是 $O(n)$，对 $m$ 二分后总复杂度 $O(n \log n)$，足以覆盖更长的串。
>
> $m=1$ 与 $m>1$ 的计数方式不变：交替串取较小差异，其余按 $\lfloor k/(m+1) \rfloor$ 估计翻转次数。
>
> 因此实现与 I 共用，无需改数据结构。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The rule matches part I with a larger $n$. The check is still $O(n)$, so binary search on $m$ is $O(n \log n)$ and scales.
>
> $m=1$ still compares the two alternating patterns; larger $m$ still charges $\lfloor k/(m+1) \rfloor$ flips per run.
>
> The implementation is therefore the same as part I.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长 01 串 s 与 numOps"]) --> A["在 [1, n] 上二分最短同字符段长 m"]
    A --> B{"m 是否为 1?"}
    B -->|"是"| C["比较 0101... 与 1010... 取较小改写数"]
    B -->|"否"| D["按段拆分连续字符累加 floor(k / (m+1))"]
    C --> E{"总改写数 ≤ numOps?"}
    D --> E
    E -->|"是"| F["记录可行解并令右界 r = m"]
    E -->|"否"| G["令左界 l = m + 1 继续二分"]
    F --> Z(["输出最终下界 l"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3399 Smallest Substring With Identical Characters II.js](./3399%20Smallest%20Substring%20With%20Identical%20Characters%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-substring-with-identical-characters-ii/description/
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

> 源码：[3399 Smallest Substring With Identical Characters II.go](./3399%20Smallest%20Substring%20With%20Identical%20Characters%20II.go)

```go
// @desc see:https://leetcode.com/problems/smallest-substring-with-identical-characters-ii/description/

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

> 源码：[3399 Smallest Substring With Identical Characters II.rs](./3399%20Smallest%20Substring%20With%20Identical%20Characters%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-substring-with-identical-characters-ii/description/

impl Solution {
    fn check(lengths: &[u32], mut num_ops: u32, max_length: u32) -> bool {
        if max_length == 1 {
            [false, true].iter().copied().any(|mut flip| {
                let mut num_ops = num_ops;

                for &length in lengths {
                    let required = u32::midpoint(u32::from(flip), length);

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
        let num_ops = num_ops.cast_unsigned();
        let mut lengths = Vec::with_capacity(s.len());
        let mut max_length = 0;
        let mut length = 0;
        let mut prev = 0;

        for c in s.bytes() {
            if c == prev {
                length += 1;
            } else {
                lengths.push(length);
                max_length = u32::max(max_length, length);
                length = 1;
            }

            prev = c;
        }

        lengths.push(length);
        max_length = u32::max(max_length, length);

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

        left.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3399](https://leetcode.cn/problems/smallest-substring-with-identical-characters-ii/description/) · [LeetCode #3399](https://leetcode.com/problems/smallest-substring-with-identical-characters-ii/description/)。
