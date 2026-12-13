# [443. 压缩字符串 (String Compression)](https://leetcode.cn/problems/string-compression/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/string-compression/description/) · [LeetCode 英文题面](https://leetcode.com/problems/string-compression/description/) | 源码：[JavaScript](./443%20String%20Compression.js) · [Go](./443%20String%20Compression.go) · [Rust](./443%20String%20Compression.rs)

## 题目描述

<p>给你一个字符数组 <code>chars</code> ，请使用下述算法压缩：</p>

<p>从一个空字符串 <code>s</code> 开始。对于 <code>chars</code> 中的每组 <strong>连续重复字符</strong> ：</p>

<ul>
	<li>如果这一组长度为 <code>1</code> ，则将字符追加到 <code>s</code> 中。</li>
	<li>否则，需要向 <code>s</code> 追加字符，后跟这一组的长度。</li>
</ul>

<p>压缩后得到的字符串 <code>s</code> <strong>不应该直接返回</strong> ，需要转储到字符数组 <code>chars</code> 中。需要注意的是，如果组长度为 <code>10</code> 或 <code>10</code> 以上，则在 <code>chars</code> 数组中会被拆分为多个字符。</p>

<p>请在 <strong>修改完输入数组后</strong> ，返回该数组的新长度。</p>

<p>你必须设计并实现一个只使用常量额外空间的算法来解决此问题。</p>

<p><strong>注意：</strong>数组中超出返回长度的字符无关紧要，应予忽略。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>chars = ["a","a","b","b","c","c","c"]
<strong>输出：</strong>6
<strong>解释：</strong>分组是 "aa"、"bb" 和 "ccc"，压缩为 "a2b2c3"。
在原地修改输入数组之后，chars 的前 6 个字符应为 ["a","2","b","2","c","3"]。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>chars = ["a"]
<strong>输出：</strong>1
<strong>解释：</strong>唯一的组是 "a"，因为它是一个单独的字符，所以保持不变。
在原地修改输入数组后，chars 的第一个字符应为 ["a"]。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>chars = ["a","b","b","b","b","b","b","b","b","b","b","b","b"]
<strong>输出：</strong>4
<strong>解释：</strong>分组是 "a" 和 "bbbbbbbbbbbb"，压缩为"ab12"。
在对输入数组进行原地修改后，chars 的前 4 个字符应为 ["a","b","1","2"]。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= chars.length &lt;= 2000</code></li>
	<li><code>chars[i]</code> 可以是小写英文字母、大写英文字母、数字或符号</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 连续相同字符要写成字符加次数（次数大于 $1$ 时），且必须原地写回。另开字符串再拷贝违反空间要求。
>
> 读指针 $i$ 找一段相同字符，写指针 $k$ 先写字符，长度大于 $1$ 再写十进制各位。 $i$ 跳到下一段。
>
> 写指针不超越读指针：压缩后长度不超过原长，从左覆盖是安全的。返回 $k$ 作为新长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A run becomes the character plus its count (when the count is greater than $1$), written in place. A second buffer would break the space bound.
>
> Read pointer $i$ finds a run; write pointer $k$ stores the character and, if needed, the decimal digits. Then $i$ jumps to the next run.
>
> The write pointer never passes the read pointer: a compressed prefix is never longer than the original, so overwriting from the left is safe. Return $k$ as the new length.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符数组 chars"]) --> A["初始化写指针 write = 0 与读指针 i = 0"]
    A --> B["内层指针 j 向右扫描连续相同字符段"]
    B --> C["写入 chars[write++] = chars[i]"]
    C --> D{"连续段长度 j - i 大于 1?"}
    D -->|"是"| E["将段长数字逐位写入 chars[write++]"]
    D -->|"否"| F["令 i = j 进入下一段"]
    E --> F
    F -->|"未到末尾"| B
    F -->|"遍历结束"| Z(["返回新长度 write"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[443 String Compression.js](./443%20String%20Compression.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/string-compression/description/
 */

/**
 * @param {character[]} chars
 * @return {number}
 */
var compress = function (chars) {
  let write = 0;
  for (let i = 0; i < chars.length;) {
    let j = i;
    while (j < chars.length && chars[j] === chars[i]) j++;
    chars[write++] = chars[i];
    if (j - i > 1) for (const digit of String(j - i)) chars[write++] = digit;
    i = j;
  }
  return write;
};
```

### Go

> 源码：[443 String Compression.go](./443%20String%20Compression.go)

```go
// @desc see:https://leetcode.com/problems/string-compression/description/

func compress(chars []byte) int {
	i, k, n := 0, 0, len(chars)
	for i < n {
		j := i + 1
		for j < n && chars[j] == chars[i] {
			j++
		}
		chars[k] = chars[i]
		k++
		if j-i > 1 {
			cnt := strconv.Itoa(j - i)
			for _, c := range cnt {
				chars[k] = byte(c)
				k++
			}
		}
		i = j
	}
	return k
}
```

### Rust

> 源码：[443 String Compression.rs](./443%20String%20Compression.rs)

```rust
// @desc see:https://leetcode.com/problems/string-compression/description/

impl Solution {
    pub fn compress(chars: &mut Vec<char>) -> i32 {
        let (mut i, mut k, n) = (0, 0, chars.len());
        while i < n {
            let mut j = i + 1;
            while j < n && chars[j] == chars[i] {
                j += 1;
            }
            chars[k] = chars[i];
            k += 1;

            if j - i > 1 {
                let cnt = (j - i).to_string();
                for c in cnt.chars() {
                    chars[k] = c;
                    k += 1;
                }
            }
            i = j;
        }
        k as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #443](https://leetcode.cn/problems/string-compression/description/) · [LeetCode #443](https://leetcode.com/problems/string-compression/description/)。
