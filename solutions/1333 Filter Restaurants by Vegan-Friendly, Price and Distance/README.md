# [1333. 餐厅过滤器 (Filter Restaurants by Vegan-Friendly, Price and Distance)](https://leetcode.cn/problems/filter-restaurants-by-vegan-friendly-price-and-distance/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/filter-restaurants-by-vegan-friendly-price-and-distance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/filter-restaurants-by-vegan-friendly-price-and-distance/description/) | 源码：[JavaScript](./1333%20Filter%20Restaurants%20by%20Vegan-Friendly%2C%20Price%20and%20Distance.js) · [Go](./1333%20Filter%20Restaurants%20by%20Vegan-Friendly%2C%20Price%20and%20Distance.go) · [Rust](./1333%20Filter%20Restaurants%20by%20Vegan-Friendly%2C%20Price%20and%20Distance.rs)

## 题目描述

<p>给你一个餐馆信息数组&nbsp;<code>restaurants</code>，其中&nbsp;&nbsp;<code>restaurants[i] = [id<sub>i</sub>, rating<sub>i</sub>, veganFriendly<sub>i</sub>, price<sub>i</sub>, distance<sub>i</sub>]</code>。你必须使用以下三个过滤器来过滤这些餐馆信息。</p>

<p>其中素食者友好过滤器&nbsp;<code>veganFriendly</code>&nbsp;的值可以为 <code>true</code> 或者 <code>false</code>，如果为 <em>true</em>&nbsp;就意味着你应该只包括&nbsp;<code>veganFriendly<sub>i</sub></code>&nbsp;为 true 的餐馆，为&nbsp;<em>false</em>&nbsp;则意味着可以包括任何餐馆。此外，我们还有最大价格&nbsp;<code>maxPrice</code>&nbsp;和最大距离&nbsp;<code>maxDistance</code>&nbsp;两个过滤器，它们分别考虑餐厅的价格因素和距离因素的最大值。</p>

<p>过滤后返回餐馆的 <strong><em>id</em></strong>，按照 <em><strong>rating</strong></em>&nbsp;从高到低排序。如果 <em><strong>rating</strong></em> 相同，那么按 <em><strong>id</strong></em> 从高到低排序。简单起见，&nbsp;<code>veganFriendly<sub>i</sub></code> 和 <code>veganFriendly</code>&nbsp;为&nbsp;<em>true</em>&nbsp;时取值为 <em>1</em>，为 <em>false</em> 时，取值为&nbsp;<em>0 。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>restaurants = [[1,4,1,40,10],[2,8,0,50,5],[3,8,1,30,4],[4,10,0,10,3],[5,1,1,15,1]], veganFriendly = 1, maxPrice = 50, maxDistance = 10
<strong>输出：</strong>[3,1,5] 
<strong>解释： 
</strong>这些餐馆为：
餐馆 1 [id=1, rating=4, veganFriendly=1, price=40, distance=10]
餐馆 2 [id=2, rating=8, veganFriendly=0, price=50, distance=5]
餐馆 3 [id=3, rating=8, veganFriendly=1, price=30, distance=4]
餐馆 4 [id=4, rating=10, veganFriendly=0, price=10, distance=3]
餐馆 5 [id=5, rating=1, veganFriendly=1, price=15, distance=1] 
在按照 veganFriendly = 1, maxPrice = 50 和 maxDistance = 10 进行过滤后，我们得到了餐馆 3, 餐馆 1 和 餐馆 5（按评分从高到低排序）。 
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>restaurants = [[1,4,1,40,10],[2,8,0,50,5],[3,8,1,30,4],[4,10,0,10,3],[5,1,1,15,1]], veganFriendly = 0, maxPrice = 50, maxDistance = 10
<strong>输出：</strong>[4,3,2,1,5]
<strong>解释：</strong>餐馆与示例 1 相同，但在 veganFriendly = 0 的过滤条件下，应该考虑所有餐馆。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>restaurants = [[1,4,1,40,10],[2,8,0,50,5],[3,8,1,30,4],[4,10,0,10,3],[5,1,1,15,1]], veganFriendly = 0, maxPrice = 30, maxDistance = 3
<strong>输出：</strong>[4,5]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;restaurants.length &lt;= 10^4</code></li>
	<li><code>restaurants[i].length == 5</code></li>
	<li><code>1 &lt;=&nbsp;id<sub>i</sub>, rating<sub>i</sub>, price<sub>i</sub>, distance<sub>i </sub>&lt;= 10^5</code></li>
	<li><code>1 &lt;=&nbsp;maxPrice,&nbsp;maxDistance &lt;= 10^5</code></li>
	<li><code>veganFriendly<sub>i</sub></code> 和&nbsp;<code>veganFriendly</code>&nbsp;的值为 0 或 1 。</li>
	<li>所有 <code>id<sub>i</sub></code> 各不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 先按素食、价格、距离过滤，再按评分、编号降序输出。过滤与排序彼此独立：先按 $(-\textit{rating},-id)$ 排序，再线性筛掉不满足约束的餐厅，输出顺序即为题面要求。

