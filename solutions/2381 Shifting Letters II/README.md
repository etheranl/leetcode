# [2381. 字母移位 II (Shifting Letters II)](https://leetcode.cn/problems/shifting-letters-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/shifting-letters-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shifting-letters-ii/description/) | 源码：[JavaScript](./2381%20Shifting%20Letters%20II.js) · [Go](./2381%20Shifting%20Letters%20II.go) · [Rust](./2381%20Shifting%20Letters%20II.rs)

## 题目描述

<p>给你一个小写英文字母组成的字符串&nbsp;<code>s</code>&nbsp;和一个二维整数数组&nbsp;<code>shifts</code>&nbsp;，其中&nbsp;<code>shifts[i] = [start<sub>i</sub>, end<sub>i</sub>, direction<sub>i</sub>]</code>&nbsp;。对于每个&nbsp;<code>i</code>&nbsp;，将&nbsp;<code>s</code>&nbsp;中从下标&nbsp;<code>start<sub>i</sub></code>&nbsp;到下标&nbsp;<code>end<sub>i</sub></code>&nbsp;（两者都包含）所有字符都进行移位运算，如果&nbsp;<code>direction<sub>i</sub> = 1</code>&nbsp;将字符向后移位，如果&nbsp;<code>direction<sub>i</sub> = 0</code>&nbsp;将字符向前移位。</p>

<p>将一个字符 <strong>向后</strong>&nbsp;移位的意思是将这个字符用字母表中 <strong>下一个</strong>&nbsp;字母替换（字母表视为环绕的，所以&nbsp;<code>'z'</code>&nbsp;变成&nbsp;<code>'a'</code>）。类似的，将一个字符 <strong>向前</strong>&nbsp;移位的意思是将这个字符用字母表中 <strong>前一个</strong>&nbsp;字母替换（字母表是环绕的，所以&nbsp;<code>'a'</code>&nbsp;变成&nbsp;<code>'z'</code>&nbsp;）。</p>

<p>请你返回对 <code>s</code>&nbsp;进行所有移位操作以后得到的最终字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "abc", shifts = [[0,1,0],[1,2,1],[0,2,1]]
<b>输出：</b>"ace"
<b>解释：</b>首先，将下标从 0 到 1 的字母向前移位，得到 s = "zac" 。
然后，将下标从 1 到 2 的字母向后移位，得到 s = "zbd" 。
最后，将下标从 0 到 2 的字符向后移位，得到 s = "ace" 。</pre>

<p><strong>示例 2:</strong></p>

<pre><b>输入：</b>s = "dztz", shifts = [[0,0,0],[1,1,1]]
<b>输出：</b>"catz"
<b>解释：</b>首先，将下标从 0 到 0 的字母向前移位，得到 s = "cztz" 。
最后，将下标从 1 到 1 的字符向后移位，得到 s = "catz" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, shifts.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>shifts[i].length == 3</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt; s.length</code></li>
	<li><code>0 &lt;= direction<sub>i</sub> &lt;= 1</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 多次对区间做加减一的循环移位。 $n$ 与操作数达 $5 \times 10^4$，不能每次真的改一段。
>
> 差分数组在 $l$ 加方向、 $r+1$ 减方向，前缀和得到每位净移位，再对 $26$ 取模写回字母。

用差分数组 $d$ 记录区间的变化，然后对 $d$ 求前缀和，得到每个下标 $i$ 的变化量 $d[i]$。

然后将原字符串中每个字符加上对应的 $d[i]$，最终得到一个新的字符串。

时间复杂度 $O(n+m)$。其中 $n$ 是原字符串 $s$ 的长度，而 $m$ 是移位操作 $\textit{shifts}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Many range shifts of $\pm 1$ wrap around the alphabet. Both $n$ and the number of operations reach $5 \times 10^4$, so we cannot rewrite a range each time.
>
> A difference array adds the direction at $l$ and subtracts it at $r+1$. The prefix is the net shift; reduce modulo $26$ and write the letter.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与操作 shifts"]) --> A["初始化长度为 n+1 的差分数组 d"]
    A --> B["遍历 [l, r, v] 映射方向并更新 d[l] 与 d[r+1]"]
    B --> C["对 d 求前缀和得每位净移位量"]
    C --> D["按 (原字母序 + d[i]) mod 26 计算新字母"]
    D --> Z(["拼接并返回移位后字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2381 Shifting Letters II.js](./2381%20Shifting%20Letters%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shifting-letters-ii/description/
 */

/**
 * @param {string} s
 * @param {number[][]} shifts
 * @return {string}
 */
function shiftingLetters(s, shifts) {
    const n = s.length;
    const d = new Array(n + 1).fill(0);
    for (let [i, j, v] of shifts){
        if (v === 0) {
            v--;
        }
        d[i] += v;
        d[j + 1] -= v;
    }
    for(let i = 1; i <= n; ++i){
        d[i] += d[i - 1];
    }
    let ans = '';
    for(let i = 0; i < n; ++i){
        const j = (s.charCodeAt(i) - 'a'.charCodeAt(0) + d[i] % 26 + 26) % 26;
        ans += String.fromCharCode('a'.charCodeAt(0) + j);
    }
    return ans;
}
```

### Go

> 源码：[2381 Shifting Letters II.go](./2381%20Shifting%20Letters%20II.go)

```go
// @desc see:https://leetcode.com/problems/shifting-letters-ii/description/

func shiftingLetters(s string, shifts [][]int) string {
	n := len(s)
	d := make([]int, n+1)
	for _, e := range shifts {
		if e[2] == 0 {
			e[2]--
		}
		d[e[0]] += e[2]
		d[e[1]+1] -= e[2]
	}
	for i := 1; i <= n; i++ {
		d[i] += d[i-1]
	}
	ans := []byte{}
	for i, c := range s {
		j := (int(c-'a') + d[i]%26 + 26) % 26
		ans = append(ans, byte('a'+j))
	}
	return string(ans)
}
```

### Rust

> 源码：[2381 Shifting Letters II.rs](./2381%20Shifting%20Letters%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/shifting-letters-ii/description/

impl Solution {
    fn assign_add(target: &mut u8, value: u8) {
        *target += value;

        if *target >= 26 {
            *target -= 26;
        }
    }

    fn assign_sub(target: &mut u8, value: u8) {
        if *target < value {
            *target += 26;
        }

        *target -= value;
    }

    fn helper(slice: &mut [u8], shifts: &[Vec<i32>]) {
        let mut prev = b'a';

        for offset in &mut *slice {
            let current = *offset;

            Self::assign_sub(offset, prev);

            prev = current;
        }

        for shift in shifts {
            let [start, end, direction] = shift.as_slice().try_into().ok().unwrap();
            let diff = if direction == 0 { 25 } else { 1 };

            Self::assign_add(&mut slice[start.cast_unsigned() as usize], diff);

            if let Some(end) = slice.get_mut(end.cast_unsigned() as usize + 1) {
                Self::assign_sub(end, diff);
            }
        }

        let mut prev = b'a';

        for target in slice {
            prev += *target;

            if prev > b'z' {
                prev -= 26;
            }

            *target = prev;
        }
    }

    pub fn shifting_letters(s: String, shifts: Vec<Vec<i32>>) -> String {
        let mut buffer = s.into_bytes();

        Self::helper(&mut buffer, &shifts);

        String::from_utf8(buffer).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2381](https://leetcode.cn/problems/shifting-letters-ii/description/) · [LeetCode #2381](https://leetcode.com/problems/shifting-letters-ii/description/)。
