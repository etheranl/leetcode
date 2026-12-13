# [3234. 统计 1 显著的字符串的数量 (Count the Number of Substrings With Dominant Ones)](https://leetcode.cn/problems/count-the-number-of-substrings-with-dominant-ones/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-substrings-with-dominant-ones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-substrings-with-dominant-ones/description/) | 源码：[JavaScript](./3234%20Count%20the%20Number%20of%20Substrings%20With%20Dominant%20Ones.js) · [Go](./3234%20Count%20the%20Number%20of%20Substrings%20With%20Dominant%20Ones.go) · [Rust](./3234%20Count%20the%20Number%20of%20Substrings%20With%20Dominant%20Ones.rs)

## 题目描述

<p>给你一个二进制字符串 <code>s</code>。</p>

<p>请你统计并返回其中 <strong>1 显著 </strong> 的 <span data-keyword="substring-nonempty">子字符串</span> 的数量。</p>

<p>如果字符串中 1 的数量 <strong>大于或等于</strong> 0 的数量的 <strong>平方</strong>，则认为该字符串是一个 <strong>1 显著</strong> 的字符串 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "00011"</span></p>

<p><strong>输出：</strong><span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>1 显著的子字符串如下表所示。</p>
</div>

<table>
	<thead>
		<tr>
			<th>i</th>
			<th>j</th>
			<th>s[i..j]</th>
			<th>0 的数量</th>
			<th>1 的数量</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>3</td>
			<td>3</td>
			<td>1</td>
			<td>0</td>
			<td>1</td>
		</tr>
		<tr>
			<td>4</td>
			<td>4</td>
			<td>1</td>
			<td>0</td>
			<td>1</td>
		</tr>
		<tr>
			<td>2</td>
			<td>3</td>
			<td>01</td>
			<td>1</td>
			<td>1</td>
		</tr>
		<tr>
			<td>3</td>
			<td>4</td>
			<td>11</td>
			<td>0</td>
			<td>2</td>
		</tr>
		<tr>
			<td>2</td>
			<td>4</td>
			<td>011</td>
			<td>1</td>
			<td>2</td>
		</tr>
	</tbody>
</table>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "101101"</span></p>

<p><strong>输出：</strong><span class="example-io">16</span></p>

<p><strong>解释：</strong></p>

<p>1 不显著的子字符串如下表所示。</p>

<p>总共有 21 个子字符串，其中 5 个是 1 不显著字符串，因此有 16 个 1 显著子字符串。</p>
</div>

<table>
	<thead>
		<tr>
			<th>i</th>
			<th>j</th>
			<th>s[i..j]</th>
			<th>0 的数量</th>
			<th>1 的数量</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>1</td>
			<td>1</td>
			<td>0</td>
			<td>1</td>
			<td>0</td>
		</tr>
		<tr>
			<td>4</td>
			<td>4</td>
			<td>0</td>
			<td>1</td>
			<td>0</td>
		</tr>
		<tr>
			<td>1</td>
			<td>4</td>
			<td>0110</td>
			<td>2</td>
			<td>2</td>
		</tr>
		<tr>
			<td>0</td>
			<td>4</td>
			<td>10110</td>
			<td>2</td>
			<td>3</td>
		</tr>
		<tr>
			<td>1</td>
			<td>5</td>
			<td>01101</td>
			<td>2</td>
			<td>3</td>
		</tr>
	</tbody>
</table>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 4 * 10<sup>4</sup></code></li>
	<li><code>s</code> 仅包含字符 <code>'0'</code> 和 <code>'1'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 枚举

> **思考**
>
> 子串需满足 $c_1\ge c_0^2$。 $n\le 4\times 10^4$，枚举两端再计数为平方。由不等式知 $c_0\le\sqrt{n}$，固定左端后只需跳着枚举接下来的若干个 $0$。
>
> 预处理 $\textit{nxt}[i]$ 为 $i$ 起第一个 $0$ 的位置。对每个左端 $i$，沿 $0$ 的位置跳转并更新 $c_0$，在 $c_1$ 足够时把右端可滑动的长度计入。每起点至多 $O(\sqrt{n})$ 次跳跃。

