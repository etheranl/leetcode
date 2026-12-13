# [3628. 插入一个字母的最大子序列数 (Maximum Number of Subsequences After One Inserting)](https://leetcode.cn/problems/maximum-number-of-subsequences-after-one-inserting/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-subsequences-after-one-inserting/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-subsequences-after-one-inserting/description/) | 源码：[JavaScript](./3628%20Maximum%20Number%20of%20Subsequences%20After%20One%20Inserting.js) · [Go](./3628%20Maximum%20Number%20of%20Subsequences%20After%20One%20Inserting.go) · [Rust](./3628%20Maximum%20Number%20of%20Subsequences%20After%20One%20Inserting.rs)

## 题目描述

<p>给你一个由大写英文字母组成的字符串 <code>s</code>。</p>

<p>你可以在字符串的&nbsp;<strong>任意&nbsp;</strong>位置（包括字符串的开头或结尾）<strong>最多插入一个&nbsp;</strong>大写英文字母。</p>

<p>返回在&nbsp;<strong>最多插入一个字母&nbsp;</strong>后，字符串中可以形成的 <code>"LCT"</code> 子序列的&nbsp;<strong>最大&nbsp;</strong>数量。</p>

<p><strong>子序列&nbsp;</strong>是从另一个字符串中删除某些字符（可以不删除）且不改变剩余字符顺序后得到的一个&nbsp;<strong>非空&nbsp;</strong>字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "LMCT"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>可以在字符串 <code>s</code> 的开头插入一个 <code>"L"</code>，变为 <code>"LLMCT"</code>，其中包含 2 个子序列，分别位于下标&nbsp;[0, 3, 4] 和 [1, 3, 4]。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "LCCT"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>可以在字符串 <code>s</code> 的开头插入一个 <code>"L"</code>，变为 <code>"LLCCT"</code>，其中包含 4 个子序列，分别位于下标&nbsp;[0, 2, 4]、[0, 3, 4]、[1, 2, 4] 和 [1, 3, 4]。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "L"</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>插入一个字母无法获得子序列 <code>"LCT"</code>，结果为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由大写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 「LCT」子序列可在扫描时用左侧 $L$ 数与右侧 $T$ 数相乘，于每个 $C$ 处累加。插入至多一个字母， $n\le 10^5$，不能对每个插入位置重算。
>
> 插入 $L$ 增加原串中「CT」的个数，插入 $T$ 增加「LC」，插入 $C$ 增加某个位置左侧 $L$ 与右侧 $T$ 之积。后两者可一次扫描，前者用二元子序列计数。
>
> 扫描维护 $l,r$ 并记录最大的 $l\cdot r$，再与 $\textit{calc}(\textit{LC})$、 $\textit{calc}(\textit{CT})$ 取最大，加到原串的「LCT」个数上。

我们可以先计算出原字符串中 "LCT" 的子序列数量，然后考虑插入一个字母的情况。

计算 "LCT" 子序列的数量可以通过遍历字符串来实现。我们可以枚举中间的 "C"，用两个变量 $l$ 和 $r$ 分别维护左右两侧的 "L" 和 "T" 的数量。对于每个 "C"，我们可以计算出它左侧的 "L" 的数量和右侧的 "T" 的数量，从而得到以该 "C" 为中间的 "LCT" 子序列数量为 $l \times r$，累加到总数中。

接下来，我们需要考虑插入一个字母的情况。考虑到插入一个 "L" 或 "C" 或 "T" 的情况：

- 插入一个 "L"，那么我们只需要统计原字符串中 "CT" 的子序列数量。
- 插入一个 "T"，那么我们只需要统计原字符串中 "LC" 的子序列数量。
- 插入一个 "C"，那么我们只需要统计原字符串中 "LT" 的子序列数量，这种情况下，我们可以在前面枚举的过程中，维护一个变量 $mx$，表示当前最大的 $l \times r$ 的值。

最后，我们将原字符串中 "LCT" 的子序列数量加上插入一个字母后的最大子序列数量，得到最终结果。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> "LCT" subsequences are counted by multiplying left-hand $L$s and right-hand $T$s at each $C$. One optional insertion and $n\le 10^5$ forbid recomputing every site.
>
> Inserting $L$ adds the number of "CT" pairs, inserting $T$ adds "LC", and inserting $C$ adds some $l\cdot r$. The last is available in the same scan; the first two are two-letter subsequence counts.
>
> While walking, maintain $l,r$ and the maximum $l\cdot r$, then take the max with $\textit{calc}(\textit{LC})$ and $\textit{calc}(\textit{CT})$ and add it to the original "LCT" count.

