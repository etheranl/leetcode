# [2353. 设计食物评分系统 (Design a Food Rating System)](https://leetcode.cn/problems/design-a-food-rating-system/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`字符串`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/design-a-food-rating-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-a-food-rating-system/description/) | 源码：[JavaScript](./2353%20Design%20a%20Food%20Rating%20System.js) · [Go](./2353%20Design%20a%20Food%20Rating%20System.go) · [Rust](./2353%20Design%20a%20Food%20Rating%20System.rs)

## 题目描述

<p>设计一个支持下述操作的食物评分系统：</p>

<ul>
	<li><strong>修改</strong> 系统中列出的某种食物的评分。</li>
	<li>返回系统中某一类烹饪方式下评分最高的食物。</li>
</ul>

<p>实现 <code>FoodRatings</code> 类：</p>

<ul>
	<li><code>FoodRatings(String[] foods, String[] cuisines, int[] ratings)</code> 初始化系统。食物由 <code>foods</code>、<code>cuisines</code> 和 <code>ratings</code> 描述，长度均为 <code>n</code> 。
    <ul>
    	<li><code>foods[i]</code> 是第 <code>i</code> 种食物的名字。</li>
    	<li><code>cuisines[i]</code> 是第 <code>i</code> 种食物的烹饪方式。</li>
    	<li><code>ratings[i]</code> 是第 <code>i</code> 种食物的最初评分。</li>
    </ul>
    </li>
    <li><code>void changeRating(String food, int newRating)</code> 修改名字为 <code>food</code> 的食物的评分。</li>
    <li><code>String highestRated(String cuisine)</code> 返回指定烹饪方式 <code>cuisine</code> 下评分最高的食物的名字。如果存在并列，返回 <strong>字典序较小</strong> 的名字。</li>

</ul>

<p>注意，字符串 <code>x</code> 的字典序比字符串 <code>y</code> 更小的前提是：<code>x</code> 在字典中出现的位置在 <code>y</code> 之前，也就是说，要么 <code>x</code> 是 <code>y</code> 的前缀，或者在满足&nbsp;<code>x[i] != y[i]</code> 的第一个位置 <code>i</code> 处，<code>x[i]</code> 在字母表中出现的位置在 <code>y[i]</code> 之前。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre><strong>输入</strong>
["FoodRatings", "highestRated", "highestRated", "changeRating", "highestRated", "changeRating", "highestRated"]
[[["kimchi", "miso", "sushi", "moussaka", "ramen", "bulgogi"], ["korean", "japanese", "japanese", "greek", "japanese", "korean"], [9, 12, 8, 15, 14, 7]], ["korean"], ["japanese"], ["sushi", 16], ["japanese"], ["ramen", 16], ["japanese"]]
<strong>输出</strong>
[null, "kimchi", "ramen", null, "sushi", null, "ramen"]

<strong>解释</strong>
FoodRatings foodRatings = new FoodRatings(["kimchi", "miso", "sushi", "moussaka", "ramen", "bulgogi"], ["korean", "japanese", "japanese", "greek", "japanese", "korean"], [9, 12, 8, 15, 14, 7]);
foodRatings.highestRated("korean"); // 返回 "kimchi"
                                    // "kimchi" 是分数最高的韩式料理，评分为 9 。
foodRatings.highestRated("japanese"); // 返回 "ramen"
                                      // "ramen" 是分数最高的日式料理，评分为 14 。
foodRatings.changeRating("sushi", 16); // "sushi" 现在评分变更为 16 。
foodRatings.highestRated("japanese"); // 返回 "sushi"
                                      // "sushi" 是分数最高的日式料理，评分为 16 。
