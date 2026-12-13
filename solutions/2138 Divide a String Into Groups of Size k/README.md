# [2138. 将字符串拆分为若干长度为 k 的组 (Divide a String Into Groups of Size k)](https://leetcode.cn/problems/divide-a-string-into-groups-of-size-k/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/divide-a-string-into-groups-of-size-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/description/) | 源码：[JavaScript](./2138%20Divide%20a%20String%20Into%20Groups%20of%20Size%20k.js) · [Go](./2138%20Divide%20a%20String%20Into%20Groups%20of%20Size%20k.go) · [Rust](./2138%20Divide%20a%20String%20Into%20Groups%20of%20Size%20k.rs)

## 题目描述

<p>字符串 <code>s</code> 可以按下述步骤划分为若干长度为 <code>k</code> 的组：</p>

<ul>
	<li>第一组由字符串中的前 <code>k</code> 个字符组成，第二组由接下来的 <code>k</code> 个字符串组成，依此类推。每个字符都能够成为 <strong>某一个</strong> 组的一部分。</li>
	<li>对于最后一组，如果字符串剩下的字符 <strong>不足</strong> <code>k</code> 个，需使用字符 <code>fill</code> 来补全这一组字符。</li>
</ul>

<p>注意，在去除最后一个组的填充字符 <code>fill</code>（如果存在的话）并按顺序连接所有的组后，所得到的字符串应该是 <code>s</code> 。</p>

<p>给你一个字符串 <code>s</code> ，以及每组的长度 <code>k</code> 和一个用于填充的字符 <code>fill</code> ，按上述步骤处理之后，返回一个字符串数组，该数组表示 <code>s</code> 分组后 <strong>每个组的组成情况</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abcdefghi", k = 3, fill = 'x'
<strong>输出：</strong>["abc","def","ghi"]
<strong>解释：</strong>
前 3 个字符是 "abc" ，形成第一组。
接下来 3 个字符是 "def" ，形成第二组。
最后 3 个字符是 "ghi" ，形成第三组。
由于所有组都可以由字符串中的字符完全填充，所以不需要使用填充字符。
因此，形成 3 组，分别是 "abc"、"def" 和 "ghi" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcdefghij", k = 3, fill = 'x'
<strong>输出：</strong>["abc","def","ghi","jxx"]
<strong>解释：</strong>
与前一个例子类似，形成前三组 "abc"、"def" 和 "ghi" 。
对于最后一组，字符串中仅剩下字符 'j' 可以用。为了补全这一组，使用填充字符 'x' 两次。
因此，形成 4 组，分别是 "abc"、"def"、"ghi" 和 "jxx" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
	<li><code>fill</code> 是一个小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 按长度 $k$ 切分字符串，最后一组不足则用 $\textit{fill}$ 补齐。规则明确，模拟即可。
>
> 步长为 $k$ 取切片，再用 $\texttt{ljust}$ 填充。
>
> 结果列表长度约为 $n/k$。

我们可以直接模拟题目描述的过程，将字符串 $s$ 按照长度 $k$ 进行分组，然后对于最后一组不足 $k$ 个字符的情况，使用字符 $\textit{fill}$ 进行填充。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Split $s$ into blocks of length $k$ and pad the last block with $\textit{fill}$. The rule is direct.
>
> Take slices with step $k$ and $\texttt{ljust}$ each one.
>
> The number of groups is about $n/k$.

We can directly simulate the process described in the problem statement, dividing the string $s$ into groups of length $k$. For the last group, if it contains fewer than $k$ characters, we use the character $\textit{fill}$ to pad it.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s、组长 k 与填充符 fill"]) --> A["初始化结果列表 ans, 下标 i = 0"]
    A --> B["按步长 k 截取子串 sub = s[i : i + k]"]
    B --> C{"sub 长度小于 k?"}
    C -->|"是"| D["在 sub 末尾补齐 fill 至长度 k"]
    C -->|"否"| E["将 sub 加入结果列表 ans, i += k"]
    D --> E
    E --> F{"i 小于 s.length?"}
    F -->|"是"| B
    F -->|"否"| Z(["返回分组后的字符串数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2138 Divide a String Into Groups of Size k.js](./2138%20Divide%20a%20String%20Into%20Groups%20of%20Size%20k.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @param {character} fill
 * @return {string[]}
 */
function divideString(s, k, fill) {
    const ans = [];
    for(let i = 0; i < s.length; i += k){
        ans.push(s.slice(i, i + k).padEnd(k, fill));
    }
    return ans;
}
```

### Go

> 源码：[2138 Divide a String Into Groups of Size k.go](./2138%20Divide%20a%20String%20Into%20Groups%20of%20Size%20k.go)

```go
// @desc see:https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/description/

func divideString(s string, k int, fill byte) (ans []string) {
	n := len(s)
	if n%k != 0 {
		s += strings.Repeat(string(fill), k-n%k)
	}
	for i := 0; i < len(s)/k; i++ {
		ans = append(ans, s[i*k:(i+1)*k])
	}
	return
}
```

### Rust

> 源码：[2138 Divide a String Into Groups of Size k.rs](./2138%20Divide%20a%20String%20Into%20Groups%20of%20Size%20k.rs)

```rust
// @desc see:https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/description/

use std::iter;

impl Solution {
    pub fn divide_string(s: String, k: i32, fill: char) -> Vec<String> {
        let n = s.len();
        let k = k.cast_unsigned() as usize;
        let mut prev = 0;
        let mut result = Vec::with_capacity(s.len().div_ceil(k));

        while let Some(s) = s.get(prev..prev + k) {
            result.push(s.to_string());

            prev += k;
        }

        if n != prev {
            let mut group = s[prev..].to_string();

            group.extend(iter::repeat_n(fill, k - (n - prev)));

            result.push(group);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2138](https://leetcode.cn/problems/divide-a-string-into-groups-of-size-k/description/) · [LeetCode #2138](https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/description/)。
