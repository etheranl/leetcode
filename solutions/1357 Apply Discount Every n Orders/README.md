# [1357. 每隔 n 个顾客打折 (Apply Discount Every n Orders)](https://leetcode.cn/problems/apply-discount-every-n-orders/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-discount-every-n-orders/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-discount-every-n-orders/description/) | 源码：[JavaScript](./1357%20Apply%20Discount%20Every%20n%20Orders.js) · [Go](./1357%20Apply%20Discount%20Every%20n%20Orders.go) · [Rust](./1357%20Apply%20Discount%20Every%20n%20Orders.rs)

## 题目描述

<p>超市里正在举行打折活动，每隔&nbsp;<code>n</code>&nbsp;个顾客会得到 <code>discount</code>&nbsp;的折扣。</p>

<p>超市里有一些商品，第&nbsp;<code>i</code>&nbsp;种商品为&nbsp;<code>products[i]</code>&nbsp;且每件单品的价格为&nbsp;<code>prices[i]</code>&nbsp;。</p>

<p>结账系统会统计顾客的数目，每隔&nbsp;<code>n</code>&nbsp;个顾客结账时，该顾客的账单都会打折，折扣为&nbsp;<code>discount</code>&nbsp;（也就是如果原本账单为&nbsp;<code>x</code>&nbsp;，那么实际金额会变成&nbsp;<code>x - (discount * x) / 100</code>&nbsp;），然后系统会重新开始计数。</p>

<p>顾客会购买一些商品，&nbsp;<code>product[i]</code>&nbsp;是顾客购买的第&nbsp;<code>i</code>&nbsp;种商品，&nbsp;<code>amount[i]</code>&nbsp;是对应的购买该种商品的数目。</p>

<p>请你实现&nbsp;<code>Cashier</code>&nbsp;类：</p>

<ul>
	<li><code>Cashier(int n, int discount, int[] products, int[] prices)</code>&nbsp;初始化实例对象，参数分别为打折频率&nbsp;<code>n</code>&nbsp;，折扣大小 <code>discount</code>&nbsp;，超市里的商品列表 <code>products</code>&nbsp;和它们的价格 <code>prices</code>&nbsp;。</li>
	<li><code>double&nbsp;getBill(int[] product, int[] amount)</code>&nbsp;返回账单的实际金额（如果有打折，请返回打折后的结果）。返回结果与标准答案误差在&nbsp;<code>10^-5</code>&nbsp;以内都视为正确结果。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入</strong>