根据题目描述，显著字符串满足 $\textit{cnt}_1 \geq \textit{cnt}_0^2$，那么 $\textit{cnt}_0$ 的最大值不超过 $\sqrt{n}$，其中 $n$ 是字符串的长度。因此我们可以枚举 $\textit{cnt}_0$ 的值，然后计算满足条件的子字符串数量。

我们首先预处理字符串中每个位置开始的第一个 $0$ 的位置，存储在数组 $\textit{nxt}$ 中，其中 $\textit{nxt}[i]$ 表示从位置 $i$ 开始的第一个 $0$ 的位置，如果不存在则为 $n$。

接下来，我们遍历字符串的每个位置 $i$ 作为子字符串的起始位置，初始化 $\textit{cnt}_0$ 的值为 $0$ 或 $1$（取决于当前位置是否为 $0$）。然后我们使用一个指针 $j$ 从位置 $i$ 开始，逐步跳转到下一个 $0$ 的位置，同时更新 $\textit{cnt}_0$ 的值。

对于从位置 $i$ 开始，且包含 $\textit{cnt}_0$ 个 $0$ 的子字符串，最多可以包含 $\textit{nxt}[j + 1] - i - \textit{cnt}_0$ 个 $1$。如果这个数量大于等于 $\textit{cnt}_0^2$，则说明存在满足条件的子字符串。此时需要判断字符串从右端点 $\textit{nxt}[j + 1] - 1$ 向左移动多少个位置，可以使得子字符串仍然满足条件。具体来说，右端点一共可以有 $\min(\textit{nxt}[j + 1] - j, \textit{cnt}_1 - \textit{cnt}_0^2 + 1)$ 种选择方式。我们将这些数量累加到答案中。然后将指针 $j$ 移动到下一个 $0$ 的位置，继续枚举下一个 $\textit{cnt}_0$ 的值，直到 $\textit{cnt}_0^2$ 超过字符串长度为止。

时间复杂度 $O(n \sqrt{n})$，空间复杂度 $O(n)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + Enumeration

> **Thinking**
>
> A substring needs $c_1\ge c_0^2$. $n\le 4\times 10^4$, so testing every pair of ends is quadratic. The inequality forces $c_0\le\sqrt{n}$, so after fixing the left end we only hop through a few zeros.
>
> $\textit{nxt}[i]$ is the first zero at or after $i$. From each $i$, jump along zeros, update $c_0$, and when $c_1$ is large enough add the number of valid right ends. Each start hops $O(\sqrt{n})$ times.

According to the problem description, a dominant string satisfies $\textit{cnt}_1 \geq \textit{cnt}_0^2$, which means the maximum value of $\textit{cnt}_0$ does not exceed $\sqrt{n}$, where $n$ is the length of the string. Therefore, we can enumerate the value of $\textit{cnt}_0$ and then calculate the number of substrings that satisfy the condition.

We first preprocess the position of the first $0$ starting from each position in the string, storing it in the array $\textit{nxt}$, where $\textit{nxt}[i]$ represents the position of the first $0$ starting from position $i$, or $n$ if it doesn't exist.

Next, we iterate through each position $i$ in the string as the starting position of the substring, initializing $\textit{cnt}_0$ to $0$ or $1$ (depending on whether the current position is $0$). Then we use a pointer $j$ starting from position $i$, jumping step by step to the position of the next $0$, while updating the value of $\textit{cnt}_0$.

For a substring starting at position $i$ and containing $\textit{cnt}_0$ zeros, it can contain at most $\textit{nxt}[j + 1] - i - \textit{cnt}_0$ ones. If this quantity is greater than or equal to $\textit{cnt}_0^2$, it means there exists a substring that satisfies the condition. At this point, we need to determine how many positions the right endpoint $\textit{nxt}[j + 1] - 1$ can move left while still satisfying the condition. Specifically, the right endpoint has a total of $\min(\textit{nxt}[j + 1] - j, \textit{cnt}_1 - \textit{cnt}_0^2 + 1)$ possible choices. We accumulate these counts to the answer. Then we move pointer $j$ to the position of the next $0$ and continue enumerating the next value of $\textit{cnt}_0$ until $\textit{cnt}_0^2$ exceeds the string length.

