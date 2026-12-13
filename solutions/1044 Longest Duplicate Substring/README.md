# [1044. 最长重复子串 (Longest Duplicate Substring)](https://leetcode.cn/problems/longest-duplicate-substring/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`二分查找`、`后缀数组`、`滑动窗口`、`哈希函数`、`滚动哈希`、`Boyer–Moore 算法`、`扩展 KMP`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-duplicate-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-duplicate-substring/description/) | 源码：[JavaScript](./1044%20Longest%20Duplicate%20Substring.js) · [Go](./1044%20Longest%20Duplicate%20Substring.go) · [Rust](./1044%20Longest%20Duplicate%20Substring.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，考虑其所有 <em>重复子串</em> ：即&nbsp;<code>s</code> 的（连续）子串，在 <code>s</code> 中出现 2 次或更多次。这些出现之间可能存在重叠。</p>

<p>返回 <strong>任意一个</strong> 可能具有最长长度的重复子串。如果 <code>s</code> 不含重复子串，那么答案为 <code>""</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "banana"
<strong>输出：</strong>"ana"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcd"
<strong>输出：</strong>""
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：字符串哈希 + 二分查找

> **思考**
>
> 枚举所有子串再放入集合判断重复， $n\le 3\times 10^4$ 时平方级不可行。若存在长为 $L$ 的重复子串，则更短的也存在，长度具有单调性。
>
> 对长度二分：检查函数把所有长为 $\textit{mid}$ 的切片放入集合，一旦碰撞就返回该串。能找到则尝试更长，否则缩短。
>
> 实现直接用 Python 切片与哈希集合；二分过程中记下最后一次命中的串作为答案。

**字符串哈希**是把一个任意长度的字符串映射成一个非负整数，并且其冲突的概率几乎为 0。字符串哈希用于计算字符串哈希值，快速判断两个字符串是否相等。

取一固定值 BASE，把字符串看作是 BASE 进制数，并分配一个大于 0 的数值，代表每种字符。一般来说，我们分配的数值都远小于 BASE。例如，对于小写字母构成的字符串，可以令 a=1, b=2, ..., z=26。取一固定值 MOD，求出该 BASE 进制对 M 的余数，作为该字符串的 hash 值。

一般来说，取 BASE=131 或者 BASE=13331，此时 hash 值产生的冲突概率极低。只要两个字符串 hash 值相同，我们就认为两个字符串是相等的。通常 MOD 取 2^64，C++ 里，可以直接使用 unsigned long long 类型存储这个 hash 值，在计算时不处理算术溢出问题，产生溢出时相当于自动对 2^64 取模，这样可以避免低效取模运算。

除了在极特殊构造的数据上，上述 hash 算法很难产生冲突，一般情况下上述 hash 算法完全可以出现在题目的标准答案中。我们还可以多取一些恰当的 BASE 和 MOD 的值（例如大质数），多进行几组 hash 运算，当结果都相同时才认为原字符串相等，就更加难以构造出使这个 hash 产生错误的数据。

对于本题，二分枚举长度，找到满足条件的最大长度即可。

时间复杂度 $O(n \log n)$。其中 $n$ 为字符串长度。

相似题目：

