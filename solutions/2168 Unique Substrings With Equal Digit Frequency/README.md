# [2168. 每个数字的频率都相同的不同子字符串的数量 (Unique Substrings With Equal Digit Frequency) 🔒](https://leetcode.cn/problems/unique-substrings-with-equal-digit-frequency/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-substrings-with-equal-digit-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-substrings-with-equal-digit-frequency/description/) | 源码：[JavaScript](./2168%20Unique%20Substrings%20With%20Equal%20Digit%20Frequency.js) · [Go](./2168%20Unique%20Substrings%20With%20Equal%20Digit%20Frequency.go) · [Rust](./2168%20Unique%20Substrings%20With%20Equal%20Digit%20Frequency.rs)

## 题目描述

给你一个由数字组成的字符串&nbsp;<code>s</code>，返回<em>&nbsp;</em><code>s</code><em>&nbsp;</em>中&nbsp;<strong>不同子字符串数量</strong>，其中的每一个数字出现的频率都相同<i>。</i>
<p>&nbsp;</p>

<p><strong>示例1:</strong></p>

<pre>
<strong>输入:</strong> s = "1212"
<strong>输出:</strong> 5
<strong>解释:</strong> 符合要求的子串有 "1", "2", "12", "21", "1212".
要注意，尽管"12"在s中出现了两次，但在计数的时候只计算一次。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> s = "12321"
<strong>输出:</strong> 9
<strong>解释:</strong> 符合要求的子串有 "1", "2", "3", "12", "23", "32", "21", "123", "321".
</pre>

<p>&nbsp;</p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code>&nbsp;只包含阿拉伯数字.</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 统计有多少个不同子串，其出现过的数字频次都相等。 $n\le 1000$，子串 $O(n^2)$ 个，每个再扫一遍数字为三次方，偏慢。
>
> 十个数字的前缀计数可 $O(1)$ 得到任一区间的频次向量，再判断非零频次是否都相同。用集合去重子串本身。
>
> 枚举 $[i,j]$，前缀差检验通过则把 $s[i:j+1]$ 加入集合。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count distinct substrings whose present digits all share one frequency. $n\le 1000$ gives $O(n^2)$ substrings; scanning each from scratch is cubic.
>
> Prefix counts of the ten digits give a frequency vector in $O(1)$; we then check that the nonempty frequencies form a singleton. A set stores the substrings themselves.
>
> Enumerate $[i,j]$ and insert $s[i:j+1]$ when the prefix-difference test passes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s (长 n), 初始化去重集合 uniqueSet"]) --> A["外层枚举子串起点 i = 0..n-1 并清空频次表 digitCount"]
    A --> B["内层右移终点 j = i..n-1, 累加 s[j] 频次"]
    B --> C{"digitCount 中非零频次是否全部相等?"}
    C -->|"是"| D["将子串 s[i..j] 加入 uniqueSet"]
    C -->|"否"| E["继续右扩终点 j"]
    D --> E
    E --> Z(["枚举结束, 返回去重集合大小 uniqueSet.size"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2168 Unique Substrings With Equal Digit Frequency.js](./2168%20Unique%20Substrings%20With%20Equal%20Digit%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-substrings-with-equal-digit-frequency/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var equalDigitFrequency = function(s) {
  const uniqueSubstrings = new Set();
  const n = s.length;

  for (let i = 0; i < n; i++) {
    const digitCount = new Map();

    for (let j = i; j < n; j++) {
      const digit = s[j];
      digitCount.set(digit, (digitCount.get(digit) || 0) + 1);

      if (hasEqualFrequency(digitCount)) {
        uniqueSubstrings.add(s.substring(i, j + 1));
      }
    }
  }

  return uniqueSubstrings.size;

  function hasEqualFrequency(counts) {
    const frequencies = Array.from(counts.values());
    return frequencies.every(freq => freq === frequencies[0]);
  }
};
```

### Go

> 源码：[2168 Unique Substrings With Equal Digit Frequency.go](./2168%20Unique%20Substrings%20With%20Equal%20Digit%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/unique-substrings-with-equal-digit-frequency/description/

func equalDigitFrequency(s string) int {
	n := len(s)
	presum := make([][]int, n+1)
	for i := range presum {
		presum[i] = make([]int, 10)
	}
	for i, c := range s {
		presum[i+1][c-'0']++
		for j := 0; j < 10; j++ {
			presum[i+1][j] += presum[i][j]
		}
	}
	check := func(i, j int) bool {
		v := make(map[int]bool)
		for k := 0; k < 10; k++ {
			cnt := presum[j+1][k] - presum[i][k]
			if cnt > 0 {
				v[cnt] = true
			}
			if len(v) > 1 {
				return false
			}
		}
		return true
	}
	vis := make(map[string]bool)
	for i := 0; i < n; i++ {
		for j := i; j < n; j++ {
			if check(i, j) {
				vis[s[i:j+1]] = true
			}
		}
	}
	return len(vis)
}
```

### Rust

> 源码：[2168 Unique Substrings With Equal Digit Frequency.rs](./2168%20Unique%20Substrings%20With%20Equal%20Digit%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-substrings-with-equal-digit-frequency/description/

use std::collections::HashSet;

impl Solution {
    pub fn equal_digit_frequency(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut presum = vec![[0i32; 10]; n + 1];
        for (i, &c) in bytes.iter().enumerate() {
            presum[i + 1] = presum[i];
            presum[i + 1][(c - b'0') as usize] += 1;
        }
        let mut vis: HashSet<&[u8]> = HashSet::new();
        for i in 0..n {
            for j in i..n {
                let mut target = 0;
                let mut ok = true;
                for k in 0..10 {
                    let cnt = presum[j + 1][k] - presum[i][k];
                    if cnt > 0 {
                        if target == 0 {
                            target = cnt;
                        } else if target != cnt {
                            ok = false;
                            break;
                        }
                    }
                }
                if ok {
                    vis.insert(&bytes[i..=j]);
                }
            }
        }
        vis.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2168](https://leetcode.cn/problems/unique-substrings-with-equal-digit-frequency/description/) · [LeetCode #2168](https://leetcode.com/problems/unique-substrings-with-equal-digit-frequency/description/)。