The time complexity is $O(n \sqrt{n})$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s"]) --> A["预处理 nxt[i] 为 i 起首个 0 的下标"]
    A --> B["枚举左端点 i，初始化 cnt0 与跳转位置 j"]
    B --> C["沿 nxt 跳转至下一 0 处并计算 cnt1"]
    C --> D{"cnt0² ≤ n?"}
    D -->|"否"| B
    D -->|"是"| E["若 cnt1 ≥ cnt0² 累加右端合法滑移长度"]
    E --> C
    B -->|"枚举完成"| Z(["返回显著子串总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3234 Count the Number of Substrings With Dominant Ones.js](./3234%20Count%20the%20Number%20of%20Substrings%20With%20Dominant%20Ones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-substrings-with-dominant-ones/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function numberOfSubstrings(s) {
    const n = s.length;
    const nxt = Array(n + 1).fill(0);
    nxt[n] = n;
    for(let i = n - 1; i >= 0; --i){
        nxt[i] = nxt[i + 1];
        if (s[i] === '0') {
            nxt[i] = i;
        }
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        let cnt0 = s[i] === '0' ? 1 : 0;
        let j = i;
        while(j < n && cnt0 * cnt0 <= n){
            const cnt1 = nxt[j + 1] - i - cnt0;
            if (cnt1 >= cnt0 * cnt0) {
                ans += Math.min(nxt[j + 1] - j, cnt1 - cnt0 * cnt0 + 1);
            }
            j = nxt[j + 1];
            ++cnt0;
        }
    }
    return ans;
}
```

### Go

> 源码：[3234 Count the Number of Substrings With Dominant Ones.go](./3234%20Count%20the%20Number%20of%20Substrings%20With%20Dominant%20Ones.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-substrings-with-dominant-ones/description/

func numberOfSubstrings(s string) int {
	n := len(s)
	nxt := make([]int, n+1)
	nxt[n] = n
	for i := n - 1; i >= 0; i-- {
		nxt[i] = nxt[i+1]
		if s[i] == '0' {
			nxt[i] = i
		}
	}
	ans := 0
	for i := 0; i < n; i++ {
		cnt0 := 0
		if s[i] == '0' {
			cnt0 = 1
		}
		j := i
		for j < n && int64(cnt0*cnt0) <= int64(n) {
			cnt1 := nxt[j+1] - i - cnt0
			if cnt1 >= cnt0*cnt0 {
				ans += min(nxt[j+1]-j, cnt1-cnt0*cnt0+1)
			}
			j = nxt[j+1]
			cnt0++
		}
	}
	return ans
}
```

### Rust

> 源码：[3234 Count the Number of Substrings With Dominant Ones.rs](./3234%20Count%20the%20Number%20of%20Substrings%20With%20Dominant%20Ones.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-substrings-with-dominant-ones/description/

impl Solution {
    pub fn number_of_substrings(s: String) -> i32 {
        let n = s.len();
        let mut nxt = vec![n; n + 1];

        for i in (0..n).rev() {
            nxt[i] = nxt[i + 1];
            if &s[i..i + 1] == "0" {
                nxt[i] = i;
            }
        }

        let mut ans = 0;
        for i in 0..n {
            let mut cnt0 = if &s[i..i + 1] == "0" { 1 } else { 0 };
            let mut j = i;
            while j < n && (cnt0 * cnt0) as i64 <= n as i64 {
                let cnt1 = nxt[j + 1] - i - cnt0;
                if cnt1 >= (cnt0 * cnt0) {
                    ans += std::cmp::min(nxt[j + 1] - j, cnt1 - cnt0 * cnt0 + 1);
                }
                j = nxt[j + 1];
                cnt0 += 1;
            }
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3234](https://leetcode.cn/problems/count-the-number-of-substrings-with-dominant-ones/description/) · [LeetCode #3234](https://leetcode.com/problems/count-the-number-of-substrings-with-dominant-ones/description/)。
