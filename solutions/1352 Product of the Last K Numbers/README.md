# [1352. 最后 K 个数的乘积 (Product of the Last K Numbers)](https://leetcode.cn/problems/product-of-the-last-k-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`数学`、`数据流`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/product-of-the-last-k-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/product-of-the-last-k-numbers/description/) | 源码：[JavaScript](./1352%20Product%20of%20the%20Last%20K%20Numbers.js) · [Go](./1352%20Product%20of%20the%20Last%20K%20Numbers.go) · [Rust](./1352%20Product%20of%20the%20Last%20K%20Numbers.rs)

## 题目描述

<p>设计一个算法，该算法接受一个整数流并检索该流中最后 <code>k</code> 个整数的乘积。</p>

<p>实现&nbsp;<code>ProductOfNumbers</code>&nbsp;类：</p>

<ul>
	<li><code>ProductOfNumbers()</code>&nbsp;用一个空的流初始化对象。</li>
	<li><code>void add(int num)</code>&nbsp;将数字&nbsp;<code>num</code>&nbsp;添加到当前数字列表的最后面。</li>
	<li><code>int getProduct(int k)</code>&nbsp;返回当前数字列表中，最后&nbsp;<code>k</code>&nbsp;个数字的乘积。你可以假设当前列表中始终 <strong>至少</strong> 包含 <code>k</code> 个数字。</li>
</ul>

<p>题目数据保证：任何时候，任一连续数字序列的乘积都在 32 位整数范围内，不会溢出。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["ProductOfNumbers","add","add","add","add","add","getProduct","getProduct","getProduct","add","getProduct"]
[[],[3],[0],[2],[5],[4],[2],[3],[4],[8],[2]]

<strong>输出：</strong>
[null,null,null,null,null,null,20,40,0,null,32]

<strong>解释：</strong>
ProductOfNumbers productOfNumbers = new ProductOfNumbers();
productOfNumbers.add(3);        // [3]
productOfNumbers.add(0);        // [3,0]
productOfNumbers.add(2);        // [3,0,2]
productOfNumbers.add(5);        // [3,0,2,5]
productOfNumbers.add(4);        // [3,0,2,5,4]
productOfNumbers.getProduct(2); // 返回 20 。最后 2 个数字的乘积是 5 * 4 = 20
productOfNumbers.getProduct(3); // 返回 40 。最后 3 个数字的乘积是 2 * 5 * 4 = 40
productOfNumbers.getProduct(4); // 返回  0 。最后 4 个数字的乘积是 0 * 2 * 5 * 4 = 0
productOfNumbers.add(8);        // [3,0,2,5,4,8]
productOfNumbers.getProduct(2); // 返回 32 。最后 2 个数字的乘积是 4 * 8 = 32 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= num&nbsp;&lt;=&nbsp;100</code></li>
	<li><code>1 &lt;= k &lt;= 4 * 10<sup>4</sup></code></li>
	<li><code>add</code> 和 <code>getProduct</code>&nbsp;最多被调用&nbsp;<code>4 * 10<sup>4</sup></code> 次。</li>
	<li>在任何时间点流的乘积都在 32 位整数范围内。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>您能否 <strong>同时</strong> 将 <code>GetProduct</code> 和 <code>Add</code> 的实现改为 <code>O(1)</code> 时间复杂度，而不是 <code>O(k)</code> 时间复杂度？</p>

## 解题思路（中文）

### 方法一：前缀积

> **思考**
>
> 动态追加数字并查询末尾 $k$ 个的积。每次重乘是 $O(k)$，调用可达 $4 \times 10^4$。前缀积使区间积变成两次取值相除。遇到 $0$ 时其后任何含该 $0$ 的积都是 $0$，因此把前缀重置为 $[1]$，查询时若长度不足 $k$ 则说明窗口里有 $0$。

我们初始化一个数组 $s$，其中 $s[i]$ 表示前 $i$ 个数字的乘积。

当调用 `add(num)` 时，我们判断 `num` 是否为 $0$，若是，则将 $s$ 置为 `[1]`，否则将 $s$ 的最后一个元素乘以 `num`，并将结果添加到 $s$ 的末尾。

当调用 `getProduct(k)` 时，此时判断 $s$ 的长度是否小于等于 $k$，若是，则返回 $0$，否则返回 $s$ 的最后一个元素除以 $s$ 的倒数第 $k + 1$ 个元素。即 $s[-1] / s[-k - 1]$。