foodRatings.changeRating("ramen", 16); // "ramen" 现在评分变更为 16 。
foodRatings.highestRated("japanese"); // 返回 "ramen"
                                      // "sushi" 和 "ramen" 的评分都是 16 。
                                      // 但是，"ramen" 的字典序比 "sushi" 更小。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>n == foods.length == cuisines.length == ratings.length</code></li>
	<li><code>1 &lt;= foods[i].length, cuisines[i].length &lt;= 10</code></li>
	<li><code>foods[i]</code>、<code>cuisines[i]</code> 由小写英文字母组成</li>
	<li><code>1 &lt;= ratings[i] &lt;= 10<sup>8</sup></code></li>
	<li><code>foods</code> 中的所有字符串 <strong>互不相同</strong></li>
	<li>在对&nbsp;<code>changeRating</code> 的所有调用中，<code>food</code> 是系统中食物的名字。</li>
	<li>在对&nbsp;<code>highestRated</code> 的所有调用中，<code>cuisine</code> 是系统中 <strong>至少一种</strong> 食物的烹饪方式。</li>
	<li>最多调用 <code>changeRating</code> 和 <code>highestRated</code> <strong>总计</strong> <code>2 * 10<sup>4</sup></code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 有序集合

> **思考**
>
> 要按菜系查询评分最高、字典序最小的食物，并支持改分。调用达 $2 \times 10^4$，每次线性扫描过慢。
>
> 每个菜系用有序集合存 $(-\textit{rating}, \textit{food})$，另用哈希表记下食物的当前评分与菜系。改分时删除旧二元组、插入新二元组；查询取集合首元的食物名。

我们可以使用哈希表 $d$ 来存储每种烹饪方式下的食物，其中键是烹饪方式，值是一个有序集合，有序集合的每个元素是一个二元组 $(\textit{rating}, \textit{food})$，按照评分从高到低排序，如果评分相同，则按照食物名字的字典序从小到大排序。

我们还可以使用哈希表 $g$ 来存储每种食物的评分和烹饪方式。即 $g[\textit{food}] = (\textit{rating}, \textit{cuisine})$。

在构造函数中，我们遍历 $\textit{foods}$、 $\textit{cuisines}$ 和 $\textit{ratings}$，将每种食物的评分和烹饪方式存储到 $d$ 和 $g$ 中。

在 $\textit{changeRating}$ 函数中，我们首先获取食物 $\textit{food}$ 的原评分 $\textit{oldRating}$ 和烹饪方式 $\textit{cuisine}$，然后更新 $g[\textit{food}]$ 的评分为 $\textit{newRating}$，并从 $d[\textit{cuisine}]$ 中删除 $(\textit{oldRating}, \textit{food})$，并将 $(\textit{newRating}, \textit{food})$ 添加到 $d[\textit{cuisine}]$ 中。

在 $\textit{highestRated}$ 函数中，我们直接返回 $d[\textit{cuisine}]$ 的第一个元素的食物名字即可。

时间复杂度方面，构造函数的时间复杂度为 $O(n \log n)$，其中 $n$ 是食物的数量。其余操作的时间复杂度为 $O(\log n)$。空间复杂度为 $O(n)$。

## Solution Explanation (English)

### Solution 1: Hash Table + Ordered Set

> **Thinking**
>
> We query the highest-rated food of a cuisine (breaking ties lexicographically) and update ratings. Up to $2 \times 10^4$ calls make a linear scan too slow.
>
> Each cuisine keeps a sorted set of $(-\textit{rating}, \textit{food})$; a map stores each food’s rating and cuisine. An update removes the old pair and inserts the new one; a query reads the first food name.

We can use a hash table $d$ to store the foods for each cuisine, where the key is the cuisine and the value is an ordered set. Each element in the ordered set is a tuple $(\textit{rating}, \textit{food})$, sorted by rating in descending order, and if the ratings are the same, sorted by food name in lexicographical order.

We can also use a hash table $g$ to store the rating and cuisine for each food. That is, $g[\textit{food}] = (\textit{rating}, \textit{cuisine})$.

In the constructor, we iterate through $\textit{foods}$, $\textit{cuisines}$, and $\textit{ratings}$, storing the rating and cuisine for each food in $d$ and $g$.

