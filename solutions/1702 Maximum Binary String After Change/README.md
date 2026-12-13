# [1702. 修改后的最大二进制字符串 (Maximum Binary String After Change)](https://leetcode.cn/problems/maximum-binary-string-after-change/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-binary-string-after-change/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-binary-string-after-change/description/) | 源码：[JavaScript](./1702%20Maximum%20Binary%20String%20After%20Change.js) · [Go](./1702%20Maximum%20Binary%20String%20After%20Change.go) · [Rust](./1702%20Maximum%20Binary%20String%20After%20Change.rs)

## 题目描述

<p>给你一个二进制字符串 <code>binary</code> ，它仅有 <code>0</code> 或者 <code>1</code> 组成。你可以使用下面的操作任意次对它进行修改：</p>

<ul>
	<li>操作 1 ：如果二进制串包含子字符串 <code>"00"</code> ，你可以用 <code>"10"</code> 将其替换。
    <ul>
    	<li>比方说， <code>"<strong>00</strong>010" -> "<strong>10</strong>010"</code></li>
    </ul>
    </li>
    <li>操作 2 ：如果二进制串包含子字符串 <code>"10"</code> ，你可以用 <code>"01"</code> 将其替换。
    <ul>
    	<li>比方说， <code>"000<strong>10</strong>" -> "000<strong>01</strong>"</code></li>
    </ul>
    </li>
</ul>

<p>请你返回执行上述操作任意次以后能得到的 <strong>最大二进制字符串</strong> 。如果二进制字符串 <code>x</code> 对应的十进制数字大于二进制字符串 <code>y</code> 对应的十进制数字，那么我们称二进制字符串<em> </em><code>x</code><em> </em>大于二进制字符串<em> </em><code>y</code><em> </em>。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>binary = "000110"
<b>输出：</b>"111011"
<b>解释：</b>一个可行的转换为：
"0001<strong>10</strong>" -> "0001<strong>01</strong>" 
"<strong>00</strong>0101" -> "<strong>10</strong>0101" 
"1<strong>00</strong>101" -> "1<strong>10</strong>101" 
"110<strong>10</strong>1" -> "110<strong>01</strong>1" 
"11<strong>00</strong>11" -> "11<strong>10</strong>11"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>binary = "01"
<b>输出：</b>"01"
<b>解释：</b>"01" 没办法进行任何转换。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= binary.length <= 10<sup>5</sup></code></li>
	<li><code>binary</code> 仅包含 <code>'0'</code> 和 <code>'1'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 操作允许把 $00$ 换成 $10$、把 $10$ 换成 $01$。若对每一次替换做搜索，状态空间随串长指数增长，难以在约束内完成。
>
> 操作 $2$ 可将任意 $1$ 向右挪动，操作 $1$ 则把连续 $0$ 压成「若干 $1$ 后接一个 $0$」。因此最优形态至多含一个 $0$，且该 $0$ 应尽量靠右。
>
> 第一个 $0$ 之前的前缀 $1$ 无法被改动；其后所有 $0$ 可汇聚到同一位置。设首个 $0$ 的下标为 $k$，再加上其后 $0$ 的个数，即得最终 $0$ 的下标，其余位填 $1$。

我们观察发现，操作 $2$ 可以把所有的 $1$ 都移动到字符串的末尾，而操作 $1$ 可以把所有的 `0000..000` 串变为 `111..110`。

因此，要想得到最大的二进制串，我们应该把所有不在开头的 $1$ 移动到字符串末尾，使得字符串变为 `111..11...000..00..11` 的形式，然后借助操作 $1$ 把中间的 `000..00` 变为 `111..10`。这样我们最终可以得到一个最多包含一个 $0$ 的二进制字符串，这个字符串就是我们要求的最大二进制串。

在代码实现上，我们首先判断字符串是否包含 $0$，如果不包含，直接返回原字符串。否则，我们找到第一个 $0$ 的位置 $k$，加上该位置之后的 $0$ 的个数，得到的就是修改后的字符串的 $0$ 所在的位置，其余位置都是 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Quick Thinking

> **Thinking**
>
> The operations replace $00$ with $10$ and $10$ with $01$. Searching every rewrite grows exponentially with the string length and will not finish under the constraints.
>
> Operation 2 can slide any $1$ rightward; operation 1 collapses a run of zeros into ones followed by a single $0$. The optimal string therefore contains at most one $0$, placed as far right as possible.
>
> Leading ones before the first $0$ cannot change. All later zeros can be gathered to one index: if the first $0$ is at $k$, add the number of zeros after it to obtain the final $0$ position, and fill the rest with ones.

We observe that operation $2$ can move all $1$s to the end of the string, and operation $1$ can change all `0000..000` strings to `111..110`.

Therefore, to get the maximum binary string, we should move all $1$s that are not at the beginning to the end of the string, making the string in the form of `111..11...000..00..11`. Then, with the help of operation $1$, we change the middle `000..00` to `111..10`. In this way, we can finally get a binary string that contains at most one $0$, which is the maximum binary string we are looking for.

In the code implementation, we first judge whether the string contains $0$. If it does not, we directly return the original string. Otherwise, we find the position $k$ of the first $0$, add the number of $0$s after this position, and the position of $0$ in the modified string is obtained. The rest of the positions are all $1$s.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制字符串 binary"]) --> A["查找首个字符 0 的下标 k"]
    A --> B{"k == -1 (全为 1)?"}
    B -->|"是"| C(["直接返回原串 binary"])
    B -->|"否"| D["统计 k 之后 0 的个数，累加到 k"]
    D --> E["所有后续 0 左移聚合后在位置 k 留下唯一 0"]
    E --> Z(["构造 k 个 1 + 一个 0 + 其余全 1 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1702 Maximum Binary String After Change.js](./1702%20Maximum%20Binary%20String%20After%20Change.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-binary-string-after-change/description/
 */

/**
 * @param {string} binary
 * @return {string}
 */
function maximumBinaryString(binary) {
    let k = binary.indexOf('0');
    if (k === -1) {
        return binary;
    }
    k += binary.slice(k + 1).split('0').length - 1;
    return '1'.repeat(k) + '0' + '1'.repeat(binary.length - k - 1);
}
```

### Go

> 源码：[1702 Maximum Binary String After Change.go](./1702%20Maximum%20Binary%20String%20After%20Change.go)

```go
// @desc see:https://leetcode.com/problems/maximum-binary-string-after-change/description/

func maximumBinaryString(binary string) string {
	k := strings.IndexByte(binary, '0')
	if k == -1 {
		return binary
	}
	for _, c := range binary[k+1:] {
		if c == '0' {
			k++
		}
	}
	ans := []byte(binary)
	for i := range ans {
		ans[i] = '1'
	}
	ans[k] = '0'
	return string(ans)
}
```

### Rust

> 源码：[1702 Maximum Binary String After Change.rs](./1702%20Maximum%20Binary%20String%20After%20Change.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-binary-string-after-change/description/

impl Solution {
    pub fn maximum_binary_string(binary: String) -> String {
        if let Some(k) = binary.find('0') {
            let k = k + binary[k + 1..].chars().filter(|&c| c == '0').count();
            return format!(
                "{}{}{}",
                "1".repeat(k),
                "0",
                "1".repeat(binary.len() - k - 1)
            );
        }
        binary
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1702](https://leetcode.cn/problems/maximum-binary-string-after-change/description/) · [LeetCode #1702](https://leetcode.com/problems/maximum-binary-string-after-change/description/)。
