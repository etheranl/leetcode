# [3019. 按键变更的次数 (Number of Changing Keys)](https://leetcode.cn/problems/number-of-changing-keys/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-changing-keys/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-changing-keys/description/) | 源码：[JavaScript](./3019%20Number%20of%20Changing%20Keys.js) · [Go](./3019%20Number%20of%20Changing%20Keys.go) · [Rust](./3019%20Number%20of%20Changing%20Keys.rs)

## 题目描述

<p>给你一个下标从<strong> 0</strong> 开始的字符串 <code>s</code> ，该字符串由用户输入。按键变更的定义是：使用与上次使用的按键不同的键。例如 <code>s = "ab"</code> 表示按键变更一次，而 <code>s = "bBBb"</code> 不存在按键变更。</p>

<p>返回用户输入过程中按键变更的次数。</p>

<p><strong>注意：</strong><code>shift</code> 或 <code>caps lock</code> 等修饰键不计入按键变更，也就是说，如果用户先输入字母 <code>'a'</code> 然后输入字母 <code>'A'</code> ，不算作按键变更。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aAbBcC"
<strong>输出：</strong>2
<strong>解释：</strong> 
从 s[0] = 'a' 到 s[1] = 'A'，不存在按键变更，因为不计入 caps lock 或 shift 。
从 s[1] = 'A' 到 s[2] = 'b'，按键变更。
从 s[2] = 'b' 到 s[3] = 'B'，不存在按键变更，因为不计入 caps lock 或 shift 。
从 s[3] = 'B' 到 s[4] = 'c'，按键变更。
从 s[4] = 'c' 到 s[5] = 'C'，不存在按键变更，因为不计入 caps lock 或 shift 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "AaAaAaaA"
<strong>输出：</strong>0
<strong>解释：</strong> 不存在按键变更，因为这个过程中只按下字母 'a' 和 'A' ，不需要进行按键变更。<!-- notionvc: 8849fe75-f31e-41dc-a2e0-b7d33d8427d2 -->
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由英文大写字母和小写字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 大小写视为同一按键， $n \le 100$。相邻字符若忽略大小写后不同，则计一次变更。
>
> 先将整串转为小写，再对相邻对计数即可，无需模拟键盘。

我们可以遍历字符串，每次判断当前字符的小写形式是否与前一个字符的小写形式相同，如果不同则说明发生了按键变更，将答案加一即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> Case is ignored and $n \le 100$. A change occurs when two adjacent characters differ after lowercasing.
>
> Lowercase the string once and count unequal adjacent pairs; no keyboard simulation is required.

We can traverse the string, each time checking whether the lowercase form of the current character is the same as the lowercase form of the previous character. If they are different, it means that the key has been changed, and we can increment the answer accordingly.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["将 s 全部转为小写, 初始化 ans = 0"]
    A --> B["从 i = 1 遍历到 s 末尾"]
    B --> C{"s[i] ≠ s[i - 1]?"}
    C -->|"是"| D["ans 加 1"]
    C -->|"否"| E["跳过"]
    D --> F{"还有字符?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3019 Number of Changing Keys.js](./3019%20Number%20of%20Changing%20Keys.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-changing-keys/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function countKeyChanges(s) {
    s = s.toLowerCase();
    let ans = 0;
    for(let i = 1; i < s.length; ++i){
        if (s[i] !== s[i - 1]) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[3019 Number of Changing Keys.go](./3019%20Number%20of%20Changing%20Keys.go)

```go
// @desc see:https://leetcode.com/problems/number-of-changing-keys/description/

func countKeyChanges(s string) (ans int) {
	s = strings.ToLower(s)
	for i, c := range s[1:] {
		if byte(c) != s[i] {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3019 Number of Changing Keys.rs](./3019%20Number%20of%20Changing%20Keys.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-changing-keys/description/

impl Solution {
    pub fn count_key_changes(s: String) -> i32 {
        let s = s.to_lowercase();
        let bytes = s.as_bytes();
        let mut ans = 0;
        for i in 1..bytes.len() {
            if bytes[i] != bytes[i - 1] {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3019](https://leetcode.cn/problems/number-of-changing-keys/description/) · [LeetCode #3019](https://leetcode.com/problems/number-of-changing-keys/description/)。