[&quot;Cashier&quot;,&quot;getBill&quot;,&quot;getBill&quot;,&quot;getBill&quot;,&quot;getBill&quot;,&quot;getBill&quot;,&quot;getBill&quot;,&quot;getBill&quot;]
[[3,50,[1,2,3,4,5,6,7],[100,200,300,400,300,200,100]],[[1,2],[1,2]],[[3,7],[10,10]],[[1,2,3,4,5,6,7],[1,1,1,1,1,1,1]],[[4],[10]],[[7,3],[10,10]],[[7,5,3,1,6,4,2],[10,10,10,9,9,9,7]],[[2,3,5],[5,3,2]]]
<strong>输出</strong>
[null,500.0,4000.0,800.0,4000.0,4000.0,7350.0,2500.0]
<strong>解释</strong>
Cashier cashier = new Cashier(3,50,[1,2,3,4,5,6,7],[100,200,300,400,300,200,100]);
cashier.getBill([1,2],[1,2]);                        // 返回 500.0, 账单金额为 = 1 * 100 + 2 * 200 = 500.
cashier.getBill([3,7],[10,10]);                      // 返回 4000.0
cashier.getBill([1,2,3,4,5,6,7],[1,1,1,1,1,1,1]);    // 返回 800.0 ，账单原本为 1600.0 ，但由于该顾客是第三位顾客，他将得到 50% 的折扣，所以实际金额为 1600 - 1600 * (50 / 100) = 800 。
cashier.getBill([4],[10]);                           // 返回 4000.0
cashier.getBill([7,3],[10,10]);                      // 返回 4000.0
cashier.getBill([7,5,3,1,6,4,2],[10,10,10,9,9,9,7]); // 返回 7350.0 ，账单原本为 14700.0 ，但由于系统计数再次达到三，该顾客将得到 50% 的折扣，实际金额为 7350.0 。
cashier.getBill([2,3,5],[5,3,2]);                    // 返回 2500.0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10^4</code></li>
	<li><code>0 &lt;= discount &lt;= 100</code></li>
	<li><code>1 &lt;= products.length &lt;= 200</code></li>
	<li><code>1 &lt;= products[i] &lt;= 200</code></li>
	<li><code>products</code>&nbsp;列表中&nbsp;<strong>不会</strong>&nbsp;有重复的元素。</li>
	<li><code>prices.length == products.length</code></li>
	<li><code>1 &lt;= prices[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= product.length &lt;= products.length</code></li>
	<li><code>product[i]</code>&nbsp;在&nbsp;<code>products</code>&nbsp;出现过。</li>
	<li><code>amount.length == product.length</code></li>
	<li><code>1 &lt;= amount[i] &lt;= 1000</code></li>
	<li>最多有&nbsp;<code>1000</code> 次对&nbsp;<code>getBill</code>&nbsp;函数的调用。</li>
	<li>返回结果与标准答案误差在&nbsp;<code>10^-5</code>&nbsp;以内都视为正确结果。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 模拟

> **思考**
>
> 第 $n,2n,\ldots$ 位顾客整单打折，其余原价。商品编号到单价是静态映射，用哈希表在初始化时一次建好。计数器对 $n$ 取模，模为 $0$ 时对账单乘折扣，否则原样返回。

我们使用哈希表 $d$ 存储每件商品的编号和单价，在初始化时将 `products` 和 `prices` 一一对应存入哈希表。

同时维护一个顾客计数器 $i$，初始值为 $0$。

对于 `getBill` 操作：

1. 将计数器加一并取模： $i = (i + 1) \bmod n$，表示当前是第几位顾客结账；
2. 遍历本次购买的商品编号和数量，计算账单总额 $x = \sum_j d[\textit{product}[j]] \times \textit{amount}[j]$；
3. 若 $i = 0$，说明当前顾客是第 $n$ 位顾客，应对整单打折，返回 $x - \dfrac{\textit{discount} \times x}{100}$；否则直接返回 $x$。

初始化的时间复杂度为 $O(n)$，其中 $n$ 为商品种类数。每次 $\textit{getBill}$ 的时间复杂度为 $O(m)$，其中 $m$ 为本次购买商品的种类数。空间复杂度为 $O(n)$。

## Solution Explanation (English)

### Solution 1: Hash Table + Simulation

> **Thinking**
>
> Every $n$-th customer gets a bill-wide discount. Product ids map to prices once in a hash table. A counter modulo $n$ applies the discount when it wraps to $0$ and returns the raw sum otherwise.

We use a hash table $d$ to store the product ID and unit price, mapping each entry in `products` to the corresponding price in `prices` during initialization.

We also maintain a customer counter $i$, initialized to $0$.

For each `getBill` call:

1. Increment the counter and take modulo: $i = (i + 1) \bmod n$, indicating which customer is checking out;
2. Traverse the purchased product IDs and quantities, calculating the total bill $x = \sum_j d[\textit{product}[j]] \times \textit{amount}[j]$;
3. If $i = 0$, the current customer is the $n$-th customer and the entire bill receives a discount; return $x - \dfrac{\textit{discount} \times x}{100}$. Otherwise, return $x$ directly.

The time complexity of initialization is $O(n)$, where $n$ is the number of product types. Each $\textit{getBill}$ call takes $O(m)$ time, where $m$ is the number of product types in the current purchase. The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化商品单价映射表 d 与计数器 i = 0"]) --> A["getBill 接收购买商品与数量"]
    A --> B["计数器更新 i = (i + 1) % n"]
    B --> C["查表累加每件商品 price * amount 得总价 total"]
    C --> D{"i 等于 0（第 n 的倍数位顾客）?"}
    D -->|"是"| E(["应用折扣返回 total * (100 - discount) / 100"])
    D -->|"否"| F(["原价返回 total"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1357 Apply Discount Every n Orders.js](./1357%20Apply%20Discount%20Every%20n%20Orders.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-discount-every-n-orders/description/
 */

/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
class Cashier {
    i;
    n;
    discount;
    d;
    constructor(n, discount, products, prices){
        this.i = 0;
        this.n = n;
        this.discount = discount;
        this.d = new Map();
        for(let j = 0; j < products.length; j++){
            this.d.set(products[j], prices[j]);
        }
    }
    getBill(product, amount) {
        this.i = (this.i + 1) % this.n;
        let x = 0;
        for(let j = 0; j < product.length; j++){
            x += (this.d.get(product[j]) || 0) * amount[j];
        }
        if (this.i === 0) {
            return x - this.discount * x / 100;
        }
        return x;
    }
}
```

### Go

> 源码：[1357 Apply Discount Every n Orders.go](./1357%20Apply%20Discount%20Every%20n%20Orders.go)

```go
// @desc see:https://leetcode.com/problems/apply-discount-every-n-orders/description/

type Cashier struct {
	i        int
	n        int
	discount int
	d        map[int]int
}

func Constructor(n int, discount int, products []int, prices []int) Cashier {
	d := make(map[int]int)
	for i := 0; i < len(products); i++ {
		d[products[i]] = prices[i]
	}
	return Cashier{i: 0, n: n, discount: discount, d: d}
}

func (this *Cashier) GetBill(product []int, amount []int) float64 {
	this.i = (this.i + 1) % this.n
	x := 0
	for i := 0; i < len(product); i++ {
		x += this.d[product[i]] * amount[i]
	}
	if this.i == 0 {
		return float64(x) - float64(this.discount)*float64(x)/100.0
	}
	return float64(x)
}

/**
 * Your Cashier object will be instantiated and called as such:
 * obj := Constructor(n, discount, products, prices);
 * param_1 := obj.GetBill(product,amount);
 */
```

### Rust

> 源码：[1357 Apply Discount Every n Orders.rs](./1357%20Apply%20Discount%20Every%20n%20Orders.rs)

```rust
// @desc see:https://leetcode.com/problems/apply-discount-every-n-orders/description/

use std::cell::Cell;
use std::collections::HashMap;

struct Cashier {
    i: Cell<i32>,
    n: i32,
    discount: i32,
    d: HashMap<i32, i32>,
}

impl Cashier {
    fn new(n: i32, discount: i32, products: Vec<i32>, prices: Vec<i32>) -> Self {
        let mut d = HashMap::new();
        for i in 0..products.len() {
            d.insert(products[i], prices[i]);
        }
        Cashier {
            i: Cell::new(0),
            n,
            discount,
            d,
        }
    }

    fn get_bill(&self, product: Vec<i32>, amount: Vec<i32>) -> f64 {
        let mut x = 0i64;
        let mut i = self.i.get();
        i = (i + 1) % self.n;
        self.i.set(i);

        for j in 0..product.len() {
            x += (self.d[&product[j]] as i64) * (amount[j] as i64);
        }

        if i == 0 {
            return x as f64 - (self.discount as f64) * (x as f64) / 100.0;
        }
        x as f64
    }
}

// Your Cashier object will be instantiated and called as such:
// let obj = Cashier::new(n, discount, products, prices);
// let ret_1: f64 = obj.get_bill(product, amount);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1357](https://leetcode.cn/problems/apply-discount-every-n-orders/description/) · [LeetCode #1357](https://leetcode.com/problems/apply-discount-every-n-orders/description/)。
