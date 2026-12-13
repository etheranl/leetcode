# [1698. 字符串的不同子字符串个数 (Number of Distinct Substrings in a String) 🔒](https://leetcode.cn/problems/number-of-distinct-substrings-in-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`字符串`、`后缀数组`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-distinct-substrings-in-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/description/) | 源码：[JavaScript](./1698%20Number%20of%20Distinct%20Substrings%20in%20a%20String.js) · [Go](./1698%20Number%20of%20Distinct%20Substrings%20in%20a%20String.go) · [Rust](./1698%20Number%20of%20Distinct%20Substrings%20in%20a%20String.rs)

## 题目描述

<p>给定一个字符串 <code>s</code>，返回 <code>s</code> 的不同子字符串的个数。</p>

<p>字符串的 <strong>子字符串 </strong>是由原字符串删除开头若干个字符（可能是 0 个）并删除结尾若干个字符（可能是 0 个）形成的字符串。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aabbaba"
<strong>输出：</strong>21
<strong>解释：</strong>不同子字符串的集合是 ["a","b","aa","bb","ab","ba","aab","abb","bab","bba","aba","aabb","abba","bbab","baba","aabba","abbab","bbaba","aabbab","abbaba","aabbaba"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcdefg"
<strong>输出：</strong>28
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 500</code></li>
	<li><code>s</code> 由小写英文字母组成。</li>
</ul>

<p><b>进阶：</b>你可以以 <code>O(n)</code> 时间复杂度解决此问题吗？</p>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 统计本质不同子串个数。长度 $n$ 较小，枚举全部 $O(n^2)$ 个子串丢进集合即可，字符串切片使总时间接近 $O(n^3)$，对本规模足够。

枚举所有子串，使用哈希表记录不同子串的个数。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为字符串长度。

## Solution Explanation (English)

### Solution 1: Brute Force Enumeration

> **Thinking**
>
> Count distinct substrings. $n$ is small, so put all $O(n^2)$ slices into a set. Slicing makes the time about $O(n^3)$, which is acceptable here.

Enumerate all substrings and use a hash table to record the count of different substrings.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化哈希集合 set"]
    A --> B["外层枚举子串起点 start = 0..n-1"]
    B --> C["内层枚举终点 end = start..n-1"]
    C --> D["截取子串 s[start..end] 加入 set 去重"]
    D --> C
    B --> Z(["遍历结束，返回 set.size"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1698 Number of Distinct Substrings in a String.js](./1698%20Number%20of%20Distinct%20Substrings%20in%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countDistinct = function(s) {
  const set = new Set();
  const length = s.length;

  for (let start = 0; start < length; start++) {
    for (let end = start; end < length; end++) {
      set.add(s.substring(start, end + 1));
    }
  }

  return set.size;
};
```

### Go

> 源码：[1698 Number of Distinct Substrings in a String.go](./1698%20Number%20of%20Distinct%20Substrings%20in%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/description/

func countDistinct(s string) int {
	ss := map[string]struct{}{}
	for i := range s {
		for j := i + 1; j <= len(s); j++ {
			ss[s[i:j]] = struct{}{}
		}
	}
	return len(ss)
}
```

### Rust

> 源码：[1698 Number of Distinct Substrings in a String.rs](./1698%20Number%20of%20Distinct%20Substrings%20in%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/description/

#[derive(Default)]
struct Trie {
    children: [Option<Box<Trie>>; 26],
}

impl Solution {
    pub fn count_distinct(s: String) -> i32 {
        let n = s.len();
        let s: Vec<u8> = s.bytes().collect();
        let mut root: Trie = Trie::default();
        let mut res = 0;
        for i in 0..n {
            let mut cur = &mut root;
            for j in i..n {
                if cur.children[(s[j] - b'a') as usize].is_none() {
                    cur.children[(s[j] - b'a') as usize] = Some(Box::new(Trie::default()));
                    res += 1;
                }
                cur = cur.children[(s[j] - b'a') as usize].as_mut().unwrap();
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1698](https://leetcode.cn/problems/number-of-distinct-substrings-in-a-string/description/) · [LeetCode #1698](https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/description/)。
