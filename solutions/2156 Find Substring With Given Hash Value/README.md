# [2156. 查找给定哈希值的子串 (Find Substring With Given Hash Value)](https://leetcode.cn/problems/find-substring-with-given-hash-value/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`滑动窗口`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/find-substring-with-given-hash-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-substring-with-given-hash-value/description/) | 源码：[JavaScript](./2156%20Find%20Substring%20With%20Given%20Hash%20Value.js) · [Go](./2156%20Find%20Substring%20With%20Given%20Hash%20Value.go) · [Rust](./2156%20Find%20Substring%20With%20Given%20Hash%20Value.rs)

## 题目描述

<p>给定整数 <code>p</code>&nbsp;和 <code>m</code>&nbsp;，一个长度为 <code>k</code>&nbsp;且下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>s</code>&nbsp;的哈希值按照如下函数计算：</p>

<ul>
	<li><code>hash(s, p, m) = (val(s[0]) * p<sup>0</sup> + val(s[1]) * p<sup>1</sup> + ... + val(s[k-1]) * p<sup>k-1</sup>) mod m</code>.</li>
</ul>

<p>其中&nbsp;<code>val(s[i])</code>&nbsp;表示&nbsp;<code>s[i]</code>&nbsp;在字母表中的下标，从&nbsp;<code>val('a') = 1</code> 到&nbsp;<code>val('z') = 26</code>&nbsp;。</p>

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;和整数&nbsp;<code>power</code>，<code>modulo</code>，<code>k</code>&nbsp;和&nbsp;<code>hashValue</code>&nbsp;。请你返回 <code>s</code>&nbsp;中 <strong>第一个</strong> 长度为 <code>k</code>&nbsp;的 <strong>子串</strong>&nbsp;<code>sub</code>&nbsp;，满足<em>&nbsp;</em><code>hash(sub, power, modulo) == hashValue</code>&nbsp;。</p>

<p>测试数据保证一定 <strong>存在</strong>&nbsp;至少一个这样的子串。</p>

<p><strong>子串</strong> 定义为一个字符串中连续非空字符组成的序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "leetcode", power = 7, modulo = 20, k = 2, hashValue = 0
<strong>输出：</strong>"ee"
<strong>解释：</strong>"ee" 的哈希值为 hash("ee", 7, 20) = (5 * 1 + 5 * 7) mod 20 = 40 mod 20 = 0 。
"ee" 是长度为 2 的第一个哈希值为 0 的子串，所以我们返回 "ee" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "fbxzaad", power = 31, modulo = 100, k = 3, hashValue = 32
<b>输出：</b>"fbx"
<b>解释：</b>"fbx" 的哈希值为 hash("fbx", 31, 100) = (6 * 1 + 2 * 31 + 24 * 31<sup>2</sup>) mod 100 = 23132 mod 100 = 32 。
"bxz" 的哈希值为 hash("bxz", 31, 100) = (2 * 1 + 24 * 31 + 26 * 31<sup>2</sup>) mod 100 = 25732 mod 100 = 32 。
"fbx" 是长度为 3 的第一个哈希值为 32 的子串，所以我们返回 "fbx" 。
注意，"bxz" 的哈希值也为 32 ，但是它在字符串中比 "fbx" 更晚出现。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= s.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= power, modulo &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= hashValue &lt; modulo</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
	<li>测试数据保证一定 <strong>存在</strong>&nbsp;满足条件的子串。</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口 + 倒序遍历

> **思考**
>
> 需要长度为 $k$、哈希等于给定值的最靠后子串。正着滑窗时去掉左端相当于除以 $p$ 再取模，模逆元处理麻烦。 $n\le 10^5$，需线性滑窗。
>
> 倒序计算 Rabin–Karp：窗口右移（在原串上左移）时，去掉旧的最高位、乘 $p$ 再加新的最低位，只需乘法和取模。
>
> 先算末尾 $k$ 个字符的哈希并记下 $p^{k-1}$，再向左滑，每次命中则更新起点。

我们可以维护一个长度为 $k$ 的滑动窗口，用来计算子串的哈希值。考虑到如果正序遍历字符串，在哈希值的计算中，涉及到除法取模的操作，处理起来比较麻烦。因此我们可以倒序遍历字符串，这样在计算哈希值的时候，只需要乘法和取模操作。

我们首先计算字符串末尾的 $k$ 个字符的哈希值，然后从字符串末尾开始倒序遍历，每次计算当前窗口的哈希值，如果等于给定的哈希值，我们就找到了一个满足条件的子串，更新答案字符串的起始位置。

最后返回答案字符串即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window + Reverse Traversal

> **Thinking**
>
> We want the rightmost length-$k$ substring whose hash equals the given value. Sliding forward requires dividing by $p$ modulo $m$, which needs an inverse. $n\le 10^5$ demands a linear window.
>
> A reverse Rabin–Karp drops the old high digit, multiplies by $p$, and adds the new low digit — only multiplications and mods.
>
> Hash the last $k$ characters, keep $p^{k-1}$, slide left, and update the start on every hit.

We can maintain a sliding window of length $k$ to calculate the hash value of the substring. Considering that if we traverse the string in the forward order, the calculation of the hash value involves division and modulo operations, which are relatively complicated to handle. Therefore, we can traverse the string in reverse order, so that when calculating the hash value, only multiplication and modulo operations are needed.