We can first calculate the number of "LCT" subsequences in the original string, then consider the case of inserting one letter.

The number of "LCT" subsequences can be calculated by traversing the string. We can enumerate the middle "C" and use two variables $l$ and $r$ to maintain the counts of "L" on the left and "T" on the right respectively. For each "C", we can calculate the number of "L"s on its left and the number of "T"s on its right, thus obtaining the number of "LCT" subsequences with this "C" as the middle character as $l \times r$, and accumulate it to the total count.

Next, we need to consider the case of inserting one letter. Consider inserting an "L", "C", or "T":

- Insert an "L": we only need to count the number of "CT" subsequences in the original string.
- Insert a "T": we only need to count the number of "LC" subsequences in the original string.
- Insert a "C": we only need to count the number of "LT" subsequences in the original string. In this case, during the enumeration process above, we can maintain a variable $mx$ representing the current maximum value of $l \times r$.

Finally, we add the number of "LCT" subsequences in the original string to the maximum number of subsequences after inserting one letter to get the final result.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计原串中 LC、CT 与 LCT 子序列数量"]
    A --> B["扫描字符串维护左侧 L 计数 l 与右侧 T 计数 r"]
    B --> C["在每个位置记录最大插入 C 增量 l * r"]
    C --> D["比较插入 L (+CT)、插入 T (+LC) 与插入 C (+max(l*r))"]
    D --> Z(["返回原 LCT 数量加上最大增量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3628 Maximum Number of Subsequences After One Inserting.js](./3628%20Maximum%20Number%20of%20Subsequences%20After%20One%20Inserting.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-subsequences-after-one-inserting/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function numOfSubsequences(s) {
    const calc = (t)=>{
        let [cnt, a] = [
            0,
            0
        ];
        for (const c of s){
            if (c === t[1]) cnt += a;
            if (c === t[0]) a++;
        }
        return cnt;
    };
    let [l, r] = [
        0,
        0
    ];
    for (const c of s){
        if (c === 'T') r++;
    }
    let [ans, mx] = [
        0,
        0
    ];
    for (const c of s){
        if (c === 'T') r--;
        if (c === 'C') ans += l * r;
        if (c === 'L') l++;
        mx = Math.max(mx, l * r);
    }
    mx = Math.max(mx, calc('LC'));
    mx = Math.max(mx, calc('CT'));
    ans += mx;
    return ans;
}
```

### Go

> 源码：[3628 Maximum Number of Subsequences After One Inserting.go](./3628%20Maximum%20Number%20of%20Subsequences%20After%20One%20Inserting.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-subsequences-after-one-inserting/description/

func numOfSubsequences(s string) int64 {
	calc := func(t string) int64 {
		cnt, a := int64(0), int64(0)
		for _, c := range s {
			if c == rune(t[1]) {
				cnt += a
			}
			if c == rune(t[0]) {
				a++
			}
		}
		return cnt
	}

	l, r := int64(0), int64(0)
	for _, c := range s {
		if c == 'T' {
			r++
		}
	}

	ans, mx := int64(0), int64(0)
	for _, c := range s {
		if c == 'T' {
			r--
		}
		if c == 'C' {
			ans += l * r
		}
		if c == 'L' {
			l++
		}
		mx = max(mx, l*r)
	}
	mx = max(mx, calc("LC"), calc("CT"))
	ans += mx
	return ans
}
```

### Rust

> 源码：[3628 Maximum Number of Subsequences After One Inserting.rs](./3628%20Maximum%20Number%20of%20Subsequences%20After%20One%20Inserting.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-subsequences-after-one-inserting/description/

impl Solution {
    pub fn num_of_subsequences(s: String) -> i64 {
        let mut right_t = s.bytes().map(|c| u64::from(c == b'T')).sum::<u64>();
        let mut c = 0;
        let mut l = 0;
        let mut ct = 0;
        let mut lc = 0;
        let mut lct = 0;
        let mut max_c_increase = 0;

        for ch in s.bytes() {
            max_c_increase = max_c_increase.max(l * right_t);

            match ch {
                b'C' => {
                    c += 1;
                    lc += l;
                }
                b'L' => l += 1,
                b'T' => {
                    right_t -= 1;
                    ct += c;
                    lct += lc;
                }
                _ => {}
            }
        }

        (lct + ct.max(lc).max(max_c_increase)).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3628](https://leetcode.cn/problems/maximum-number-of-subsequences-after-one-inserting/description/) · [LeetCode #3628](https://leetcode.com/problems/maximum-number-of-subsequences-after-one-inserting/description/)。
