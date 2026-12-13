# [17. 电话号码的字母组合 (Letter Combinations of a Phone Number)](https://leetcode.cn/problems/letter-combinations-of-a-phone-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/letter-combinations-of-a-phone-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/) | 源码：[JavaScript](./17%20Letter%20Combinations%20of%20a%20Phone%20Number.js) · [Go](./17%20Letter%20Combinations%20of%20a%20Phone%20Number.go) · [Rust](./17%20Letter%20Combinations%20of%20a%20Phone%20Number.rs)

## 题目描述

<p>给定一个仅包含数字&nbsp;<code>2-9</code>&nbsp;的字符串，返回所有它能表示的字母组合。答案可以按 <strong>任意顺序</strong> 返回。</p>

<p>给出数字到字母的映射如下（与电话按键相同）。注意 1 不对应任何字母。</p>

<p><img src="./images/1752723054-mfIHZs-image.png" style="width: 200px;" /></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>digits = "23"
<strong>输出：</strong>["ad","ae","af","bd","be","bf","cd","ce","cf"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>digits = "2"
<strong>输出：</strong>["a","b","c"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= digits.length &lt;= 4</code></li>
	<li><code>digits[i]</code> 是范围 <code>['2', '9']</code> 的一个数字。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 数字长度 $n \le 4$，答案至多 $4^n$ 种，枚举全部组合在复杂度上可以接受。本质是若干字母集合的笛卡尔积；若手写 $n$ 层循环，则 $n$ 不固定时无法写出。
>
> 从空串出发，每读入一位数字，就把当前所有前缀与该位对应字母再拼接一遍，得到新的前缀表。这相当于按层展开笛卡尔积。因此用数组保存数字到字母的映射，从只含空串的列表出发逐位扩展；输入为空时返回空列表。

我们先用一个数组或者哈希表存储每个数字对应的字母，然后遍历每个数字，将其对应的字母与之前的结果进行组合，得到新的结果。

时间复杂度 $O(4^n)$，空间复杂度 $O(4^n)$。其中 $n$ 是输入数字的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> $n\le 4$, so at most $4^n$ combinations; any enumeration would pass. The problem is a Cartesian product of letter groups. Nested loops cannot be written when $n$ is not fixed.
>
> Start from the empty string: each new digit replaces the current prefixes with every concatenation against that digit’s letters. That is the product expanded layer by layer.
>
> So we keep a mapping array and grow from a list that holds only the empty string. An empty input returns an empty list.

First, we use an array or hash table to store the letters corresponding to each digit. Then we traverse each digit, combine its corresponding letters with the previous results to get the new results.

The time complexity is $O(4^n)$, and the space complexity is $O(4^n)$, where $n$ is the length of the input digits.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 digits"]) --> A{"digits 为空串?"}
    A -->|"是"| Z(["返回空列表 []"])
    A -->|"否"| B["初始化 result = [''] 与数字字母映射表"]
    B --> C["遍历每一位数字 d"]
    C --> D["将 result 每个前缀与 d 的对应字母拼接"]
    D --> E["用新组合列表更新 result"]
    E --> C
    C -->|"数字遍历完"| F(["返回所有字母组合 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[17 Letter Combinations of a Phone Number.js](./17%20Letter%20Combinations%20of%20a%20Phone%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/
 */

/**
 * @param {string} digits
 * @return {string[]}
 */
var letterCombinations = function (digits) {
  if (!digits) return [];
  const letters = ['', '', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'];
  let result = [''];
  for (const d of digits) {
    const next = [];
    for (const prefix of result) for (const ch of letters[d]) next.push(prefix + ch);
    result = next;
  }
  return result;
};
```

### Go

> 源码：[17 Letter Combinations of a Phone Number.go](./17%20Letter%20Combinations%20of%20a%20Phone%20Number.go)

```go
// @desc see:https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/

func letterCombinations(digits string) []string {
	ans := []string{}
	if len(digits) == 0 {
		return ans
	}
	ans = append(ans, "")
	d := []string{"abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"}
	for _, i := range digits {
		s := d[i-'2']
		t := []string{}
		for _, a := range ans {
			for _, b := range s {
				t = append(t, a+string(b))
			}
		}
		ans = t
	}
	return ans
}
```

### Rust

> 源码：[17 Letter Combinations of a Phone Number.rs](./17%20Letter%20Combinations%20of%20a%20Phone%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/

impl Solution {
    pub fn letter_combinations(digits: String) -> Vec<String> {
        let mut ans: Vec<String> = Vec::new();
        if digits.is_empty() {
            return ans;
        }
        ans.push("".to_string());
        let d = ["abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"];
        for i in digits.chars() {
            let s = &d[((i as u8) - b'2') as usize];
            let mut t: Vec<String> = Vec::new();
            for a in &ans {
                for b in s.chars() {
                    t.push(format!("{}{}", a, b));
                }
            }
            ans = t;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #17](https://leetcode.cn/problems/letter-combinations-of-a-phone-number/description/) · [LeetCode #17](https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/)。
