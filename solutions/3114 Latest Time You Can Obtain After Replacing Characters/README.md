# [3114. 替换字符可以得到的最晚时间 (Latest Time You Can Obtain After Replacing Characters)](https://leetcode.cn/problems/latest-time-you-can-obtain-after-replacing-characters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/latest-time-you-can-obtain-after-replacing-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/latest-time-you-can-obtain-after-replacing-characters/description/) | 源码：[JavaScript](./3114%20Latest%20Time%20You%20Can%20Obtain%20After%20Replacing%20Characters.js) · [Go](./3114%20Latest%20Time%20You%20Can%20Obtain%20After%20Replacing%20Characters.go) · [Rust](./3114%20Latest%20Time%20You%20Can%20Obtain%20After%20Replacing%20Characters.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，表示一个 12 小时制的时间格式，其中一些数字（可能没有）被 <code>"?"</code> 替换。</p>

<p>12 小时制时间格式为 <code>"HH:MM"</code> ，其中 <code>HH</code> 的取值范围为 <code>00</code> 至 <code>11</code>，<code>MM</code> 的取值范围为 <code>00</code> 至 <code>59</code>。最早的时间为 <code>00:00</code>，最晚的时间为 <code>11:59</code>。</p>

<p>你需要将 <code>s</code> 中的<strong> 所有</strong> <code>"?"</code> 字符替换为数字，使得结果字符串代表的时间是一个<strong> 有效 </strong>的 12 小时制时间，并且是可能的 <strong>最晚 </strong>时间。</p>

<p>返回结果字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1?:?4"</span></p>

<p><strong>输出：</strong> <span class="example-io">"11:54"</span></p>

<p><strong>解释：</strong> 通过替换 <code>"?"</code> 字符，可以得到的最晚12小时制时间是 <code>"11:54"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "0?:5?"</span></p>

<p><strong>输出：</strong> <span class="example-io">"09:59"</span></p>

<p><strong>解释：</strong> 通过替换 <code>"?"</code> 字符，可以得到的最晚12小时制时间是 <code>"09:59"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>s.length == 5</code></li>
	<li><code>s[2]</code> 是字符 <code>":"</code></li>
	<li>除 <code>s[2]</code> 外，其他字符都是数字或 <code>"?"</code></li>
	<li>输入保证在替换 <code>"?"</code> 字符后至少存在一个介于 <code>"00:00"</code> 和 <code>"11:59"</code> 之间的时间。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 合法时刻只有 $12\times 60$ 种。从大到小枚举小时与分钟，检查与模式串在非 `?` 位是否一致，第一次命中即最大合法时间。
>
> 状态空间为常数，无需回溯或逐位推最优。按 $11{:}59$ 到 $00{:}00$ 的顺序保证字典序最大。
>
> 因此双重循环生成 `HH:MM`，用逐位比较过滤 `?`，返回第一个匹配的串。

我们可以从大到小枚举所有的时间，其中小时 $h$ 从 $11$ 到 $0$，分钟 $m$ 从 $59$ 到 $0$。对于每一个时间 $t$，我们检查是否满足 $t$ 的每一位字符都与 $s$ 的对应位置字符相等（如果 $s$ 的对应位置字符不是 "?" 的话）。如果满足，那么我们就找到了答案，返回 $t$。

时间复杂度 $O(hm)$，空间复杂度 $O(1)$。其中 $h = 12$, $m = 60$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> There are only $12\times 60$ valid times. Enumerating hour and minute from large to small and matching the pattern on non-`?` positions yields the latest feasible clock at the first hit.
>
> The search space is constant, so backtracking is unnecessary. Walking from $11{:}59$ down to $00{:}00$ guarantees the lexicographically latest time.
>
> Generate each `HH:MM` in that order, compare against $s$ while treating `?` as wild, and return the first match.

We can enumerate all times from large to small, where the hour $h$ ranges from $11$ to $0$, and the minute $m$ ranges from $59$ to $0$. For each time $t$, we check whether each digit of $t$ matches the corresponding digit in $s$ (if the corresponding digit in $s$ is not "?"). If it does, then we have found the answer and return $t$.

The time complexity is $O(hm)$, and the space complexity is $O(1)$, where $h = 12$ and $m = 60$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入时间模式串 s"]) --> A["小时 h 从 11 倒序至 0, 分钟 m 从 59 倒序至 0"]
    A --> B["格式化生成候选时刻串 HH:MM"]
    B --> C["逐位比对 s 中非问号字符与候选串"]
    C --> D{"5 位全部匹配?"}
    D -->|"是"| Z(["立即返回首个匹配的最晚时间"])
    D -->|"否"| A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3114 Latest Time You Can Obtain After Replacing Characters.js](./3114%20Latest%20Time%20You%20Can%20Obtain%20After%20Replacing%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/latest-time-you-can-obtain-after-replacing-characters/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function findLatestTime(s) {
    for(let h = 11;; h--){
        for(let m = 59; m >= 0; m--){
            const t = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
            let ok = true;
            for(let i = 0; i < s.length; i++){
                if (s[i] !== '?' && s[i] !== t[i]) {
                    ok = false;
                    break;
                }
            }
            if (ok) {
                return t;
            }
        }
    }
}
```

### Go

> 源码：[3114 Latest Time You Can Obtain After Replacing Characters.go](./3114%20Latest%20Time%20You%20Can%20Obtain%20After%20Replacing%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/latest-time-you-can-obtain-after-replacing-characters/description/

func findLatestTime(s string) string {
	for h := 11; ; h-- {
		for m := 59; m >= 0; m-- {
			t := fmt.Sprintf("%02d:%02d", h, m)
			ok := true
			for i := 0; i < len(s); i++ {
				if s[i] != '?' && s[i] != t[i] {
					ok = false
					break
				}
			}
			if ok {
				return t
			}
		}
	}
}
```

### Rust

> 源码：[3114 Latest Time You Can Obtain After Replacing Characters.rs](./3114%20Latest%20Time%20You%20Can%20Obtain%20After%20Replacing%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/latest-time-you-can-obtain-after-replacing-characters/description/

impl Solution {
    pub fn find_latest_time(s: String) -> String {
        let mut s = s.into_bytes();
        let [h0, h1, _, m0, m1] = <&mut [_; 5]>::try_from(s.as_mut_slice()).ok().unwrap();

        if *h0 == b'?' {
            if *h1 == b'?' {
                *h0 = b'1';
                *h1 = b'1';
            } else {
                *h0 = b'0' + u8::from(*h1 < b'2');
            }
        } else if *h1 == b'?' {
            *h1 = b'9' - (*h0 - b'0') * 8;
        }

        if m0 == &b'?' {
            *m0 = b'5';
        }

        if m1 == &b'?' {
            *m1 = b'9';
        }

        String::from_utf8(s).ok().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3114](https://leetcode.cn/problems/latest-time-you-can-obtain-after-replacing-characters/description/) · [LeetCode #3114](https://leetcode.com/problems/latest-time-you-can-obtain-after-replacing-characters/description/)。
