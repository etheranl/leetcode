# [2548. 填满背包的最大价格 (Maximum Price to Fill a Bag) 🔒](https://leetcode.cn/problems/maximum-price-to-fill-a-bag/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-price-to-fill-a-bag/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-price-to-fill-a-bag/description/) | 源码：[JavaScript](./2548%20Maximum%20Price%20to%20Fill%20a%20Bag.js) · [Go](./2548%20Maximum%20Price%20to%20Fill%20a%20Bag.go) · [Rust](./2548%20Maximum%20Price%20to%20Fill%20a%20Bag.rs)

## 题目描述

<p>给定一个二维整数数组 <code>items</code> ，其中 <code>items[i] = [price<sub>i</sub>, weight<sub>i</sub>]</code> 表示第 <code>i</code> 个物品的价格和重量。</p>

<p>还给定一个 <strong>正</strong> 整数容量 <code>capacity</code> 。</p>

<p>每个物品可以分成两个部分，比率为 <code>part1</code> 和 <code>part2</code> ，其中 <code>part1 + part2 == 1</code> 。</p>

<ul>
	<li>第一个物品的重量是 <code>weighti * part1</code> ，价格是 <code>pricei * part1</code> 。</li>
	<li>同样，第二个物品的重量是 <code>weighti * part2</code>&nbsp;，价格是 <code>pricei * part2</code>&nbsp;。</li>
</ul>

<p>使用给定的物品，返回填满容量为 <code>capacity</code> 的背包所需的 <strong>最大总价格</strong> 。如果无法填满背包，则返回 <code>-1</code> 。与实际答案的差距在&nbsp;<code>10<sup>-5</sup></code>&nbsp;以内的 <strong>实际答案</strong> 将被视为接受。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>

<pre>
<b>输入：</b>items = [[50,1],[10,8]], capacity = 5
<b>输出：</b>55.00000
<b>解释：</b>
我们将第二个物品分成两个部分，part1 = 0.5，part2 = 0.5。 
第一个物品的价格和重量分别为 5 和 4 。同样地，第二个物品的价格和重量也是 5 和 4 。 
经过操作后，数组 items 变为 [[50,1],[5,4],[5,4]] 。 
为了填满容量为 5 的背包，我们取价格为 50 的第一个元素和价格为 5 的第二个元素。 
可以证明，55.0 是我们可以达到的最大总价值。
</pre>

<p><strong class="example">示例 2 ：</strong></p>

<pre>
<b>输入：</b>items = [[100,30]], capacity = 50
<b>输出：</b>-1.00000
<b>解释：</b>无法用给定的物品装满背包。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= items.length &lt;= 10<sup>5</sup></code></li>
	<li><code>items[i].length == 2</code></li>
	<li><code>1 &lt;= price<sub>i</sub>, weight<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= capacity &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 物品可按重量比例取用，容量固定，要最大化总价；装不满则返回 $-1$。这是分数背包：单位价格高的应优先取。
>
> 按 $w/p$（即单位价的倒数）升序等价于按单位价降序。依次取 $\min(w,\textit{capacity})$，累加对应价格；容量仍剩余说明总重量不足。

我们将物品按照单位价格从大到小排序，然后依次取出物品，直到背包装满。

若最后背包未装满，则返回 $-1$，否则返回总价格。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为物品数量。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Items may be taken in any fraction of their weight. We maximize price and return $-1$ if the capacity cannot be filled. This is the fractional knapsack: higher unit price first.
>
> Sorting by $w/p$ ascending is unit price descending. Take $\min(w,\textit{capacity})$ of each item and add the proportional price. Leftover capacity means the total weight is insufficient.

We sort the items in descending order by unit price, and then take out the items one by one until the backpack is full.

If the backpack is not full in the end, return $-1$, otherwise return the total price.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of items.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入物品列表 items 与容量 capacity"]) --> A["按单位重量价格 p / w 从大到小排序"]
    A --> B["依次遍历物品 [价格 p, 重量 w]"]
    B --> C["取可装重量 v = min(w, capacity)"]
    C --> D["累加比例价值 v / w × p 并扣减 capacity"]
    D --> E{"遍历后剩余容量 capacity 为 0?"}
    E -->|"是"| Z1(["背包恰好装满，返回总价格 ans"])
    E -->|"否"| Z2(["总重量不足以装满，返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2548 Maximum Price to Fill a Bag.js](./2548%20Maximum%20Price%20to%20Fill%20a%20Bag.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-price-to-fill-a-bag/description/
 */

function maxPrice(items, capacity) {
    items.sort((a, b)=>a[1] * b[0] - a[0] * b[1]);
    let ans = 0;
    for (const [p, w] of items){
        const v = Math.min(w, capacity);
        ans += v / w * p;
        capacity -= v;
    }
    return capacity ? -1 : ans;
}
```

### Go

> 源码：[2548 Maximum Price to Fill a Bag.go](./2548%20Maximum%20Price%20to%20Fill%20a%20Bag.go)

```go
// @desc see:https://leetcode.com/problems/maximum-price-to-fill-a-bag/description/

func maxPrice(items [][]int, capacity int) (ans float64) {
	sort.Slice(items, func(i, j int) bool { return items[i][1]*items[j][0] < items[i][0]*items[j][1] })
	for _, e := range items {
		p, w := e[0], e[1]
		v := min(w, capacity)
		ans += float64(v) / float64(w) * float64(p)
		capacity -= v
	}
	if capacity > 0 {
		return -1
	}
	return
}
```

### Rust

> 源码：[2548 Maximum Price to Fill a Bag.rs](./2548%20Maximum%20Price%20to%20Fill%20a%20Bag.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-price-to-fill-a-bag/description/

impl Solution {
    pub fn max_price(mut items: Vec<Vec<i32>>, mut capacity: i32) -> f64 {
        items.sort_unstable_by(|a, b| {
            (a[1] as i64 * b[0] as i64).cmp(&(a[0] as i64 * b[1] as i64))
        });
        let mut ans = 0.0f64;
        for e in items {
            let (p, w) = (e[0], e[1]);
            let v = w.min(capacity);
            ans += (v as f64) / (w as f64) * (p as f64);
            capacity -= v;
        }
        if capacity > 0 { -1.0 } else { ans }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2548](https://leetcode.cn/problems/maximum-price-to-fill-a-bag/description/) · [LeetCode #2548](https://leetcode.com/problems/maximum-price-to-fill-a-bag/description/)。
