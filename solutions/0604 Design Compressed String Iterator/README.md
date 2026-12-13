# [604. 迭代压缩字符串 (Design Compressed String Iterator) 🔒](https://leetcode.cn/problems/design-compressed-string-iterator/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`字符串`、`迭代器`
>
> [力扣中文题面](https://leetcode.cn/problems/design-compressed-string-iterator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-compressed-string-iterator/description/) | 源码：[JavaScript](./604%20Design%20Compressed%20String%20Iterator.js) · [Go](./604%20Design%20Compressed%20String%20Iterator.go) · [Rust](./604%20Design%20Compressed%20String%20Iterator.rs)

## 题目描述

<p>设计并实现一个迭代压缩字符串的数据结构。给定的压缩字符串的形式是，每个字母后面紧跟一个正整数，表示该字母在原始未压缩字符串中出现的次数。</p>

<p>设计一个数据结构，它支持如下两种操作：&nbsp;<code>next</code>&nbsp;和&nbsp;<code>hasNext</code>。</p>

<ul>
	<li><code>next()</code> - 如果原始字符串中仍有未压缩字符，则返回<strong>下一个字符</strong>，否则返回<strong>空格</strong>。</li>
	<li><code>hasNext()</code> - 如果原始字符串中存在未压缩的的字母，则返回true，否则返回<code>false</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["StringIterator", "next", "next", "next", "next", "next", "next", "hasNext", "next", "hasNext"]
[["L1e2t1C1o1d1e1"], [], [], [], [], [], [], [], [], []]
<b>输出：</b>
[null, "L", "e", "e", "t", "C", "o", true, "d", true]

<strong>解释：</strong>
StringIterator stringIterator = new StringIterator("L1e2t1C1o1d1e1");
stringIterator.next(); // 返回 "L"
stringIterator.next(); // 返回 "e"
stringIterator.next(); // 返回 "e"
stringIterator.next(); // 返回 "t"
stringIterator.next(); // 返回 "C"
stringIterator.next(); // 返回 "o"
stringIterator.hasNext(); // 返回 True
stringIterator.next(); // 返回 "d"
stringIterator.hasNext(); // 返回 True</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;compressedString.length &lt;= 1000</code></li>
	<li><code>compressedString</code>&nbsp;由小写字母、大写字母和数字组成。</li>
	<li>在&nbsp;<code>compressedString</code>&nbsp;中，单个字符的重复次数在&nbsp;<code>[1,10 ^9]</code>&nbsp;范围内。</li>
	<li><code>next</code>&nbsp;和&nbsp;<code>hasNext</code>&nbsp;的操作数最多为&nbsp;<code>100</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：解析存储

> **思考**
>
> `next` 可能被多次调用，每次从压缩串现场解析数字，指针管理容易出错且重复扫描。
>
> 构造时按「字母 + 十进制次数」拆成 $(c, x)$ 列表，查询时只维护下标 $p$ 并递减次数。摊还后每次 $O(1)$。

将 `compressedString` 解析成字符 $c$ 和对应的重复次数 $x$，存储在数组或列表 $d$ 中，用 $p$ 指向当前字符。

然后在 `next` 和 `hasNext` 中进行操作。

初始化的时间复杂度为 $O(n)$，其余操作的时间复杂度为 $O(1)$。其中 $n$ 为 $\textit{compressedString}$ 的长度。

## Solution Explanation (English)

### Solution 1: Parsing and Storing

> **Thinking**
>
> `next` may be called many times; parsing the compressed string on the fly repeats the same scan and is easy to get wrong.
>
> Parse once into a list of $(c, x)$ pairs and keep an index $p$ that decrements the current count. Each query is then $O(1)$.

Parse the `compressedString` into characters $c$ and their corresponding repetition counts $x$, and store them in an array or list $d$. Use $p$ to point to the current character.

Then perform operations in `next` and `hasNext`.

The initialization time complexity is $O(n)$, and the time complexity of the other operations is $O(1)$. Here, $n$ is the length of `compressedString`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入压缩字符串 compressedString"]) --> A["构造时解析为 (字符, 次数) 列表 d 与指针 p = 0"]
    A --> B{"调用 next() 时 hasNext() 为真?"}
    B -->|"否"| C(["返回空格字符"])
    B -->|"是"| D["取出当前字符 d[p][0] 并将剩余次数减 1"]
    D --> E{"d[p] 次数归零?"}
    E -->|"是"| F["指针 p 后移一位"]
    E -->|"否"| Z(["返回取出的字符"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[604 Design Compressed String Iterator.js](./604%20Design%20Compressed%20String%20Iterator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-compressed-string-iterator/description/
 */

class StringIterator {
    d = [];
    p = 0;
    constructor(compressedString){
        const n = compressedString.length;
        let i = 0;
        while(i < n){
            const c = compressedString[i];
            let x = 0;
            i++;
            while(i < n && !isNaN(Number(compressedString[i]))){
                x = x * 10 + Number(compressedString[i]);
                i++;
            }
            this.d.push([
                c,
                x
            ]);
        }
    }
    next() {
        if (!this.hasNext()) {
            return ' ';
        }
        const ans = this.d[this.p][0];
        this.d[this.p][1]--;
        if (this.d[this.p][1] === 0) {
            this.p++;
        }
        return ans;
    }
    hasNext() {
        return this.p < this.d.length && this.d[this.p][1] > 0;
    }
}
```

### Go

> 源码：[604 Design Compressed String Iterator.go](./604%20Design%20Compressed%20String%20Iterator.go)

```go
// @desc see:https://leetcode.com/problems/design-compressed-string-iterator/description/

type pair struct {
	c byte
	x int
}

type StringIterator struct {
	d []pair
	p int
}

func Constructor(compressedString string) StringIterator {
	n := len(compressedString)
	i := 0
	d := []pair{}
	for i < n {
		c := compressedString[i]
		x := 0
		i++
		for i < n && compressedString[i] >= '0' && compressedString[i] <= '9' {
			x = x*10 + int(compressedString[i]-'0')
			i++
		}
		d = append(d, pair{c, x})
	}
	return StringIterator{d, 0}
}

func (this *StringIterator) Next() byte {
	if !this.HasNext() {
		return ' '
	}
	ans := this.d[this.p].c
	this.d[this.p].x--
	if this.d[this.p].x == 0 {
		this.p++
	}
	return ans
}

func (this *StringIterator) HasNext() bool {
	return this.p < len(this.d) && this.d[this.p].x > 0
}

/**
 * Your StringIterator object will be instantiated and called as such:
 * obj := Constructor(compressedString);
 * param_1 := obj.Next();
 * param_2 := obj.HasNext();
 */
```

### Rust

> 源码：[604 Design Compressed String Iterator.rs](./604%20Design%20Compressed%20String%20Iterator.rs)

```rust
// @desc see:https://leetcode.com/problems/design-compressed-string-iterator/description/

struct StringIterator {
    index: usize,
    pairs: Vec<Pair>,
}

#[derive(Debug, PartialEq, Eq, Clone)]
struct Pair {
    c: char,
    m: usize,
}

impl Pair {
    fn new(c: char, m: usize) -> Self {
        Pair { c, m }
    }
}

impl StringIterator {
    fn new(compressed_string: String) -> Self {
        let s: Vec<char> = compressed_string.chars().collect();
        let n = s.len();
        let mut i = 0;
        let mut pairs: Vec<Pair> = vec![];
        while i < n {
            let c = s[i];
            i += 1;
            let mut m: usize = 0;
            while i < n && s[i].is_numeric() {
                m *= 10;
                m += (s[i] as u8 - b'0') as usize;
                i += 1;
            }
            pairs.push(Pair::new(c, m));
        }
        StringIterator { index: 0, pairs }
    }

    fn next(&mut self) -> char {
        if self.index == self.pairs.len() {
            ' '
        } else {
            let c = self.pairs[self.index].c;
            self.pairs[self.index].m -= 1;
            if self.pairs[self.index].m == 0 {
                self.index += 1;
            }
            c
        }
    }

    fn has_next(&self) -> bool {
        self.index < self.pairs.len()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #604](https://leetcode.cn/problems/design-compressed-string-iterator/description/) · [LeetCode #604](https://leetcode.com/problems/design-compressed-string-iterator/description/)。
