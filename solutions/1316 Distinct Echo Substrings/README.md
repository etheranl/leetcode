# [1316. 不同的循环子字符串 (Distinct Echo Substrings)](https://leetcode.cn/problems/distinct-echo-substrings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`、`字符串`、`后缀数组`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/distinct-echo-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distinct-echo-substrings/description/) | 源码：[JavaScript](./1316%20Distinct%20Echo%20Substrings.js) · [Go](./1316%20Distinct%20Echo%20Substrings.go) · [Rust](./1316%20Distinct%20Echo%20Substrings.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>text</code> ，请你返回满足下述条件的&nbsp;<strong>不同</strong> 非空子字符串的数目：</p>

<ul>
	<li>可以写成某个字符串与其自身相连接的形式（即，可以写为 <code>a&nbsp;+ a</code>，其中 <code>a</code> 是某个字符串）。</li>
</ul>

<p>例如，<code>abcabc</code>&nbsp;就是&nbsp;<code>abc</code>&nbsp;和它自身连接形成的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>text = &quot;abcabcabc&quot;
<strong>输出：</strong>3
<strong>解释：</strong>3 个子字符串分别为 &quot;abcabc&quot;，&quot;bcabca&quot; 和 &quot;cabcab&quot; 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>text = &quot;leetcodeleetcode&quot;
<strong>输出：</strong>2
<strong>解释：</strong>2 个子字符串为 &quot;ee&quot; 和 &quot;leetcodeleetcode&quot; 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= text.length &lt;= 2000</code></li>
	<li><code>text</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：字符串哈希

> **思考**
>
> 统计形如 $xx$ 的不同子串个数。 $n \le 2000$，枚举所有偶数长子串再逐字符比较两半，最坏接近 $O(n^3)$。子串相等可用字符串哈希在 $O(1)$ 判定。
>
> 预处理前缀哈希后，枚举左右端点使长度为偶数，比较两半哈希；用集合去重哈希值，集合大小即为不同回声子串个数。

**字符串哈希**是把一个任意长度的字符串映射成一个非负整数，并且其冲突的概率几乎为 0。字符串哈希用于计算字符串哈希值，快速判断两个字符串是否相等。

取一固定值 BASE，把字符串看作是 BASE 进制数，并分配一个大于 0 的数值，代表每种字符。一般来说，我们分配的数值都远小于 BASE。例如，对于小写字母构成的字符串，可以令 a=1, b=2, ..., z=26。取一固定值 MOD，求出该 BASE 进制对 M 的余数，作为该字符串的 hash 值。

一般来说，取 BASE=131 或者 BASE=13331，此时 hash 值产生的冲突概率极低。只要两个字符串 hash 值相同，我们就认为两个字符串是相等的。通常 MOD 取 2^64，C++ 里，可以直接使用 unsigned long long 类型存储这个 hash 值，在计算时不处理算术溢出问题，产生溢出时相当于自动对 2^64 取模，这样可以避免低效取模运算。

除了在极特殊构造的数据上，上述 hash 算法很难产生冲突，一般情况下上述 hash 算法完全可以出现在题目的标准答案中。我们还可以多取一些恰当的 BASE 和 MOD 的值（例如大质数），多进行几组 hash 运算，当结果都相同时才认为原字符串相等，就更加难以构造出使这个 hash 产生错误的数据。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count distinct substrings of the form $xx$. For $n \le 2000$, comparing both halves of every even-length substring character-wise is nearly $O(n^3)$. Equality of two pieces is $O(1)$ with string hashes.
>
> After a prefix-hash build, every even interval is tested by hashing its two halves; a set of those hashes is the number of distinct echo substrings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 text"]) --> A["枚举循环子串半长 size = 1..n/2"]
    A --> B["双指针 left 与 right=left+size 同步滑动"]
    B --> C{"text[left] = text[right]?"}
    C -->|"是"| D["连续匹配计数 count 加 1"]
    C -->|"否"| E["重置 count = 0"]
    D --> F{"count ≥ size?"}
    F -->|"是"| G["将当前循环子串加入 Set 去重"]
    G --> Z(["返回 Set.size()"])
    E --> B
    F -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1316 Distinct Echo Substrings.js](./1316%20Distinct%20Echo%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distinct-echo-substrings/description/
 */

/**
 * @param {string} text
 * @return {number}
 */
var distinctEchoSubstrings = function(text) {
  const set = new Set();

  for (let size = 1; size <= text.length / 2; size++) {
    let count = 0;

    for (let left = 0, right = size; right < text.length; left++, right++) {
      if (text[left] === text[right]) {
        count++;
      } else {
        count = 0;
      }

      if (count === size) {
        set.add(text.slice(left - size + 1, right + 1));
        count--;
      }
    }
  }

  return set.size;
};
```

### Go

> 源码：[1316 Distinct Echo Substrings.go](./1316%20Distinct%20Echo%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/distinct-echo-substrings/description/

func distinctEchoSubstrings(text string) int {
	n := len(text)
	base := 131
	h := make([]int, n+10)
	p := make([]int, n+10)
	p[0] = 1
	for i, c := range text {
		t := int(c-'a') + 1
		p[i+1] = p[i] * base
		h[i+1] = h[i]*base + t
	}
	get := func(l, r int) int {
		return h[r] - h[l-1]*p[r-l+1]
	}
	vis := map[int]bool{}
	for i := 0; i < n-1; i++ {
		for j := i + 1; j < n; j += 2 {
			k := (i + j) >> 1
			a, b := get(i+1, k+1), get(k+2, j+1)
			if a == b {
				vis[a] = true
			}
		}
	}
	return len(vis)
}
```

### Rust

> 源码：[1316 Distinct Echo Substrings.rs](./1316%20Distinct%20Echo%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/distinct-echo-substrings/description/

use std::collections::HashSet;

const BASE: u64 = 131;

impl Solution {
    #[allow(dead_code)]
    pub fn distinct_echo_substrings(text: String) -> i32 {
        let n = text.len();
        let mut vis: HashSet<u64> = HashSet::new();
        let mut base_vec: Vec<u64> = vec![1; n + 1];
        let mut hash_vec: Vec<u64> = vec![0; n + 1];

        // Initialize the base vector & hash vector
        for i in 0..n {
            let cur_char = ((text.chars().nth(i).unwrap() as u8) - ('a' as u8) + 1) as u64;
            // Update base vector
            base_vec[i + 1] = base_vec[i] * BASE;
            // Update hash vector
            hash_vec[i + 1] = hash_vec[i] * BASE + cur_char;
        }

        // Traverse the text to find the result pair, using rolling hash
        for i in 0..n - 1 {
            for j in i + 1..n {
                // Prevent overflow
                let k = i + (j - i) / 2;
                let left = Self::get_hash(i + 1, k + 1, &base_vec, &hash_vec);
                let right = Self::get_hash(k + 2, j + 1, &base_vec, &hash_vec);
                if left == right {
                    vis.insert(left);
                }
            }
        }

        vis.len() as i32
    }

    #[allow(dead_code)]
    fn get_hash(start: usize, end: usize, base_vec: &Vec<u64>, hash_vec: &Vec<u64>) -> u64 {
        hash_vec[end] - hash_vec[start - 1] * base_vec[end - start + 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1316](https://leetcode.cn/problems/distinct-echo-substrings/description/) · [LeetCode #1316](https://leetcode.com/problems/distinct-echo-substrings/description/)。
