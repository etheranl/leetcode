# [1418. 点菜展示表 (Display Table of Food Orders in a Restaurant)](https://leetcode.cn/problems/display-table-of-food-orders-in-a-restaurant/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`有序集合`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/display-table-of-food-orders-in-a-restaurant/description/) · [LeetCode 英文题面](https://leetcode.com/problems/display-table-of-food-orders-in-a-restaurant/description/) | 源码：[JavaScript](./1418%20Display%20Table%20of%20Food%20Orders%20in%20a%20Restaurant.js) · [Go](./1418%20Display%20Table%20of%20Food%20Orders%20in%20a%20Restaurant.go) · [Rust](./1418%20Display%20Table%20of%20Food%20Orders%20in%20a%20Restaurant.rs)

## 题目描述

<p>给你一个数组 <code>orders</code>，表示客户在餐厅中完成的订单，确切地说， <code>orders[i]=[customerName<sub>i</sub>,tableNumber<sub>i</sub>,foodItem<sub>i</sub>]</code> ，其中 <code>customerName<sub>i</sub></code> 是客户的姓名，<code>tableNumber<sub>i</sub></code> 是客户所在餐桌的桌号，而 <code>foodItem<sub>i</sub></code> 是客户点的餐品名称。</p>

<p>请你返回该餐厅的 <strong>点菜展示表</strong><em> 。</em>在这张表中，表中第一行为标题，其第一列为餐桌桌号 &ldquo;Table&rdquo; ，后面每一列都是按字母顺序排列的餐品名称。接下来每一行中的项则表示每张餐桌订购的相应餐品数量，第一列应当填对应的桌号，后面依次填写下单的餐品数量。</p>