- [1062. 最长重复子串](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1062.Longest%20Repeating%20Substring/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Inserting every substring into a set is quadratic and fails for $n\le 3\times 10^4$. If a duplicate of length $L$ exists, shorter duplicates exist as well, so length is monotonic.
>
> Binary search the length. The check inserts every slice of length $\textit{mid}$ into a set and returns on the first collision. A hit tries a longer length; a miss shortens it.
>
> The implementation uses ordinary Python slices and a hash set, remembering the last hit as the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["二分长度区间 left = 1, right = n - 1"]
    A --> B{"left ≤ right?"}
    B -->|"否"| Z(["返回最长重复子串 result"])
    B -->|"是"| C["取 mid, 滚动哈希检查是否存在长为 mid 的重复子串"]
    C -->|"存在"| D["更新 result 并令 left = mid + 1"]
    C -->|"不存在"| E["令 right = mid - 1"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1044 Longest Duplicate Substring.js](./1044%20Longest%20Duplicate%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-duplicate-substring/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var longestDupSubstring = function(s) {
  const MOD = 1e9 + 7;
  const BASE = 26;
  let left = 1;
  let right = s.length - 1;
  let result = '';

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const candidate = checkLength(mid);
    if (candidate) {
      result = candidate;
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return result;

  function checkLength(len) {
    let hash = 0;
    const seen = new Map();
    let basePow = 1;
    for (let i = 0; i < len - 1; i++) {
      basePow = (basePow * BASE) % MOD;
    }

    for (let i = 0; i < len; i++) {
      hash = (hash * BASE + (s.charCodeAt(i) - 97)) % MOD;
    }

    seen.set(hash, [0]);

    for (let i = 1; i <= s.length - len; i++) {
      hash = (hash - ((s.charCodeAt(i - 1) - 97) * basePow) % MOD + MOD) % MOD;
      hash = (hash * BASE + (s.charCodeAt(i + len - 1) - 97)) % MOD;
      if (seen.has(hash)) {
        const prevIndices = seen.get(hash);
        const currSubstr = s.slice(i, i + len);
        for (const prev of prevIndices) {
          if (s.slice(prev, prev + len) === currSubstr) {
            return currSubstr;
          }
        }
        prevIndices.push(i);
      } else {
        seen.set(hash, [i]);
      }
    }
    return '';
  }
};
```

### Go

> 源码：[1044 Longest Duplicate Substring.go](./1044%20Longest%20Duplicate%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/longest-duplicate-substring/description/

func longestDupSubstring(s string) string {
	base, n := 131, len(s)
	p := make([]int64, n+10)
	h := make([]int64, n+10)
	p[0] = 1
	for i := 0; i < n; i++ {
		p[i+1] = p[i] * int64(base)
		h[i+1] = h[i]*int64(base) + int64(s[i])
	}
	check := func(l int) string {
		vis := make(map[int64]bool)
		for i := 1; i+l-1 <= n; i++ {
			j := i + l - 1
			t := h[j] - h[i-1]*p[j-i+1]
			if vis[t] {
				return s[i-1 : j]
			}
			vis[t] = true
		}
		return ""
	}
	left, right := 0, n
	ans := ""
	for left < right {
		mid := (left + right + 1) >> 1
		t := check(mid)
		if len(t) > 0 {
			left = mid
			ans = t
		} else {
			right = mid - 1
		}
	}
	return ans
}
```

### Rust

> 源码：[1044 Longest Duplicate Substring.rs](./1044%20Longest%20Duplicate%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-duplicate-substring/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

#[derive(Default)]
struct Pool {
    inner: Vec<Vec<usize>>,
}

impl Pool {
    fn allocate(&mut self, item: usize) -> Vec<usize> {
        self.inner.pop().map_or_else(
            || vec![item],
            |mut result| {
                result.push(item);

                result
            },
        )
    }

    fn free(&mut self, mut value: Vec<usize>) {
        value.clear();

        self.inner.push(value);
    }
}

struct PoolGuard<'a> {
    buckets: &'a mut HashMap<u64, Vec<usize>>,
    pool: &'a mut Pool,
}

impl PoolGuard<'_> {
    fn check(&mut self, s: &[u8], length: usize, i: usize, hash: u64) -> bool {
        match self.buckets.entry(hash) {
            Entry::Occupied(entry) => {
                if entry
                    .get()
                    .iter()
                    .any(|&start| s[start..start + length] == s[i..i + length])
                {
                    return true;
                }

                entry.into_mut().push(i);
            }
            Entry::Vacant(entry) => {
                entry.insert(self.pool.allocate(i));
            }
        }

        false
    }
}

impl Drop for PoolGuard<'_> {
    fn drop(&mut self) {
        for (_, bucket) in self.buckets.drain() {
            self.pool.free(bucket);
        }
    }
}

impl Solution {
    fn exp_mod(base: u64, exponent: usize, modulus: u64) -> u64 {
        // This algorithm has linear time complexity to avoid overflowing.

        let mut result = 1;

        for _ in 0..exponent {
            result = (result * base) % modulus;
        }

        result
    }

    fn helper<const M: u64>(
        s: &[u8],
        length: usize,
        buckets: &mut HashMap<u64, Vec<usize>>,
        pool: &mut Pool,
    ) -> Option<usize> {
        const D: u64 = 26;

        let mut pool_guard = PoolGuard { buckets, pool };
        let h = Self::exp_mod(D, length - 1, M);
        let (left, right) = s.split_at(length);
        let mut hash = 0;

        for &c in left {
            hash = (hash * D + u64::from(c) - u64::from(b'a')) % M;
        }

        pool_guard.buckets.insert(hash, pool_guard.pool.allocate(0));

        for (i, (&old, &new)) in (1..).zip(s.iter().zip(right)) {
            let old = u64::from(old) - u64::from(b'a');
            let new = u64::from(new) - u64::from(b'a');

            hash = (D * (hash + (M - (h * old) % M)) + new) % M;

            if pool_guard.check(s, length, i, hash) {
                return Some(i);
            }
        }

        None
    }

    pub fn longest_dup_substring(s: String) -> String {
        let mut left = 1;
        let mut right = s.len();
        let mut buckets = HashMap::new();
        let mut pool = Pool::default();
        let mut start = 0;
        let mut length = 0;

        while left < right {
            let middle = usize::midpoint(left, right);

            if let Some(i) = Self::helper::<91_320_515_216_383_913>(s.as_bytes(), middle, &mut buckets, &mut pool) {
                start = i;
                length = middle;

                left = middle + 1;
            } else {
                right = middle;
            }
        }

        let mut s = s;

        s.truncate(start + length);
        s.replace_range(..start, "");

        s
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1044](https://leetcode.cn/problems/longest-duplicate-substring/description/) · [LeetCode #1044](https://leetcode.com/problems/longest-duplicate-substring/description/)。