First, we calculate the hash value of the last $k$ characters of the string, and then start to traverse the string in reverse order from the end of the string. Each time we calculate the hash value of the current window, if it is equal to the given hash value, we find a substring that meets the conditions and update the starting position of the answer string.

Finally, return the answer string.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s、power、modulo、k 与 hashValue"]) --> A["倒序算末尾长为 k 子串哈希 h 与幂次 pk = power^(k-1) mod m"]
    A --> B["若末尾命中则记录起始下标 first = n - k"]
    B --> C["窗口向左滑动 i = n-k-1..0: 减去高位×pk 后乘 power 加新低位"]
    C --> D{"当前哈希 h 等于 hashValue?"}
    D -->|"是"| E["更新最优下标 first = i"]
    D -->|"否"| C
    E --> C
    E -->|"滑窗结束"| Z(["返回 s.slice(first, first + k)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2156 Find Substring With Given Hash Value.js](./2156%20Find%20Substring%20With%20Given%20Hash%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-substring-with-given-hash-value/description/
 */

/**
 * @param {string} s
 * @param {number} power
 * @param {number} modulo
 * @param {number} k
 * @param {number} hashValue
 * @return {string}
 */
var subStrHash = function (s, power, modulo, k, hashValue) {
    let h = BigInt(0),
        p = BigInt(1);
    const n = s.length;
    const mod = BigInt(modulo);
    for (let i = n - 1; i >= n - k; --i) {
        const val = BigInt(s.charCodeAt(i) - 'a'.charCodeAt(0) + 1);
        h = (((h * BigInt(power)) % mod) + val) % mod;
        if (i !== n - k) {
            p = (p * BigInt(power)) % mod;
        }
    }
    let j = n - k;
    for (let i = n - k - 1; i >= 0; --i) {
        const pre = BigInt(s.charCodeAt(i + k) - 'a'.charCodeAt(0) + 1);
        const cur = BigInt(s.charCodeAt(i) - 'a'.charCodeAt(0) + 1);
        h = ((((h - ((pre * p) % mod) + mod) * BigInt(power)) % mod) + cur) % mod;
        if (Number(h) === hashValue) {
            j = i;
        }
    }
    return s.substring(j, j + k);
};
```

### Go

> 源码：[2156 Find Substring With Given Hash Value.go](./2156%20Find%20Substring%20With%20Given%20Hash%20Value.go)

```go
// @desc see:https://leetcode.com/problems/find-substring-with-given-hash-value/description/

func subStrHash(s string, power int, modulo int, k int, hashValue int) string {
	h, p := 0, 1
	n := len(s)
	for i := n - 1; i >= n-k; i-- {
		val := int(s[i] - 'a' + 1)
		h = (h*power%modulo + val) % modulo
		if i != n-k {
			p = p * power % modulo
		}
	}
	j := n - k
	for i := n - k - 1; i >= 0; i-- {
		pre := int(s[i+k] - 'a' + 1)
		cur := int(s[i] - 'a' + 1)
		h = ((h-pre*p%modulo+modulo)*power%modulo + cur) % modulo
		if h == hashValue {
			j = i
		}
	}
	return s[j : j+k]
}
```

### Rust

> 源码：[2156 Find Substring With Given Hash Value.rs](./2156%20Find%20Substring%20With%20Given%20Hash%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/find-substring-with-given-hash-value/description/

use std::num::NonZeroU64;

impl Solution {
    fn pow_mod(mut base: u64, mut exponent: u32, modulus: NonZeroU64) -> u64 {
        let mut result = 1;

        while exponent != 0 {
            if exponent & 1 != 0 {
                result = (result * base) % modulus;
            }

            base = (base * base) % modulus;
            exponent >>= 1;
        }

        result
    }

    pub fn sub_str_hash(s: String, power: i32, modulo: i32, k: i32, hash_value: i32) -> String {
        let slice = s.as_bytes();
        let power = u64::from(power.cast_unsigned());
        let modulo = NonZeroU64::new(u64::from(modulo.cast_unsigned())).unwrap();
        let k = k.cast_unsigned() as usize;
        let hash_value = hash_value.cast_unsigned();
        let n = slice.len();
        let mut current_hash = 0;

        for &c in slice[n - k..].iter().rev() {
            current_hash = (current_hash * power + u64::from(c - (b'a' - 1))) % modulo;
        }

        let mut iter = slice.iter().zip(&slice[k..]);
        let mut i = n - k;
        let mut start = 0;
        let base = Self::pow_mod(power, k as u32 - 1, modulo);

        loop {
            if current_hash as u32 == hash_value {
                start = i;
            }

            if let Some((&new, &old)) = iter.next_back() {
                let (new, old) = (new - (b'a' - 1), old - (b'a' - 1));
                let old_hash = (base * u64::from(old)) % modulo;

                current_hash = ((current_hash + modulo.get() - old_hash) * power + u64::from(new)) % modulo;
                i -= 1;
            } else {
                break;
            }
        }

        let mut result = s;

        result.truncate(start + k);
        result.replace_range(..start, "");

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2156](https://leetcode.cn/problems/find-substring-with-given-hash-value/description/) · [LeetCode #2156](https://leetcode.com/problems/find-substring-with-given-hash-value/description/)。