<p>注意：客户姓名不是点菜展示表的一部分。此外，表中的数据行应该按餐桌桌号升序排列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>orders = [[&quot;David&quot;,&quot;3&quot;,&quot;Ceviche&quot;],[&quot;Corina&quot;,&quot;10&quot;,&quot;Beef Burrito&quot;],[&quot;David&quot;,&quot;3&quot;,&quot;Fried Chicken&quot;],[&quot;Carla&quot;,&quot;5&quot;,&quot;Water&quot;],[&quot;Carla&quot;,&quot;5&quot;,&quot;Ceviche&quot;],[&quot;Rous&quot;,&quot;3&quot;,&quot;Ceviche&quot;]]
<strong>输出：</strong>[[&quot;Table&quot;,&quot;Beef Burrito&quot;,&quot;Ceviche&quot;,&quot;Fried Chicken&quot;,&quot;Water&quot;],[&quot;3&quot;,&quot;0&quot;,&quot;2&quot;,&quot;1&quot;,&quot;0&quot;],[&quot;5&quot;,&quot;0&quot;,&quot;1&quot;,&quot;0&quot;,&quot;1&quot;],[&quot;10&quot;,&quot;1&quot;,&quot;0&quot;,&quot;0&quot;,&quot;0&quot;]] 
<strong>解释：
</strong>点菜展示表如下所示：
<strong>Table,Beef Burrito,Ceviche,Fried Chicken,Water</strong>
3    ,0           ,2      ,1            ,0
5    ,0           ,1      ,0            ,1
10   ,1           ,0      ,0            ,0
对于餐桌 3：David 点了 &quot;Ceviche&quot; 和 &quot;Fried Chicken&quot;，而 Rous 点了 &quot;Ceviche&quot;
而餐桌 5：Carla 点了 &quot;Water&quot; 和 &quot;Ceviche&quot;
餐桌 10：Corina 点了 &quot;Beef Burrito&quot; 
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>orders = [[&quot;James&quot;,&quot;12&quot;,&quot;Fried Chicken&quot;],[&quot;Ratesh&quot;,&quot;12&quot;,&quot;Fried Chicken&quot;],[&quot;Amadeus&quot;,&quot;12&quot;,&quot;Fried Chicken&quot;],[&quot;Adam&quot;,&quot;1&quot;,&quot;Canadian Waffles&quot;],[&quot;Brianna&quot;,&quot;1&quot;,&quot;Canadian Waffles&quot;]]
<strong>输出：</strong>[[&quot;Table&quot;,&quot;Canadian Waffles&quot;,&quot;Fried Chicken&quot;],[&quot;1&quot;,&quot;2&quot;,&quot;0&quot;],[&quot;12&quot;,&quot;0&quot;,&quot;3&quot;]] 
<strong>解释：</strong>
对于餐桌 1：Adam 和 Brianna 都点了 &quot;Canadian Waffles&quot;
而餐桌 12：James, Ratesh 和 Amadeus 都点了 &quot;Fried Chicken&quot;
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>orders = [[&quot;Laura&quot;,&quot;2&quot;,&quot;Bean Burrito&quot;],[&quot;Jhon&quot;,&quot;2&quot;,&quot;Beef Burrito&quot;],[&quot;Melissa&quot;,&quot;2&quot;,&quot;Soda&quot;]]
<strong>输出：</strong>[[&quot;Table&quot;,&quot;Bean Burrito&quot;,&quot;Beef Burrito&quot;,&quot;Soda&quot;],[&quot;2&quot;,&quot;1&quot;,&quot;1&quot;,&quot;1&quot;]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;orders.length &lt;= 5 * 10^4</code></li>
	<li><code>orders[i].length == 3</code></li>
	<li><code>1 &lt;= customerName<sub>i</sub>.length, foodItem<sub>i</sub>.length &lt;= 20</code></li>
	<li><code>customerName<sub>i</sub></code> 和 <code>foodItem<sub>i</sub></code> 由大小写英文字母及空格字符 <code>&#39; &#39;</code> 组成。</li>
	<li><code>tableNumber<sub>i</sub></code> 是 <code>1</code> 到 <code>500</code> 范围内的整数。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 点菜单给出的是零散三元组，输出却要求按桌号升序、菜名字典序排成二维表。 $n\le 5\times 10^4$，先聚合再排序即可，不必在读取时维护有序结构。
>
> 用哈希表按桌收集菜名，用集合记下全部菜品。菜名排序后作为表头，再按桌号遍历，对每桌计数并按表头填数量。

我们可以用一个哈希表 $\textit{tables}$ 来存储每张餐桌点的菜品，用一个集合 $\textit{items}$ 来存储所有的菜品。

遍历 $\textit{orders}$，将每张餐桌点的菜品存入 $\textit{tables}$ 和 $\textit{items}$ 中。

然后我们将 $\textit{items}$ 排序，得到 $\textit{sortedItems}$。

接下来，我们构建答案数组 $\textit{ans}$，首先将标题行 $\textit{header}$ 加入 $\textit{ans}$，然后遍历排序后的 $\textit{tables}$，对于每张餐桌，我们用一个计数器 $\textit{cnt}$ 来统计每种菜品的数量，然后构建一行 $\textit{row}$，将其加入 $\textit{ans}$。

最后返回 $\textit{ans}$。

时间复杂度 $O(n + m \log m + k \log k + mk)$，空间复杂度 $O(n + m + k)$。其中 $n$ 是数组 $\textit{orders}$ 的长度，而 $m$ 和 $k$ 分别表示菜品种类数和餐桌数。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> Orders arrive as triples, but the output is a table sorted by table number and dish name. $n\le 5\times 10^4$, so aggregate first and sort once.
>
> Map each table to its dishes and collect the global dish set. Sort dish names for the header, then for each table emit counts aligned to that header.

We can use a hash table $\textit{tables}$ to store the dishes ordered at each table, and a set $\textit{items}$ to store all the dishes.

Traverse $\textit{orders}$, storing the dishes ordered at each table in $\textit{tables}$ and $\textit{items}$.

Then we sort $\textit{items}$ to get $\textit{sortedItems}$.

Next, we construct the answer array $\textit{ans}$. First, add the header row $\textit{header}$ to $\textit{ans}$. Then, traverse the sorted $\textit{tables}$. For each table, use a counter $\textit{cnt}$ to count the number of each dish, then construct a row $\textit{row}$ and add it to $\textit{ans}$.

Finally, return $\textit{ans}$.

The time complexity is $O(n + m \log m + k \log k + mk)$, and the space complexity is $O(n + m + k)$, where $n$ is the length of the array $\textit{orders}$, while $m$ and $k$ represent the number of dish types and the number of tables, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入订单数组 orders"]) --> A["用哈希表按桌号统计菜品数量，用集合收集所有菜名"]
    A --> B["将全部菜名按字典序排序作为表头第一行"]
    B --> C["按桌号升序遍历每张餐桌"]
    C --> D["按表头菜名顺序提取对应数量（缺失填 0）"]
    D --> E{"所有餐桌是否遍历完?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回二维点菜展示表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1418 Display Table of Food Orders in a Restaurant.js](./1418%20Display%20Table%20of%20Food%20Orders%20in%20a%20Restaurant.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/display-table-of-food-orders-in-a-restaurant/description/
 */

/**
 * @param {string[][]} orders
 * @return {string[][]}
 */
function displayTable(orders) {
    const tables = {};
    const items = new Set();
    for (const [_, table, foodItem] of orders){
        const t = +table;
        if (!tables[t]) {
            tables[t] = {};
        }
        if (!tables[t][foodItem]) {
            tables[t][foodItem] = 0;
        }
        tables[t][foodItem]++;
        items.add(foodItem);
    }
    const sortedItems = Array.from(items).sort();
    const ans = [];
    const header = [
        'Table',
        ...sortedItems
    ];
    ans.push(header);
    const sortedTableNumbers = Object.keys(tables).map(Number).sort((a, b)=>a - b);
    for (const table of sortedTableNumbers){
        const row = [
            table.toString()
        ];
        for (const item of sortedItems){
            row.push((tables[table][item] || 0).toString());
        }
        ans.push(row);
    }
    return ans;
}
```

### Go

> 源码：[1418 Display Table of Food Orders in a Restaurant.go](./1418%20Display%20Table%20of%20Food%20Orders%20in%20a%20Restaurant.go)

```go
// @desc see:https://leetcode.com/problems/display-table-of-food-orders-in-a-restaurant/description/

func displayTable(orders [][]string) [][]string {
	tables := make(map[int]map[string]int)
	items := make(map[string]bool)
	for _, order := range orders {
		table, _ := strconv.Atoi(order[1])
		foodItem := order[2]
		if tables[table] == nil {
			tables[table] = make(map[string]int)
		}
		tables[table][foodItem]++
		items[foodItem] = true
	}
	sortedItems := make([]string, 0, len(items))
	for item := range items {
		sortedItems = append(sortedItems, item)
	}
	sort.Strings(sortedItems)
	ans := [][]string{}
	header := append([]string{"Table"}, sortedItems...)
	ans = append(ans, header)
	tableNums := make([]int, 0, len(tables))
	for table := range tables {
		tableNums = append(tableNums, table)
	}
	sort.Ints(tableNums)
	for _, table := range tableNums {
		row := []string{strconv.Itoa(table)}
		for _, item := range sortedItems {
			count := tables[table][item]
			row = append(row, strconv.Itoa(count))
		}
		ans = append(ans, row)
	}
	return ans
}
```

### Rust

> 源码：[1418 Display Table of Food Orders in a Restaurant.rs](./1418%20Display%20Table%20of%20Food%20Orders%20in%20a%20Restaurant.rs)

```rust
// @desc see:https://leetcode.com/problems/display-table-of-food-orders-in-a-restaurant/description/

use std::collections::{HashMap, HashSet};
use std::iter;

impl Solution {
    pub fn display_table(orders: Vec<Vec<String>>) -> Vec<Vec<String>> {
        let mut tables = Vec::new();
        let mut foods = HashSet::new();

        for order in &orders {
            let [_, table, food]: &[_; 3] = order.as_slice().try_into().unwrap();
            let food = food.as_str();

            foods.insert(food);

            let table = table.parse::<usize>().unwrap() - 1;
            let extra = (table + 1).saturating_sub(tables.len());

            tables.extend(iter::repeat_with(HashMap::new).take(extra));

            let slot = &mut tables[table];

            slot.entry(food).and_modify(|count| *count += 1).or_insert(1_u16);
        }

        let mut foods = foods.into_iter().collect::<Vec<_>>();

        foods.sort_unstable();

        let mut result = Vec::new();

        result.push(
            iter::once("Table")
                .chain(foods.iter().copied())
                .map(str::to_string)
                .collect(),
        );

        for (i, table) in (1_u16..).zip(tables) {
            if !table.is_empty() {
                result.push(
                    iter::once(i)
                        .chain(foods.iter().map(|&food| table.get(food).copied().unwrap_or(0)))
                        .map(|x| x.to_string())
                        .collect(),
                );
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1418](https://leetcode.cn/problems/display-table-of-food-orders-in-a-restaurant/description/) · [LeetCode #1418](https://leetcode.com/problems/display-table-of-food-orders-in-a-restaurant/description/)。
