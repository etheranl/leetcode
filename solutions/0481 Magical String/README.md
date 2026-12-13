# [481. 神奇字符串 (Magical String)](https://leetcode.cn/problems/magical-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/magical-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/magical-string/description/) | 源码：[JavaScript](./481%20Magical%20String.js) · [Go](./481%20Magical%20String.go) · [Rust](./481%20Magical%20String.rs)

## 题目描述

<p>神奇字符串 <code>s</code> 仅由 <code>'1'</code> 和 <code>'2'</code> 组成，并需要遵守下面的规则：</p>

<ul>
	<li>将连续相同字符组 <code>'1'</code> 和 <code>'2'</code> 长度的序列连接起来会生成字符串 <code>s</code> 本身。</li>
</ul>

<p><code>s</code> 的前几个元素是 <code>s = "1221121221221121122……"</code> 。如果将 <code>s</code> 中连续的若干 <code>1</code> 和 <code>2</code> 进行分组，可以得到 <code>"1 22 11 2 1 22 1 22 11 2 11 22 ......"</code> 。每组中 <code>1</code> 或者 <code>2</code> 的出现次数分别是 <code>"1 2 2 1 1 2 1 2 2 1 2 2 ......"</code> 。上面的出现次数正是 <code>s</code> 自身。</p>

<p>给你一个整数 <code>n</code> ，返回在神奇字符串 <code>s</code> 的前 <code>n</code> 个数字中 <code>1</code> 的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 6
<strong>输出：</strong>3
<strong>解释：</strong>神奇字符串 s 的前 6 个元素是 “<code>122112</code>”，它包含三个 1，因此返回 3 。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟构造过程

> **思考**
>
> 魔术串由自身的游程长度描述：第一组一个 $1$，第二组两个 $2$，之后 $1$ 与 $2$ 交替，组大小由串本身给出。要求前 $n$ 位中 $1$ 的个数。
>
> 从已知前缀 $122$ 出发，指针 $i$ 指向「下一组该出现几次」，末位决定下一组是 $1$ 还是 $2$（用 $3-\textit{pre}$ 翻转），直到长度达到 $n$。
>
> 构造与计数同一趟完成。组大小读的是已经写下的字符，因此指针 $i$ 不会超过当前长度。

根据题目，我们得知，字符串 $s$ 的每一组数字都可以由字符串 $s$ 自身的数字得到。

字符串 $s$ 前两组数字为 $1$ 和 $22$，是由字符串 $s$ 的第一个数字 $1$ 和第二个数字 $2$ 得到的，并且第一组数字只包含 $1$，第二组数字只包含 $2$，第三组数字只包含 $1$，以此类推。

由于前两组数字已知，我们初始化字符串 $s$ 为 $122$，然后从第三组开始构造，第三组数字是由字符串 $s$ 的第三个数字（下标 $i=2$）得到，因此我们此时将指针 $i$ 指向字符串 $s$ 的第三个数字 $2$。

```
1 2 2
    ^
    i
```

指针 $i$ 指向的数字为 $2$，表示第三组的数字会出现两次，并且，由于前一组数字为 $2$，组之间数字交替出现，因此第三组数字为两个 $1$，即 $11$。构造后，指针 $i$ 移动到下一个位置，即指向字符串 $s$ 的第四个数字 $1$。

```
1 2 2 1 1
      ^
      i
```

这时候指针 $i$ 指向的数字为 $1$，表示第四组的数字会出现一次，并且，由于前一组数字为 $1$，组之间数字交替出现，因此第四组数字为一个 $2$，即 $2$。构造后，指针 $i$ 移动到下一个位置，即指向字符串 $s$ 的第五个数字 $1$。

```
1 2 2 1 1 2
        ^
        i
```

我们按照这个规则，依次模拟构造过程，直到字符串 $s$ 的长度大于等于 $n$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Simulate the Construction Process

