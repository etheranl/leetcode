# [251. 展开二维向量 (Flatten 2D Vector) 🔒](https://leetcode.cn/problems/flatten-2d-vector/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`双指针`、`迭代器`
>
> [力扣中文题面](https://leetcode.cn/problems/flatten-2d-vector/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flatten-2d-vector/description/) | 源码：[JavaScript](./251%20Flatten%202D%20Vector.js) · [Go](./251%20Flatten%202D%20Vector.go) · [Rust](./251%20Flatten%202D%20Vector.rs)

## 题目描述

<p>请设计并实现一个能够展开二维向量的迭代器。该迭代器需要支持&nbsp;<code>next</code> 和&nbsp;<code>hasNext</code>&nbsp;两种操作。</p>

<p>实现&nbsp;<code>Vector2D</code>&nbsp;类：</p>

<ul>
	<li><code>Vector2D(int[][] vec)</code>&nbsp;使用二维向量&nbsp;<code>vec</code>&nbsp;初始化对象</li>
	<li><code>next()</code>&nbsp;从二维向量返回下一个元素并将指针移动到下一个位置。你可以假设对&nbsp;<code>next</code>&nbsp;的所有调用都是合法的。</li>
	<li><code>hasNext()</code>&nbsp;当向量中还有元素返回&nbsp;<code>true</code>，否则返回 <code>false</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["Vector2D", "next", "next", "next", "hasNext", "hasNext", "next", "hasNext"]
[[[[1, 2], [3], [4]]], [], [], [], [], [], [], []]
<strong>输出：</strong>
[null, 1, 2, 3, true, true, 4, false]

<strong>解释：</strong>
Vector2D vector2D = new Vector2D([[1, 2], [3], [4]]);
vector2D.next();    // return 1
vector2D.next();    // return 2
vector2D.next();    // return 3
vector2D.hasNext(); // return True
vector2D.hasNext(); // return True
vector2D.next();    // return 4
vector2D.hasNext(); // return False
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>0 &lt;= vec.length &lt;= 200</code></li>
	<li><code>0 &lt;= vec[i].length &lt;= 500</code></li>
	<li><code>-500 &lt;= vec[i][j] &lt;= 500</code></li>
	<li>最多调用&nbsp;<code>next</code> 和&nbsp;<code>hasNext</code>&nbsp;<code>10<sup>5</sup></code>&nbsp;次。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>尝试在代码中仅使用 <a href="http://www.cplusplus.com/reference/iterator/iterator/">C++ 提供的迭代器</a> 或 <a href="https://docs.oracle.com/javase/7/docs/api/java/util/Iterator.html">Java 提供的迭代器</a>。</p>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 预先展开成一维数组简单，但浪费空间且未体现迭代器语义。用行、列两个下标定位下一个元素即可。
>
> $\textit{forward}$ 跳过空行，使 $(i,j)$ 落在有效元素上； $\textit{next}$ 取其值并右移， $\textit{hasNext}$ 看 $i$ 是否仍在范围内。

我们定义两个指针 $i$ 和 $j$，分别指向当前二维向量的行和列，初始时 $i = 0$， $j = 0$。

接下来，我们设计一个函数 $\textit{forward}()$，用于将 $i$ 和 $j$ 向后移动，直到指向一个非空的元素。

每次调用 $\textit{next}$ 方法时，我们先调用 $\textit{forward}()$，然后返回当前指向的元素，最后将 $j$ 向后移动一位。

每次调用 $\textit{hasNext}$ 方法时，我们先调用 $\textit{forward}()$，然后判断 $i$ 是否小于二维向量的行数，如果是，则返回 `true`，否则返回 `false`。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Flattening into a 1-D array is easy but wastes space and is not an iterator. A row index and a column index locate the next value.
>
> $\textit{forward}$ skips empty rows so $(i,j)$ sits on a real element; $\textit{next}$ reads it and advances, and $\textit{hasNext}$ tests whether $i$ is still in range.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["二维向量迭代器 Vector2D"]) --> A["初始化行指针 i = 0 与列指针 j = 0"]
    A --> B["辅助函数 forward(): 若 j 越当前行长则 i++ 且 j = 0"]
    B --> C{"调用 next 或 hasNext ?"}
    C -->|"hasNext"| D["先执行 forward(), 再判断 i 小于总行数"]
    C -->|"next"| E["先执行 forward(), 返回 vec[i][j] 并令 j++"]
    D --> Z(["返回布尔结果或元素值"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[251 Flatten 2D Vector.js](./251%20Flatten%202D%20Vector.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flatten-2d-vector/description/
 */

class Vector2D {
    i;
    j;
    vec;
    constructor(vec){
        this.i = 0;
        this.j = 0;
        this.vec = vec;
    }
    next() {
        this.forward();
        return this.vec[this.i][this.j++];
    }
    hasNext() {
        this.forward();
        return this.i < this.vec.length;
    }
    forward() {
        while(this.i < this.vec.length && this.j >= this.vec[this.i].length){
            ++this.i;
            this.j = 0;
        }
    }
}
```

### Go

> 源码：[251 Flatten 2D Vector.go](./251%20Flatten%202D%20Vector.go)

```go
// @desc see:https://leetcode.com/problems/flatten-2d-vector/description/

type Vector2D struct {
	i, j int
	vec  [][]int
}

func Constructor(vec [][]int) Vector2D {
	return Vector2D{vec: vec}
}

func (this *Vector2D) Next() int {
	this.forward()
	ans := this.vec[this.i][this.j]
	this.j++
	return ans
}

func (this *Vector2D) HasNext() bool {
	this.forward()
	return this.i < len(this.vec)
}

func (this *Vector2D) forward() {
	for this.i < len(this.vec) && this.j >= len(this.vec[this.i]) {
		this.i++
		this.j = 0
	}
}

/**
 * Your Vector2D object will be instantiated and called as such:
 * obj := Constructor(vec);
 * param_1 := obj.Next();
 * param_2 := obj.HasNext();
 */
```

### Rust

> 源码：[251 Flatten 2D Vector.rs](./251%20Flatten%202D%20Vector.rs)

```rust
// @desc see:https://leetcode.com/problems/flatten-2d-vector/description/

struct Vector2D {
    array: Vec<i32>,
    count: usize,
}

impl Vector2D {
    fn new(v: Vec<Vec<i32>>) -> Self {
        let mut array = vec![];
        for row in v {
            for col in row {
                array.push(col);
            }
        }
        Vector2D { array, count: 0 }
    }
    fn next(&mut self) -> i32 {
        let res = self.array[self.count];
        self.count += 1;
        res
    }
    fn has_next(&self) -> bool {
        self.count < self.array.len()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #251](https://leetcode.cn/problems/flatten-2d-vector/description/) · [LeetCode #251](https://leetcode.com/problems/flatten-2d-vector/description/)。
