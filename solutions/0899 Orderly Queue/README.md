# [899. 有序队列 (Orderly Queue)](https://leetcode.cn/problems/orderly-queue/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`排序`、`最小表示法`
>
> [力扣中文题面](https://leetcode.cn/problems/orderly-queue/description/) · [LeetCode 英文题面](https://leetcode.com/problems/orderly-queue/description/) | 源码：[JavaScript](./899%20Orderly%20Queue.js) · [Go](./899%20Orderly%20Queue.go) · [Rust](./899%20Orderly%20Queue.rs)

## 题目描述

<p>给定一个字符串 <code>s</code> 和一个整数 <code>k</code>&nbsp;。你可以从 <code>s</code> 的前 <code>k</code> 个字母中选择一个，并把它加到字符串的末尾。</p>

<p>返回 <em>在应用上述步骤的任意数量的移动后，字典序最小的字符串&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "cba", k = 1
<strong>输出：</strong>"acb"
<strong>解释：</strong>
在第一步中，我们将第一个字符（“c”）移动到最后，获得字符串 “bac”。
在第二步中，我们将第一个字符（“b”）移动到最后，获得最终结果 “acb”。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "baaca", k = 3
<strong>输出：</strong>"aaabc"
<strong>解释：
</strong>在第一步中，我们将第一个字符（“b”）移动到最后，获得字符串 “aacab”。
在第二步中，我们将第三个字符（“c”）移动到最后，获得最终结果 “aaabc”。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k&nbsp;&lt;= s.length&nbsp;&lt;= 1000</code></li>
	<li><code>s</code>&nbsp;只由小写字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：分情况判断

> **思考**
>
> 每次把前 $k$ 个字符之一移到末尾，求能得到的最小串。 $k=1$ 时只能旋转，枚举所有旋转取最小即可。
>
> $k\ge 2$ 时任意相邻交换都可通过移动实现，因而可以任意重排，答案即排序后的串。

若 $k = 1$，我们每次只能将字符串首字符移动到字符串末尾，总共有 $|s|$ 种不同的状态，我们返回其中字典序最小的字符串即可。

若 $k \gt 1$，对于形如 $\textit{abc}[xy]\textit{def}$ 的字符串，可以依次将 $a$, $b$, $c$ 移动到最后，得到 $[xy]\textit{defabc}$，然后将 $y$, $x$ 移动到最后，得到 $\textit{defabc}[yx]$，最后将 $d$, $e$, $f$ 移动到最后，得到 $\textit{abc}[yx]\textit{def}$，这样就实现了对 $y$, $x$ 的交换。

因此，只要 $k \gt 1$，我们就能够交换字符串中的任何两个相邻字符，最终得到一个升序排列的字符串。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Case-by-case Judgment

> **Thinking**
>
> We move one of the first $k$ characters to the end and want the lexicographically smallest string. When $k=1$ this is only rotation, so we try every rotation.
>
> When $k\ge 2$, adjacent swaps are possible, so every permutation is reachable and the answer is the sorted string.

If $k = 1$, we can only move the first character of the string to the end of the string each time, resulting in $|s|$ different states. We return the string with the smallest lexicographic order.

If $k > 1$, for a string like $\textit{abc}[xy]\textit{def}$, we can move $a$, $b$, and $c$ to the end in order, resulting in $[xy]\textit{defabc}$. Then we move $y$ and $x$ to the end, resulting in $\textit{defabc}[yx]$. Finally, we move $d$, $e$, and $f$ to the end, resulting in $\textit{abc}[yx]\textit{def}$. This way, we have swapped $y$ and $x$.

Therefore, as long as $k > 1$, we can swap any two adjacent characters in the string, eventually obtaining a string sorted in ascending order.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与整数 k"]) --> A{"k 大于 1?"}
    A -->|"是"| B(["任意相邻交换可达，返回排序后的字符串"])
    A -->|"否"| C["仅能首字符移至末尾，初始化 min = s"]
    C --> D["枚举旋转位置 i 从 1 到 n - 1 构造新串 t"]
    D --> E{"t 字典序小于 min?"}
    E -->|"是"| F["更新 min = t"]
    E -->|"否"| D
    F --> Z(["枚举完所有旋转，返回 min"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[899 Orderly Queue.js](./899%20Orderly%20Queue.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/orderly-queue/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function orderlyQueue(s, k) {
    if (k > 1) {
        return [
            ...s
        ].sort().join('');
    }
    const n = s.length;
    let min = s;
    for(let i = 1; i < n; i++){
        const t = s.slice(i) + s.slice(0, i);
        if (t < min) {
            min = t;
        }
    }
    return min;
}
```

### Go

> 源码：[899 Orderly Queue.go](./899%20Orderly%20Queue.go)

```go
// @desc see:https://leetcode.com/problems/orderly-queue/description/

func orderlyQueue(s string, k int) string {
	if k == 1 {
		ans := s
		for i := 0; i < len(s)-1; i++ {
			s = s[1:] + s[:1]
			if s < ans {
				ans = s
			}
		}
		return ans
	}
	t := []byte(s)
	sort.Slice(t, func(i, j int) bool { return t[i] < t[j] })
	return string(t)
}
```

### Rust

> 源码：[899 Orderly Queue.rs](./899%20Orderly%20Queue.rs)

```rust
// @desc see:https://leetcode.com/problems/orderly-queue/description/

use std::cmp::Ordering;

impl Solution {
    fn duval(s: &mut [u8]) {
        // See <https://cp-algorithms.com/string/lyndon_factorization.html>.

        let length = s.len();
        let mut i = 0;
        let mut split = 0;
        let char_at = |raw: usize| s.get(raw.checked_sub(length).unwrap_or(raw));

        while i < length {
            let mut k = i;
            let mut j = i + 1;

            while let Some(right) = char_at(j) {
                match char_at(k).unwrap().cmp(right) {
                    Ordering::Less => {
                        // `s[i..=j]` is simple.

                        k = i;
                        j += 1;
                    }
                    Ordering::Equal => {
                        // `s[i..=j]` is pre-simple.

                        k += 1;
                        j += 1;
                    }
                    Ordering::Greater => {
                        // Split `s[i..=j]`.

                        break;
                    }
                }
            }

            split = i;

            while i <= k {
                i += j - k;
            }
        }

        s.rotate_left(split);
    }

    fn counting_sort(mut s: &mut [u8]) {
        let mut counts = [0_u16; 26];

        for &c in &*s {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        for (c, &count) in (b'a'..).zip(&counts) {
            let (left, right) = s.split_at_mut(usize::from(count));

            left.fill(c);

            s = right;
        }
    }

    pub fn orderly_queue(s: String, k: i32) -> String {
        let mut s = s.into_bytes();

        if k == 1 {
            Self::duval(&mut s);
        } else {
            Self::counting_sort(&mut s);
        }

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #899](https://leetcode.cn/problems/orderly-queue/description/) · [LeetCode #899](https://leetcode.com/problems/orderly-queue/description/)。