> **Thinking**
>
> The magical string describes its own run lengths: one $1$, two $2$s, then alternating $1$ and $2$ with run sizes taken from the string itself. We need the number of $1$s among the first $n$ characters.
>
> Start from the known prefix $122$. Pointer $i$ says how many times the next run appears; the last written value decides whether that run is $1$ or $2$ ($3-\textit{pre}$). Stop when the length reaches $n$.
>
> Construction and counting share one pass. Run lengths are characters already written, so $i$ never runs past the current length.

According to the problem, we know that each group of numbers in the string $s$ can be obtained from the digits of the string $s$ itself.

The first two groups of numbers in string $s$ are $1$ and $22$, which are obtained from the first and second digits of string $s$, respectively. Moreover, the first group of numbers contains only $1$, the second group contains only $2$, the third group contains only $1$, and so on.

Since the first two groups of numbers are known, we initialize string $s$ as $122$, and then start constructing from the third group. The third group of numbers is obtained from the third digit of string $s$ (index $i=2$), so at this point, we point the pointer $i$ to the third digit $2$ of string $s$.

```
1 2 2
    ^
    i
```

The digit pointed by pointer $i$ is $2$, indicating that the third group of numbers will appear twice. Since the previous group of numbers is $2$, and the numbers alternate between groups, the third group of numbers is two $1$s, i.e., $11$. After construction, the pointer $i$ moves to the next position, pointing to the fourth digit $1$ of string $s$.

```
1 2 2 1 1
      ^
      i
```

At this point, the digit pointed by pointer $i$ is $1$, indicating that the fourth group of numbers will appear once. Since the previous group of numbers is $1$, and the numbers alternate between groups, the fourth group of numbers is one $2$, i.e., $2$. After construction, the pointer $i$ moves to the next position, pointing to the fifth digit $1$ of string $s$.

```
1 2 2 1 1 2
        ^
        i
```

Following this rule, we simulate the construction process sequentially until the length of string $s$ is greater than or equal to $n$.

The time complexity is $O(n)$, and the space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标长度 n"]) --> A["初始化前缀 s = [1, 2, 2] 指针 head = 2 计数 ones = 1"]
    A --> B{"s 的当前长度小于 n?"}
    B -->|"否"| Z(["返回 1 的总数 ones"])
    B -->|"是"| C["按末位值翻转确定下一组数字 next (1 或 2)"]
    C --> D["根据 s[head] 指定次数循环追加 next 并统计 1"]
    D --> E["指针 head 前进 1 位"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[481 Magical String.js](./481%20Magical%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/magical-string/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var magicalString = function (n) {
  const s = [1, 2, 2];
  let head = 2, ones = 1;
  while (s.length < n) {
    const next = s[s.length - 1] === 1 ? 2 : 1;
    for (let i = 0; i < s[head] && s.length < n; i++) {
      s.push(next);
      if (next === 1) ones++;
    }
    head++;
  }
  return ones;
};
```

### Go

> 源码：[481 Magical String.go](./481%20Magical%20String.go)

```go
// @desc see:https://leetcode.com/problems/magical-string/description/

func magicalString(n int) (ans int) {
	s := []int{1, 2, 2}
	for i := 2; len(s) < n; i++ {
		pre := s[len(s)-1]
		cur := 3 - pre
		for j := 0; j < s[i]; j++ {
			s = append(s, cur)
		}
	}
	for _, c := range s[:n] {
		if c == 1 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[481 Magical String.rs](./481%20Magical%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/magical-string/description/

impl Solution {
    pub fn magical_string(n: i32) -> i32 {
        let mut s = vec![1, 2, 2];
        let mut i = 2;

        while s.len() < n as usize {
            let pre = s[s.len() - 1];
            let cur = 3 - pre;
            for _ in 0..s[i] {
                s.push(cur);
            }
            i += 1;
        }

        s.iter().take(n as usize).filter(|&&x| x == 1).count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #481](https://leetcode.cn/problems/magical-string/description/) · [LeetCode #481](https://leetcode.com/problems/magical-string/description/)。