我们先将数组 `restaurants` 按照 $\textit{rating}$ 和 `id` 两个维度进行排序，然后再按照题目给定的条件进行筛选即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{restaurants}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Filter by vegan flag, price, and distance, then order by rating and id descending. Sorting and filtering commute: sort by $(-\textit{rating},-id)$ first, then drop restaurants that miss a constraint. The remaining ids are already in the required order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入餐厅列表与过滤条件"]) --> A["按评分降序、编号降序排序"]
    A --> B["遍历每家餐厅 r"]
    B --> C{"满足素食、价格≤上限且距离≤上限?"}
    C -->|"是"| D["将餐厅 id 加入结果数组"]
    C -->|"否"| E["跳过当前餐厅"]
    D --> F(["返回筛选后的 id 列表"])
    E --> F
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1333 Filter Restaurants by Vegan-Friendly, Price and Distance.js](./1333%20Filter%20Restaurants%20by%20Vegan-Friendly%2C%20Price%20and%20Distance.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/filter-restaurants-by-vegan-friendly-price-and-distance/description/
 */

/**
 * @param {number[][]} restaurants
 * @param {number} veganFriendly
 * @param {number} maxPrice
 * @param {number} maxDistance
 * @return {number[]}
 */
function filterRestaurants(restaurants, veganFriendly, maxPrice, maxDistance) {
    restaurants.sort((a, b)=>a[1] === b[1] ? b[0] - a[0] : b[1] - a[1]);
    const ans = [];
    for (const [id, _, vegan, price, distance] of restaurants){
        if (vegan >= veganFriendly && price <= maxPrice && distance <= maxDistance) {
            ans.push(id);
        }
    }
    return ans;
}
```

### Go

> 源码：[1333 Filter Restaurants by Vegan-Friendly, Price and Distance.go](./1333%20Filter%20Restaurants%20by%20Vegan-Friendly%2C%20Price%20and%20Distance.go)

```go
// @desc see:https://leetcode.com/problems/filter-restaurants-by-vegan-friendly-price-and-distance/description/

func filterRestaurants(restaurants [][]int, veganFriendly int, maxPrice int, maxDistance int) (ans []int) {
	sort.Slice(restaurants, func(i, j int) bool {
		a, b := restaurants[i], restaurants[j]
		if a[1] != b[1] {
			return a[1] > b[1]
		}
		return a[0] > b[0]
	})
	for _, r := range restaurants {
		if r[2] >= veganFriendly && r[3] <= maxPrice && r[4] <= maxDistance {
			ans = append(ans, r[0])
		}
	}
	return
}
```

### Rust

> 源码：[1333 Filter Restaurants by Vegan-Friendly, Price and Distance.rs](./1333%20Filter%20Restaurants%20by%20Vegan-Friendly%2C%20Price%20and%20Distance.rs)

```rust
// @desc see:https://leetcode.com/problems/filter-restaurants-by-vegan-friendly-price-and-distance/description/

use std::cmp::Reverse;

impl Solution {
    fn unwrap_restaurant(restaurant: &[i32]) -> [i32; 5] {
        restaurant.try_into().ok().unwrap()
    }

    pub fn filter_restaurants(
        restaurants: Vec<Vec<i32>>,
        vegan_friendly: i32,
        max_price: i32,
        max_distance: i32,
    ) -> Vec<i32> {
        let mut restaurants = restaurants;

        if vegan_friendly == 0 {
            restaurants.retain(|restaurant| {
                let [_, _, _, price, distance]: [_; 5] = Self::unwrap_restaurant(restaurant);

                price <= max_price && distance <= max_distance
            });
        } else {
            restaurants.retain(|restaurant| {
                let [_, _, vegan_friendly, price, distance]: [_; 5] = Self::unwrap_restaurant(restaurant);

                vegan_friendly != 0 && price <= max_price && distance <= max_distance
            });
        }

        restaurants.sort_unstable_by_key(|restaurant| {
            let [id, rating, _, _, _]: [_; 5] = Self::unwrap_restaurant(restaurant);

            Reverse((rating, id))
        });

        restaurants.into_iter().map(|restaurant| restaurant[0]).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1333](https://leetcode.cn/problems/filter-restaurants-by-vegan-friendly-price-and-distance/description/) · [LeetCode #1333](https://leetcode.com/problems/filter-restaurants-by-vegan-friendly-price-and-distance/description/)。