时间复杂度 $O(1)$，空间复杂度 $O(n)$。其中 $n$ 为调用 $\textit{add}$ 的次数。

## Solution Explanation (English)

### Solution 1: Prefix Product

> **Thinking**
>
> Append numbers and query the product of the last $k$. Multiplying on demand is $O(k)$ and there are up to $4 \times 10^4$ calls. Prefix products turn a suffix into a division of two entries. A $0$ zeroes every later window that contains it, so the prefix resets to $[1]$; a list shorter than $k+1$ means the window includes a $0$.

We initialize an array $s$, where $s[i]$ represents the product of the first $i$ numbers.

When calling `add(num)`, we judge whether `num` is $0$. If it is, we set $s$ to `[1]`. Otherwise, we multiply the last element of $s$ by `num` and add the result to the end of $s$.

When calling `getProduct(k)`, we now judge whether the length of $s$ is less than or equal to $k$. If it is, we return $0$. Otherwise, we return the last element of $s$ divided by the $k + 1$th element from the end of $s$. That is, $s[-1] / s[-k - 1]$.

The time complexity is $O(1)$, and the space complexity is $O(n)$, where $n$ is the number of times $\textit{add}$ is called.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化前缀积数组 s = [1]"]) --> A{"调用操作?"}
    A -->|"add(0)"| B["含 0 导致后续乘积归零, 重置 s = [1]"]
    A -->|"add(num≠0)"| C["追加 s[last] * num 到前缀积末尾"]
    A -->|"getProduct(k)"| D{"k 大于 s.length - 1?"}
    D -->|"是"| E(["区间内含 0, 返回 0"])
    D -->|"否"| F(["返回 s[last] / s[last - k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1352 Product of the Last K Numbers.js](./1352%20Product%20of%20the%20Last%20K%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/product-of-the-last-k-numbers/description/
 */

class ProductOfNumbers {
    s = [1];

    add(num) {
        if (num === 0) {
            this.s = [1];
        } else {
            const i = this.s.length;
            this.s[i] = this.s[i - 1] * num;
        }
    }

    getProduct(k) {
        const i = this.s.length;
        if (k > i - 1) return 0;
        return this.s[i - 1] / this.s[i - k - 1];
    }
}
```

### Go

> 源码：[1352 Product of the Last K Numbers.go](./1352%20Product%20of%20the%20Last%20K%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/product-of-the-last-k-numbers/description/

type ProductOfNumbers struct {
	s []int
}

func Constructor() ProductOfNumbers {
	return ProductOfNumbers{[]int{1}}
}

func (this *ProductOfNumbers) Add(num int) {
	if num == 0 {
		this.s = []int{1}
		return
	}
	this.s = append(this.s, this.s[len(this.s)-1]*num)
}

func (this *ProductOfNumbers) GetProduct(k int) int {
	n := len(this.s)
	if n <= k {
		return 0
	}
	return this.s[len(this.s)-1] / this.s[len(this.s)-k-1]
}

/**
 * Your ProductOfNumbers object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Add(num);
 * param_2 := obj.GetProduct(k);
 */
```

### Rust

> 源码：[1352 Product of the Last K Numbers.rs](./1352%20Product%20of%20the%20Last%20K%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/product-of-the-last-k-numbers/description/

use std::num::NonZeroU32;

#[derive(Default)]
pub struct ProductOfNumbers {
    data: Vec<NonZeroU32>,
}

impl ProductOfNumbers {
    fn new() -> Self {
        Self::default()
    }

    fn add(&mut self, num: i32) {
        let num = num.cast_unsigned();

        if let Some(new_product) = NonZeroU32::new(self.data.last().map_or(num, |product| product.get() * num)) {
            self.data.push(new_product);
        } else {
            self.data.clear();
        }
    }

    fn get_product(&self, k: i32) -> i32 {
        let result = if let Some(&product) = self.data.last() {
            let k = k.cast_unsigned() as usize;

            if let Some(&prev) = self.data.get((self.data.len() - 1).wrapping_sub(k)) {
                product.get() / prev
            } else if k == self.data.len() {
                product.get()
            } else {
                0
            }
        } else {
            0
        };

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1352](https://leetcode.cn/problems/product-of-the-last-k-numbers/description/) · [LeetCode #1352](https://leetcode.com/problems/product-of-the-last-k-numbers/description/)。
