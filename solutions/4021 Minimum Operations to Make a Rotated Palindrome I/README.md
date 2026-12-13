# [4021. 得到旋转回文字符串的最少操作次数 I (Minimum Operations to Make a Rotated Palindrome I)](https://leetcode.cn/problems/minimum-operations-to-make-a-rotated-palindrome-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-a-rotated-palindrome-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/description/) | 源码：[JavaScript](./4021%20Minimum%20Operations%20to%20Make%20a%20Rotated%20Palindrome%20I.js) · [Go](./4021%20Minimum%20Operations%20to%20Make%20a%20Rotated%20Palindrome%20I.go) · [Rust](./4021%20Minimum%20Operations%20to%20Make%20a%20Rotated%20Palindrome%20I.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code> 。</p>

<p>你可以按任意顺序执行以下操作任意次（包括零次）：</p>

<ul>
	<li><strong>递增</strong>：选择任意一个下标 <code>i</code> 并将 <code>s[i]</code> 替换为下一个小写英文字母。<code>'z'</code> 之后的字母是 <code>'a'</code> 。</li>
	<li><strong>左旋</strong>：将字符串的第一个字符移动到末尾。</li>
</ul>

<p>返回使 <code>s</code> 成为 <strong>回文串</strong> 所需的 <strong>最少</strong> 操作次数。</p>

<p><strong>回文串</strong> 是正着读和反着读都一样的字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>
一种最优方案：

<ul>
	<li>左旋字符串：<code>"abc" -&gt; "bca"</code> 。</li>
	<li>递增 <code>'a'</code> 为 <code>'b'</code>：<code>"bca" -&gt; "bcb"</code> 。</li>
	<li><code>"bcb"</code> 是一个回文串。因此，答案是 2 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "yb"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将第一个字符递增三次：<code>"yb" -&gt; "zb" -&gt; "ab" -&gt; "bb"</code> 。</li>
	<li><code>"bb"</code> 是一个回文串。因此，答案是 3 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 2000</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 左旋次数 $k$ 只有 $n\le 2000$ 种，对每种旋转再扫描一半回文对是 $O(n^2)$，符合限制。
>
> 一对字母只能沿环向前递增，变成相同字母的最少次数是环上较短弧 $\min(d,26-d)$，最优目标必为二者之一。
>
> 把旋转代价 $k$ 与所有配对的递增代价相加，取最小值即可。

我们可以枚举左旋次数 $k$（ $0 \leq k < n$），其代价为 $k$。左旋 $k$ 次后，新串下标 $i$ 对应原串下标 $(i + k) \bmod n$。

对于每一对应对称位置上的字符，需要通过递增操作使它们变成同一个字母。由于只能向前递增（`'z'` 之后回到 `'a'`），将两个字母变成相同字母的最少次数等于它们在字母环上的较短弧长，即 $\min(d, 26 - d)$，其中 $d$ 为两个字母编号之差的绝对值。最优目标字母一定是这两个字母之一。

对所有 $k$ 取最小值即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> There are only $n\le 2000$ left rotations, and pairing characters after each rotation is $O(n^2)$, which fits the limit.
>
> Letters may only increment around the alphabet, so the cheapest way to equalise a pair is the shorter arc $\min(d,26-d)$; the optimal target is one of the two letters.
>
> Adding the rotation cost $k$ to every pair's increment cost and taking the minimum yields the answer.

We enumerate the number of left rotations $k$ ($0 \leq k < n$), which costs $k$ operations. After $k$ left rotations, index $i$ in the new string corresponds to index $(i + k) \bmod n$ in the original string.

For each pair of symmetric positions, we need to make the two characters the same by increment operations. Since we can only increment forward (`'z'` wraps to `'a'`), the minimum number of increments to make two letters equal is the shorter arc length on the letter ring, i.e., $\min(d, 26 - d)$, where $d$ is the absolute difference of their letter indices. The optimal target letter is always one of the two letters.

We take the minimum over all $k$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["枚举左旋次数 k 从 0 到 n-1, 初值 t=k"]
    A --> B["双指针 i, j 从两端向中间遍历对称位置"]
    B --> C["计算旋转后两字符环差 d = |x - y|"]
    C --> D["累加较短递增弧 min(d, 26 - d) 到 t"]
    D --> E["本轮配对完毕后更新全局最小值 ans"]
    E --> F{"是否枚举完所有 k?"}
    F -->|"否"| A
    F -->|"是"| Z(["返回最少操作次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4021 Minimum Operations to Make a Rotated Palindrome I.js](./4021%20Minimum%20Operations%20to%20Make%20a%20Rotated%20Palindrome%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minOperations(s) {
    const n = s.length;
    let ans = Infinity;
    for(let k = 0; k < n; k++){
        let t = k;
        let i = 0;
        let j = n - 1;
        while(i < j){
            const x = s.charCodeAt((i + k) % n) - 97;
            const y = s.charCodeAt((j + k) % n) - 97;
            const d = Math.abs(x - y);
            t += Math.min(d, 26 - d);
            i++;
            j--;
        }
        ans = Math.min(ans, t);
    }
    return ans;
}
```

### Go

> 源码：[4021 Minimum Operations to Make a Rotated Palindrome I.go](./4021%20Minimum%20Operations%20to%20Make%20a%20Rotated%20Palindrome%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/description/

func minOperations(s string) int {
	n := len(s)
	ans := int(^uint(0) >> 1)

	for k := 0; k < n; k++ {
		t := k
		i, j := 0, n-1

		for i < j {
			x := int(s[(i+k)%n] - 'a')
			y := int(s[(j+k)%n] - 'a')

			d := abs(x - y)
			t += min(d, 26-d)

			i++
			j--
		}

		ans = min(ans, t)
	}

	return ans
}

func abs(x int) int {
	return max(x, -x)
}
```

### Rust

> 源码：[4021 Minimum Operations to Make a Rotated Palindrome I.rs](./4021%20Minimum%20Operations%20to%20Make%20a%20Rotated%20Palindrome%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/description/

impl Solution {
    pub fn min_operations(s: String) -> i32 {
        let s = s.as_bytes();
        let n = s.len();
        let mut ans = i32::MAX;

        for k in 0..n {
            let mut t = k as i32;
            let (mut i, mut j) = (0usize, n - 1);
            while i < j {
                let x = (s[(i + k) % n] - b'a') as i32;
                let y = (s[(j + k) % n] - b'a') as i32;
                let d = (x - y).abs();
                t += d.min(26 - d);
                i += 1;
                j -= 1;
            }
            ans = ans.min(t);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4021](https://leetcode.cn/problems/minimum-operations-to-make-a-rotated-palindrome-i/description/) · [LeetCode #4021](https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/description/)。
