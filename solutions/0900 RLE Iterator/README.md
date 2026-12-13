# [900. RLE 迭代器 (RLE Iterator)](https://leetcode.cn/problems/rle-iterator/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`计数`、`迭代器`
>
> [力扣中文题面](https://leetcode.cn/problems/rle-iterator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rle-iterator/description/) | 源码：[JavaScript](./900%20RLE%20Iterator.js) · [Go](./900%20RLE%20Iterator.go) · [Rust](./900%20RLE%20Iterator.rs)

## 题目描述

<p>我们可以使用游程编码(即&nbsp;<strong>RLE&nbsp;</strong>)来编码一个整数序列。在偶数长度&nbsp;<code>encoding</code>&nbsp;( <strong>从 0 开始</strong> )的游程编码数组中，对于所有偶数 <code>i</code> ，<code>encoding[i]</code>&nbsp;告诉我们非负整数&nbsp;<code>encoding[i + 1]</code>&nbsp;在序列中重复的次数。</p>

<ul>
	<li>例如，序列&nbsp;<code>arr = [8,8,8,5,5]</code>&nbsp;可以被编码为 <code>encoding =[3,8,2,5]</code> 。<code>encoding =[3,8,0,9,2,5]</code>&nbsp;和 <code>encoding =[2,8,1,8,2,5]</code> 也是&nbsp;<code>arr</code> 有效的 <strong>RLE</strong> 。</li>
</ul>

<p>给定一个游程长度的编码数组，设计一个迭代器来遍历它。</p>

<p>实现 <code>RLEIterator</code> 类:</p>

<ul>
	<li><code>RLEIterator(int[] encoded)</code>&nbsp;用编码后的数组初始化对象。</li>
	<li><code>int next(int n)</code> 以这种方式耗尽后 <code>n</code> 个元素并返回最后一个耗尽的元素。如果没有剩余的元素要耗尽，则返回 <code>-1</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：
</strong>["RLEIterator","next","next","next","next"]
[[[3,8,0,9,2,5]],[2],[1],[1],[2]]
<strong>输出：
</strong>[null,8,8,5,-1]
<strong>解释：</strong>
RLEIterator rLEIterator = new RLEIterator([3, 8, 0, 9, 2, 5]); // 这映射到序列 [8,8,8,5,5]。
rLEIterator.next(2); // 耗去序列的 2 个项，返回 8。现在剩下的序列是 [8, 5, 5]。
rLEIterator.next(1); // 耗去序列的 1 个项，返回 8。现在剩下的序列是 [5, 5]。
rLEIterator.next(1); // 耗去序列的 1 个项，返回 5。现在剩下的序列是 [5]。
rLEIterator.next(2); // 耗去序列的 2 个项，返回 -1。 这是由于第一个被耗去的项是 5，
但第二个项并不存在。由于最后一个要耗去的项不存在，我们返回 -1。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= encoding.length &lt;= 1000</code></li>
	<li><code>encoding.length</code>&nbsp;为偶</li>
	<li><code>0 &lt;= encoding[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li>每个测试用例调用<code>next </code>不高于&nbsp;<code>1000</code>&nbsp;次&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：维护两个指针

> **思考**
>
> 游程次数可达 $10^9$，若将编码展开成完整序列，空间无法承受；每次 `next` 的 $n$ 同样可达 $10^9$，按元素逐个消耗也不现实。
>
> 因此必须直接在压缩表示上消耗。当前游程剩余量为 $\textit{encoding}[i]-j$，若小于待消耗的 $n$，则整段跳过并把 $i$ 前进 $2$；否则只在本段内推进 $j$。两个指针只向前移动，全部查询合计线性扫描一遍编码。

我们定义两个指针 $i$ 和 $j$，其中指针 $i$ 指向当前读取的游程编码，指针 $j$ 指向当前读取的游程编码中的第几个字符。初始时 $i = 0$, $j = 0$。

每次调用 `next(n)` 时，我们判断当前游程编码中剩余的字符数 $\textit{encoding}[i] - j$ 是否小于 $n$，若是，则将 $n$ 减去 $\textit{encoding}[i] - j$，并将 $i$ 加 $2$， $j$ 置为 $0$，然后继续判断下一个游程编码；若不是，则将 $j$ 加 $n$，并返回 $\textit{encoding}[i + 1]$。

若 $i$ 超出了游程编码的长度，依然没有返回值，则说明没有剩余的元素要耗尽，返回 $-1$。

时间复杂度 $O(n + q)$，空间复杂度 $O(n)$。其中 $n$ 是游程编码的长度，而 $q$ 是调用 `next(n)` 的次数。

## Solution Explanation (English)

### Solution 1: Maintain Two Pointers

> **Thinking**
>
> Run lengths reach $10^9$, so expanding the encoding into a flat list is impossible, and consuming `next` one element at a time is equally infeasible when $n$ is that large.
>
> We therefore consume on the compressed form. The leftover in the current run is $\textit{encoding}[i]-j$; if it is smaller than $n$, skip the whole run and advance $i$ by $2$, otherwise only increment $j$. Both pointers move forward, so all queries together scan the encoding once.

We define two pointers $i$ and $j$, where pointer $i$ points to the current run-length encoding being read, and pointer $j$ points to which character in the current run-length encoding is being read. Initially, $i = 0$, $j = 0$.

Each time we call `next(n)`, we judge whether the remaining number of characters in the current run-length encoding $\textit{encoding}[i] - j$ is less than $n$. If it is, we subtract $n$ by $\textit{encoding}[i] - j$, add $2$ to $i$, and set $j$ to $0$, then continue to judge the next run-length encoding. If it is not, we add $n$ to $j$ and return $\textit{encoding}[i + 1]$.

If $i$ exceeds the length of the run-length encoding and there is still no return value, it means that there are no remaining elements to be exhausted, and we return $-1$.

The time complexity is $O(n + q)$, and the space complexity is $O(n)$, where $n$ is the length of the run-length encoding, and $q$ is the number of times `next(n)` is called.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化游程数组 encoding 与指针 i = 0, j = 0"]) --> A{"调用 next(n) 且 i 小于数组长?"}
    A -->|"否"| F(["序列已耗尽，返回 -1"])
    A -->|"是"| B{"当前段余量 encoding[i] - j 小于 n?"}
    B -->|"是"| C["扣除余量更新 n，跳过本段 i += 2, j = 0"]
    C --> A
    B -->|"否"| D["段内消耗 j += n"]
    D --> Z(["返回当前段数值 encoding[i + 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[900 RLE Iterator.js](./900%20RLE%20Iterator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rle-iterator/description/
 */

/**
 * @param {number[]} encoding
 */
class RLEIterator {
    encoding;
    i;
    j;
    constructor(encoding){
        this.encoding = encoding;
        this.i = 0;
        this.j = 0;
    }
    next(n) {
        while(this.i < this.encoding.length){
            if (this.encoding[this.i] - this.j < n) {
                n -= this.encoding[this.i] - this.j;
                this.i += 2;
                this.j = 0;
            } else {
                this.j += n;
                return this.encoding[this.i + 1];
            }
        }
        return -1;
    }
}
```

### Go

> 源码：[900 RLE Iterator.go](./900%20RLE%20Iterator.go)

```go
// @desc see:https://leetcode.com/problems/rle-iterator/description/

type RLEIterator struct {
	encoding []int
	i, j     int
}

func Constructor(encoding []int) RLEIterator {
	return RLEIterator{encoding, 0, 0}
}

func (this *RLEIterator) Next(n int) int {
	for this.i < len(this.encoding) {
		if this.encoding[this.i]-this.j < n {
			n -= (this.encoding[this.i] - this.j)
			this.i += 2
			this.j = 0
		} else {
			this.j += n
			return this.encoding[this.i+1]
		}
	}
	return -1
}

/**
 * Your RLEIterator object will be instantiated and called as such:
 * obj := Constructor(encoding);
 * param_1 := obj.Next(n);
 */
```

### Rust

> 源码：[900 RLE Iterator.rs](./900%20RLE%20Iterator.rs)

```rust
// @desc see:https://leetcode.com/problems/rle-iterator/description/

pub struct RLEIterator {
    encoding: Vec<i32>,
    i: usize,
}

impl RLEIterator {
    fn new(encoding: Vec<i32>) -> Self {
        Self { encoding, i: 0 }
    }

    fn next(&mut self, n: i32) -> i32 {
        let mut n = n;

        while let Some(count) = self.encoding.get_mut(self.i) {
            if n.cast_unsigned() <= count.cast_unsigned() {
                *count -= n;

                return self.encoding[self.i + 1];
            }

            n -= *count;
            self.i += 2;
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #900](https://leetcode.cn/problems/rle-iterator/description/) · [LeetCode #900](https://leetcode.com/problems/rle-iterator/description/)。
