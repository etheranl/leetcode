# [1781. 所有子字符串美丽值之和 (Sum of Beauty of All Substrings)](https://leetcode.cn/problems/sum-of-beauty-of-all-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-beauty-of-all-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-beauty-of-all-substrings/description/) | 源码：[JavaScript](./1781%20Sum%20of%20Beauty%20of%20All%20Substrings.js) · [Go](./1781%20Sum%20of%20Beauty%20of%20All%20Substrings.go) · [Rust](./1781%20Sum%20of%20Beauty%20of%20All%20Substrings.rs)

## 题目描述

<p>一个字符串的 <strong>美丽值</strong> 定义为：出现频率最高字符与出现频率最低字符的出现次数之差。</p>

<ul>
	<li>比方说，<code>"abaacc"</code> 的美丽值为 <code>3 - 1 = 2</code> 。</li>
</ul>

<p>给你一个字符串 <code>s</code> ，请你返回它所有子字符串的 <strong>美丽值</strong> 之和。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "aabcb"
<b>输出：</b>5
<strong>解释：</strong>美丽值不为零的字符串包括 ["aab","aabc","aabcb","abcb","bcb"] ，每一个字符串的美丽值都为 1 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "aabcbaa"
<b>输出：</b>17
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <=<sup> </sup>500</code></li>
	<li><code>s</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 计数

> **思考**
>
> 子串美丽值是最高频减去最低频。 $n\le 500$，枚举全部 $O(n^2)$ 个子串可行。
>
> 固定左端，向右加入字符并维护计数表，每次用 $\max-\min$ 累加。

枚举每个子串的起点位置 $i$，找到以该起点位置的字符为左端点的所有子串，然后计算每个子串的美丽值，累加到答案中。

时间复杂度 $O(n^2C)$，空间复杂度 $O(C)$。其中 $n$ 为字符串的长度，而 $C$ 为字符集的大小。本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Enumeration + Counting

> **Thinking**
>
> Beauty is the gap between the most and least frequent letters in a substring. $n\le 500$ allows all $O(n^2)$ windows.
>
> Fix the left end, extend right while updating a counter, and add $\max-\min$ each time.

Enumerate the starting position $i$ of each substring, find all substrings with the character at this starting position as the left endpoint, then calculate the beauty value of each substring, and accumulate it to the answer.

The time complexity is $O(n^2C)$, and the space complexity is $O(C)$, where $n$ is the length of the string, and $C$ is the size of the character set. In this problem, $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化总和 ans = 0，枚举左端 i"]
    A --> B["新建字符频次表 cnt"]
    B --> C["右端 j 从 i 向右扩展，累加 cnt[s[j]]"]
    C --> D["求 cnt 中最大频次与最小非零频次之差"]
    D --> E["将差值累加至 ans"]
    E --> Z(["所有子串枚举完毕，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1781 Sum of Beauty of All Substrings.js](./1781%20Sum%20of%20Beauty%20of%20All%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-beauty-of-all-substrings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var beautySum = function (s) {
    let ans = 0;
    for (let i = 0; i < s.length; ++i) {
        const cnt = new Map();
        for (let j = i; j < s.length; ++j) {
            cnt.set(s[j], (cnt.get(s[j]) || 0) + 1);
            const t = Array.from(cnt.values());
            ans += Math.max(...t) - Math.min(...t);
        }
    }
    return ans;
};
```

### Go

> 源码：[1781 Sum of Beauty of All Substrings.go](./1781%20Sum%20of%20Beauty%20of%20All%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-beauty-of-all-substrings/description/

func beautySum(s string) (ans int) {
	for i := range s {
		cnt := [26]int{}
		for j := i; j < len(s); j++ {
			cnt[s[j]-'a']++
			mi, mx := 1000, 0
			for _, v := range cnt {
				if v > 0 {
					if mi > v {
						mi = v
					}
					if mx < v {
						mx = v
					}
				}
			}
			ans += mx - mi
		}
	}
	return
}
```

### Rust

> 源码：[1781 Sum of Beauty of All Substrings.rs](./1781%20Sum%20of%20Beauty%20of%20All%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-beauty-of-all-substrings/description/

impl Solution {
    pub fn beauty_sum(s: String) -> i32 {
        let mut ans = 0;
        let n = s.len();
        let s: Vec<char> = s.chars().collect();

        for i in 0..n {
            let mut cnt = vec![0; 26];
            for j in i..n {
                cnt[s[j] as usize - 'a' as usize] += 1;
                let mut mi = 1000;
                let mut mx = 0;
                for &v in &cnt {
                    if v > 0 {
                        mi = mi.min(v);
                        mx = mx.max(v);
                    }
                }
                ans += mx - mi;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1781](https://leetcode.cn/problems/sum-of-beauty-of-all-substrings/description/) · [LeetCode #1781](https://leetcode.com/problems/sum-of-beauty-of-all-substrings/description/)。
