# [1945. 字符串转化后的各位数字之和 (Sum of Digits of String After Convert)](https://leetcode.cn/problems/sum-of-digits-of-string-after-convert/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-digits-of-string-after-convert/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-digits-of-string-after-convert/description/) | 源码：[JavaScript](./1945%20Sum%20of%20Digits%20of%20String%20After%20Convert.js) · [Go](./1945%20Sum%20of%20Digits%20of%20String%20After%20Convert.go) · [Rust](./1945%20Sum%20of%20Digits%20of%20String%20After%20Convert.rs)

## 题目描述

<p>给你一个由小写字母组成的字符串 <code>s</code> ，以及一个整数 <code>k</code> 。你的任务是通过一种特殊处理将字符串转为整数，然后通过重复对它的数位求和&nbsp;<code>k</code> 次来进行转换。更具体地说，执行以下步骤：</p>

<ol>
	<li>用字母在字母表中的位置&nbsp;<strong>替换&nbsp;</strong>该字母，将 <code>s</code> <strong>转化</strong> 为一个整数（也就是，<code>'a'</code> 用 <code>1</code> 替换，<code>'b'</code> 用 <code>2</code> 替换，... <code>'z'</code> 用 <code>26</code> 替换）。</li>
	<li>接着，将整数 <strong>转换</strong> 为其 <strong>各位数字之和</strong> 。</li>
	<li>共重复 <strong>转换</strong> 操作（第 2 步）&nbsp;<code>k</code><strong> 次</strong> 。</li>
</ol>

<p>例如，如果 <code>s = "zbax"</code> 且 <code>k = 2</code> ，那么执行下述步骤后得到的结果是整数 <code>8</code> ：</p>

<ul>
	<li><strong>转化：</strong><code>"zbax" ➝ "(26)(2)(1)(24)" ➝ "262124" ➝ 262124</code></li>
	<li><strong>转换 #1</strong>：<code>262124&nbsp;➝ 2 + 6 + 2 + 1 + 2 + 4&nbsp;➝ 17</code></li>
	<li><strong>转换 #2</strong>：<code>17 ➝ 1 + 7 ➝ 8</code></li>
</ul>

<p>返回执行上述 <strong>操作</strong> 后得到的 <strong>结果整数</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<div class="example-block"><strong>输入：</strong>s = "iiii", k = 1</div>

<div class="example-block"><strong>输出：</strong>36</div>

<div class="example-block"><strong>解释：</strong></div>

<div class="example-block">操作如下：</div>

<ul>
	<li class="example-block">转化："iiii" ➝ "(9)(9)(9)(9)" ➝ "9999" ➝ 9999</li>
	<li class="example-block">转换 #1：9999 ➝ 9 + 9 + 9 + 9 ➝ 36</li>
</ul>

<div class="example-block">因此，结果整数为 36 。</div>

<div class="example-block">&nbsp;</div>

<p><strong>示例 2：</strong></p>

<div class="example-block"><strong>输入：</strong>s = "leetcode", k = 2</div>

<div class="example-block"><strong>输出：</strong>6</div>

<div class="example-block"><strong>解释：</strong></div>

<div class="example-block">操作如下：</div>

<ul>
	<li class="example-block">转化："leetcode" ➝ "(12)(5)(5)(20)(3)(15)(4)(5)" ➝ "12552031545" ➝ 12552031545</li>
	<li class="example-block">转换 #1：12552031545 ➝ 1 + 2 + 5 + 5 + 2 + 0 + 3 + 1 + 5 + 4 + 5 ➝ 33</li>
	<li class="example-block">转换 #2：33 ➝ 3 + 3 ➝ 6</li>
</ul>

<p class="example-block">因此，结果整数为 6 。</p>

<p class="example-block">&nbsp;</p>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "zbax", k = 2</span></p>

<p><span class="example-io"><b>输出：</b>8</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 10</code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 先把字母换成位置数字再做 $k$ 次数位和。变换规则已给定，按描述模拟即可。
>
> 字母映射后字符串长度仍为 $O(n)$，随后每次数位和使值迅速变小，循环 $k$ 次后转回整数。

根据题目描述进行模拟即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Map letters to their alphabet indices, then apply digit-sum $k$ times. The statement is already an algorithm.
>
> The mapped string has length $O(n)$; each digit-sum shrinks the value, and after $k$ rounds we convert back to an integer.

We can simulate the process described in the problem.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与变换次数 k"]) --> A["将每个字母转为字母表序号并拼接成数字串"]
    A --> B["循环执行 k 次转换"]
    B --> C["累加当前字符串各位数字之和 t"]
    C --> D["将求和结果 t 转回字符串继续下轮"]
    D --> E{"已完成 k 次?"}
    E -->|"否"| B
    E -->|"是"| Z(["将最终字符串转为整数返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1945 Sum of Digits of String After Convert.js](./1945%20Sum%20of%20Digits%20of%20String%20After%20Convert.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-digits-of-string-after-convert/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function getLucky(s, k) {
    let ans = '';
    for (const c of s){
        ans += c.charCodeAt(0) - 'a'.charCodeAt(0) + 1;
    }
    for(let i = 0; i < k; i++){
        let t = 0;
        for (const v of ans){
            t += Number(v);
        }
        ans = `${t}`;
    }
    return Number(ans);
}
```

### Go

> 源码：[1945 Sum of Digits of String After Convert.go](./1945%20Sum%20of%20Digits%20of%20String%20After%20Convert.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-digits-of-string-after-convert/description/

func getLucky(s string, k int) int {
	var t strings.Builder
	for _, c := range s {
		t.WriteString(strconv.Itoa(int(c - 'a' + 1)))
	}
	s = t.String()
	for k > 0 {
		k--
		t := 0
		for _, c := range s {
			t += int(c - '0')
		}
		s = strconv.Itoa(t)
	}
	ans, _ := strconv.Atoi(s)
	return ans
}
```

### Rust

> 源码：[1945 Sum of Digits of String After Convert.rs](./1945%20Sum%20of%20Digits%20of%20String%20After%20Convert.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-digits-of-string-after-convert/description/

impl Solution {
    pub fn get_lucky(s: String, k: i32) -> i32 {
        let mut ans = String::new();
        for c in s.as_bytes() {
            ans.push_str(&(c - b'a' + 1).to_string());
        }
        for _ in 0..k {
            let mut t = 0;
            for c in ans.as_bytes() {
                t += (c - b'0') as i32;
            }
            ans = t.to_string();
        }
        ans.parse().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1945](https://leetcode.cn/problems/sum-of-digits-of-string-after-convert/description/) · [LeetCode #1945](https://leetcode.com/problems/sum-of-digits-of-string-after-convert/description/)。