In the $\textit{changeRating}$ function, we first get the original rating $\textit{oldRating}$ and cuisine $\textit{cuisine}$ of the food $\textit{food}$, then update the rating of $g[\textit{food}]$ to $\textit{newRating}$, remove $(\textit{oldRating}, \textit{food})$ from $d[\textit{cuisine}]$, and add $(\textit{newRating}, \textit{food})$ to $d[\textit{cuisine}]$.

In the $\textit{highestRated}$ function, we directly return the food name of the first element in $d[\textit{cuisine}]$.

In terms of time complexity, the constructor has a time complexity of $O(n \log n)$, where $n$ is the number of foods. The other operations have a time complexity of $O(\log n)$. The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化食物→菜系/评分表及各菜系有序集合"]) --> A{"调用哪种接口?"}
    A -->|"changeRating(food, newRating)"| B["从所属菜系集合移除旧评分记录, 更新评分后插入新记录"]
    A -->|"highestRated(cuisine)"| C["读取 cuisine 对应有序集合的首个元素"]
    B --> Z(["完成修改"])
    C --> D(["返回最高分且字典序最小的食物名"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2353 Design a Food Rating System.js](./2353%20Design%20a%20Food%20Rating%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-a-food-rating-system/description/
 */

/**
 * @param {string[]} foods
 * @param {string[]} cuisines
 * @param {number[]} ratings
 */
var FoodRatings = function(foods, cuisines, ratings) {
  this.foodToCuisine = new Map();
  this.foodToRating = new Map();
  this.cuisineToFoods = new Map();

  for (let i = 0; i < foods.length; i++) {
    const food = foods[i];
    const cuisine = cuisines[i];
    const rating = ratings[i];

    this.foodToCuisine.set(food, cuisine);
    this.foodToRating.set(food, rating);

    if (!this.cuisineToFoods.has(cuisine)) {
      this.cuisineToFoods.set(cuisine, new _PQ((a, b) => {
        if (a.rating !== b.rating) return b.rating - a.rating;
        return a.food.localeCompare(b.food);
      }));
    }

    this.cuisineToFoods.get(cuisine).enqueue({ food, rating });
  }
};

/**
 * @param {string} food
 * @param {number} newRating
 * @return {void}
 */
FoodRatings.prototype.changeRating = function(food, newRating) {
  const cuisine = this.foodToCuisine.get(food);
  this.foodToRating.set(food, newRating);
  this.cuisineToFoods.get(cuisine).enqueue({ food, rating: newRating });
};

/**
 * @param {string} cuisine
 * @return {string}
 */
FoodRatings.prototype.highestRated = function(cuisine) {
  const heap = this.cuisineToFoods.get(cuisine);

  while (!heap.isEmpty()) {
    const top = heap.front();
    if (this.foodToRating.get(top.food) === top.rating) {
      return top.food;
    }
    heap.dequeue();
  }
};

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
```

### Go

> 源码：[2353 Design a Food Rating System.go](./2353%20Design%20a%20Food%20Rating%20System.go)

```go
// @desc see:https://leetcode.com/problems/design-a-food-rating-system/description/

import "container/heap"

type foodItem struct {
	food   string
	rating int
}

type foodHeap []foodItem

func (h foodHeap) Len() int { return len(h) }
func (h foodHeap) Less(i, j int) bool {
	if h[i].rating != h[j].rating {
		return h[i].rating > h[j].rating
	}
	return h[i].food < h[j].food
}
func (h foodHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *foodHeap) Push(x interface{}) { *h = append(*h, x.(foodItem)) }
func (h *foodHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

type FoodRatings struct {
	foodToCuisine  map[string]string
	foodToRating   map[string]int
	cuisineToFoods map[string]*foodHeap
}

func Constructor(foods []string, cuisines []string, ratings []int) FoodRatings {
	fr := FoodRatings{
		foodToCuisine:  make(map[string]string, len(foods)),
		foodToRating:   make(map[string]int, len(foods)),
		cuisineToFoods: make(map[string]*foodHeap),
	}
	for i, food := range foods {
		cuisine := cuisines[i]
		rating := ratings[i]
		fr.foodToCuisine[food] = cuisine
		fr.foodToRating[food] = rating
		h, ok := fr.cuisineToFoods[cuisine]
		if !ok {
			h = &foodHeap{}
			fr.cuisineToFoods[cuisine] = h
		}
		heap.Push(h, foodItem{food: food, rating: rating})
	}
	return fr
}

func (this *FoodRatings) ChangeRating(food string, newRating int) {
	cuisine := this.foodToCuisine[food]
	this.foodToRating[food] = newRating
	heap.Push(this.cuisineToFoods[cuisine], foodItem{food: food, rating: newRating})
}

func (this *FoodRatings) HighestRated(cuisine string) string {
	h := this.cuisineToFoods[cuisine]
	for h.Len() > 0 {
		top := (*h)[0]
		if this.foodToRating[top.food] == top.rating {
			return top.food
		}
		heap.Pop(h)
	}
	return ""
}
```

### Rust

> 源码：[2353 Design a Food Rating System.rs](./2353%20Design%20a%20Food%20Rating%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/design-a-food-rating-system/description/

use std::cmp::Reverse;
use std::collections::HashMap;
use std::collections::hash_map::Entry;
use std::convert;

fn encode_name(name: &str) -> u64 {
    let mut result = 0;
    let mut offset = 64;

    for c in name.bytes() {
        offset -= 5;
        result |= u64::from(c & 0b_11111) << offset;
    }

    result
}

fn decode_name(mut name: u64, buffer: String) -> String {
    let mut result = buffer.into_bytes();

    result.clear();

    loop {
        result.push((name >> 59) as u8 | 0b_0110_0000);

        name <<= 5;

        if name == 0 {
            break;
        }
    }

    String::from_utf8(result).unwrap()
}

fn get_stat(stats: &[(u32, u64, u16)], index: u16) -> (u32, Reverse<u64>) {
    let (rating, food_name, _) = stats[usize::from(index)];

    (rating, Reverse(food_name))
}

fn heap_sift_down(
    heap: &mut [u16],
    stats: &mut [(u32, u64, u16)],
    stat_index: usize,
    rating: u32,
    food_name: u64,
    mut heap_index: usize,
) {
    let stat = (rating, Reverse(food_name));

    loop {
        let left_child_heap_index = heap_index * 2 + 1;

        if let Some(&left_child_stat_index) = heap.get(left_child_heap_index) {
            let right_child_heap_index = left_child_heap_index + 1;

            let child_heap_index = if let Some(&right_child_stat_index) = heap.get(right_child_heap_index) {
                if get_stat(stats, right_child_stat_index) > get_stat(stats, left_child_stat_index) {
                    right_child_heap_index
                } else {
                    left_child_heap_index
                }
            } else {
                left_child_heap_index
            };

            let child_stat_index = heap[child_heap_index];

            if get_stat(stats, child_stat_index) > stat {
                heap[heap_index] = child_stat_index;
                stats[usize::from(child_stat_index)].2 = heap_index as _;
                heap_index = child_heap_index;
            } else {
                break;
            }
        } else {
            break;
        }
    }

    heap[heap_index] = stat_index as _;
    stats[stat_index].2 = heap_index as _;
}

fn heap_sift_up(
    heap: &mut [u16],
    stats: &mut [(u32, u64, u16)],
    stat_index: usize,
    rating: u32,
    food_name: u64,
    mut heap_index: usize,
) {
    let stat = (rating, Reverse(food_name));

    loop {
        let parent_heap_index = heap_index.wrapping_sub(1) / 2;

        if let Some(&parent_stat_index) = heap.get(parent_heap_index) {
            let parent_stat = get_stat(stats, parent_stat_index);

            if stat > parent_stat {
                heap[heap_index] = parent_stat_index;
                stats[usize::from(parent_stat_index)].2 = heap_index as _;
                heap_index = parent_heap_index;
            } else {
                break;
            }
        } else {
            break;
        }
    }

    heap[heap_index] = stat_index as _;
    stats[stat_index].2 = heap_index as _;
}

fn heap_build(heap: &mut Box<[u16]>, stats: &mut [(u32, u64, u16)]) {
    let n = stats.len();

    *heap = (0..n as _).collect();

    for i in (0..n / 2).rev() {
        let (rating, food_name, heap_index) = stats[i];

        heap_sift_down(heap, stats, i, rating, food_name, usize::from(heap_index));
    }
}

fn heap_update(heap: &mut [u16], stats: &mut [(u32, u64, u16)], stat_index: u16, rating: u32) {
    let stat_index = usize::from(stat_index);
    let stat = &mut stats[stat_index];

    if rating != stat.0 {
        let (old_rating, food_name, heap_index) = *stat;
        let heap_index = usize::from(heap_index);

        stat.0 = rating;

        if rating < old_rating {
            heap_sift_down(heap, stats, stat_index, rating, food_name, heap_index);
        } else {
            heap_sift_up(heap, stats, stat_index, rating, food_name, heap_index);
        }
    }
}

struct Ratings {
    heap: Box<[u16]>,
    stats: Vec<(u32, u64, u16)>,
}

pub struct FoodRatings {
    food_to_cuisine: HashMap<u64, (u64, u16)>,
    cuisine_ratings: HashMap<u64, Ratings>,
}

impl FoodRatings {
    fn new(foods: Vec<String>, cuisines: Vec<String>, ratings: Vec<i32>) -> Self {
        let mut food_to_cuisine = HashMap::new();
        let mut cuisine_ratings = HashMap::<_, Ratings>::new();

        foods
            .into_iter()
            .zip(cuisines)
            .zip(ratings)
            .for_each(|((food, cuisine), rating)| {
                let food = encode_name(&convert::identity(food));
                let cuisine = encode_name(&convert::identity(cuisine));

                let stat_index = match cuisine_ratings.entry(cuisine) {
                    Entry::Occupied(occupied_entry) => {
                        let stats = &mut occupied_entry.into_mut().stats;
                        let stat_index = stats.len() as _;

                        stats.push((rating.cast_unsigned(), food, stat_index));

                        stat_index
                    }
                    Entry::Vacant(vacant_entry) => {
                        vacant_entry.insert(Ratings {
                            heap: Box::new([]),
                            stats: vec![(rating.cast_unsigned(), food, 0)],
                        });

                        0
                    }
                };

                food_to_cuisine.insert(food, (cuisine, stat_index));
            });

        for ratings in cuisine_ratings.values_mut() {
            heap_build(&mut ratings.heap, &mut ratings.stats);
        }

        Self {
            food_to_cuisine,
            cuisine_ratings,
        }
    }

    fn change_rating(&mut self, food: String, new_rating: i32) {
        let food = encode_name(&convert::identity(food));
        let new_rating = new_rating.cast_unsigned();
        let (cuisine, stat_index) = self.food_to_cuisine[&food];
        let ratings = self.cuisine_ratings.get_mut(&cuisine).unwrap();

        heap_update(&mut ratings.heap, &mut ratings.stats, stat_index, new_rating);
    }

    fn highest_rated(&self, cuisine: String) -> String {
        let encoded_cuisine = encode_name(&cuisine);
        let ratings = &self.cuisine_ratings[&encoded_cuisine];
        let stat_index = ratings.heap[0];
        let food_name = ratings.stats[usize::from(stat_index)].1;

        decode_name(food_name, cuisine)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2353](https://leetcode.cn/problems/design-a-food-rating-system/description/) · [LeetCode #2353](https://leetcode.com/problems/design-a-food-rating-system/description/)。
