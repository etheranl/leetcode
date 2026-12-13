# [1912. 设计电影租借系统 (Design Movie Rental System)](https://leetcode.cn/problems/design-movie-rental-system/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/design-movie-rental-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-movie-rental-system/description/) | 源码：[JavaScript](./1912%20Design%20Movie%20Rental%20System.js) · [Go](./1912%20Design%20Movie%20Rental%20System.go) · [Rust](./1912%20Design%20Movie%20Rental%20System.rs)

## 题目描述

<p>你有一个电影租借公司和 <code>n</code> 个电影商店。你想要实现一个电影租借系统，它支持查询、预订和返还电影的操作。同时系统还能生成一份当前被借出电影的报告。</p>

<p>所有电影用二维整数数组 <code>entries</code> 表示，其中 <code>entries[i] = [shop<sub>i</sub>, movie<sub>i</sub>, price<sub>i</sub>]</code> 表示商店 <code>shop<sub>i</sub></code> 有一份电影 <code>movie<sub>i</sub></code> 的拷贝，租借价格为 <code>price<sub>i</sub></code> 。每个商店有 <strong>至多一份</strong> 编号为 <code>movie<sub>i</sub></code> 的电影拷贝。</p>

<p>系统需要支持以下操作：</p>

<ul>
	<li><strong>Search：</strong>找到拥有指定电影且 <strong>未借出</strong> 的商店中 <strong>最便宜的 5 个</strong> 。商店需要按照 <strong>价格</strong> 升序排序，如果价格相同，则 <code>shop<sub>i</sub></code> <strong>较小</strong> 的商店排在前面。如果查询结果少于 5 个商店，则将它们全部返回。如果查询结果没有任何商店，则返回空列表。</li>
	<li><strong>Rent：</strong>从指定商店借出指定电影，题目保证指定电影在指定商店 <strong>未借出</strong> 。</li>
	<li><strong>Drop：</strong>在指定商店返还 <strong>之前已借出</strong> 的指定电影。</li>
	<li><strong>Report：</strong>返回 <strong>最便宜的 5 部已借出电影</strong> （可能有重复的电影 ID），将结果用二维列表 <code>res</code> 返回，其中 <code>res[j] = [shop<sub>j</sub>, movie<sub>j</sub>]</code> 表示第 <code>j</code> 便宜的已借出电影是从商店 <code>shop<sub>j</sub></code> 借出的电影 <code>movie<sub>j</sub></code> 。<code>res</code> 中的电影需要按 <strong>价格</strong> 升序排序；如果价格相同，则<strong> </strong><code>shop<sub>j</sub></code> <strong>较小</strong> 的排在前面；如果仍然相同，则 <code>movie<sub>j</sub></code> <strong>较小 </strong>的排在前面。如果当前借出的电影小于 5 部，则将它们全部返回。如果当前没有借出电影，则返回一个空的列表。</li>
</ul>

<p>请你实现 <code>MovieRentingSystem</code> 类：</p>

<ul>
	<li><code>MovieRentingSystem(int n, int[][] entries)</code> 将 <code>MovieRentingSystem</code> 对象用 <code>n</code> 个商店和 <code>entries</code> 表示的电影列表初始化。</li>
	<li><code>List&lt;Integer&gt; search(int movie)</code> 如上所述，返回 <strong>未借出</strong> 指定 <code>movie</code> 的商店列表。</li>
	<li><code>void rent(int shop, int movie)</code> 从指定商店 <code>shop</code> 借出指定电影 <code>movie</code> 。</li>
	<li><code>void drop(int shop, int movie)</code> 在指定商店 <code>shop</code> 返还之前借出的电影 <code>movie</code> 。</li>
	<li><code>List&lt;List&lt;Integer&gt;&gt; report()</code> 如上所述，返回最便宜的 <strong>已借出</strong> 电影列表。</li>
</ul>

<p><strong>注意：</strong>测试数据保证 <code>rent</code> 操作中指定商店拥有 <strong>未借出 </strong>的指定电影，且 <code>drop</code> 操作指定的商店 <strong>之前已借出</strong> 指定电影。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["MovieRentingSystem", "search", "rent", "rent", "report", "drop", "search"]
[[3, [[0, 1, 5], [0, 2, 6], [0, 3, 7], [1, 1, 4], [1, 2, 7], [2, 1, 5]]], [1], [0, 1], [1, 2], [], [1, 2], [2]]
<strong>输出：</strong>
[null, [1, 0, 2], null, null, [[0, 1], [1, 2]], null, [0, 1]]

<strong>解释：</strong>
MovieRentingSystem movieRentingSystem = new MovieRentingSystem(3, [[0, 1, 5], [0, 2, 6], [0, 3, 7], [1, 1, 4], [1, 2, 7], [2, 1, 5]]);
movieRentingSystem.search(1);  // 返回 [1, 0, 2] ，商店 1，0 和 2 有未借出的 ID 为 1 的电影。商店 1 最便宜，商店 0 和 2 价格相同，所以按商店编号排序。
movieRentingSystem.rent(0, 1); // 从商店 0 借出电影 1 。现在商店 0 未借出电影编号为 [2,3] 。
movieRentingSystem.rent(1, 2); // 从商店 1 借出电影 2 。现在商店 1 未借出的电影编号为 [1] 。
movieRentingSystem.report();   // 返回 [[0, 1], [1, 2]] 。商店 0 借出的电影 1 最便宜，然后是商店 1 借出的电影 2 。
movieRentingSystem.drop(1, 2); // 在商店 1 返还电影 2 。现在商店 1 未借出的电影编号为 [1,2] 。
movieRentingSystem.search(2);  // 返回 [0, 1] 。商店 0 和 1 有未借出的 ID 为 2 的电影。商店 0 最便宜，然后是商店 1 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 3 * 10<sup>5</sup></code></li>
	<li><code>1 <= entries.length <= 10<sup>5</sup></code></li>
	<li><code>0 <= shop<sub>i</sub> < n</code></li>
	<li><code>1 <= movie<sub>i</sub>, price<sub>i</sub> <= 10<sup>4</sup></code></li>
	<li>每个商店 <strong>至多</strong> 有一份电影 <code>movie<sub>i</sub></code> 的拷贝。</li>
	<li><code>search</code>，<code>rent</code>，<code>drop</code> 和 <code>report</code> 的调用 <strong>总共</strong> 不超过 <code>10<sup>5</sup></code> 次。</li>
</ul>

## 解题思路（中文）

### 方法一：有序集合

> **思考**
>
> $\textit{search}$ 与 $\textit{report}$ 都要按价格、店铺、影片的字典序取前五，且租还会频繁改集合。每次全表排序在 $n,m$ 达 $10^5$ 时不可行。
>
> 未租出影片按 $\textit{movie}$ 分桶，桶内以 $(\textit{price},\textit{shop})$ 有序；已租出影片放在全局有序集 $(\textit{price},\textit{shop},\textit{movie})$。价格另用哈希记下，以便 $O(1)$ 取到排序键。
>
> 租出即从对应桶删除并插入全局集，归还则反向操作。前五元素可直接切片，单次更新为对数时间。

我们定义一个有序集合 $\textit{available}$，其中 $\textit{available}[\textit{movie}]$ 存储所有未借出的电影 $\textit{movie}$ 的商店列表，列表中的元素为 $(\textit{price}, \textit{shop})$，并按照 $\textit{price}$ 升序排序，如果 $\textit{price}$ 相同，则按照 $\textit{shop}$ 升序排序。

另外定义一个哈希表 $\textit{price\_map}$，其中 $\textit{price\_map}[f(\textit{shop}, \textit{movie})]$ 存储商店 $\textit{shop}$ 中电影 $\textit{movie}$ 的租借价格。

我们还定义一个有序集合 $\textit{rented}$，其中存储所有已借出的电影，元素为 $(\textit{price}, \textit{shop}, \textit{movie})$，并按照 $\textit{price}$ 升序排序，如果 $\textit{price}$ 相同，则按照 $\textit{shop}$ 升序排序，如果 $\textit{shop}$ 也相同，则按照 $\textit{movie}$ 升序排序。

对于 $\textit{MovieRentingSystem}(n, \textit{entries})$ 操作，我们遍历 $\textit{entries}$，将每个商店的电影信息加入到 $\textit{available}$ 和 $\textit{price\_map}$ 中。时间复杂度为 $O(m \log m)$，其中 $m$ 是 $\textit{entries}$ 的长度。

对于 $\textit{search}(\textit{movie})$ 操作，我们返回 $\textit{available}[\textit{movie}]$ 中前 5 个商店的编号。时间复杂度为 $O(1)$。

对于 $\textit{rent}(\textit{shop}, \textit{movie})$ 操作，我们从 $\textit{available}[\textit{movie}]$ 中移除 $(\textit{price}, \textit{shop})$，并将 $(\textit{price}, \textit{shop}, \textit{movie})$ 加入到 $\textit{rented}$ 中。时间复杂度为 $O(\log m)$。

对于 $\textit{drop}(\textit{shop}, \textit{movie})$ 操作，我们从 $\textit{rented}$ 中移除 $(\textit{price}, \textit{shop}, \textit{movie})$，并将 $(\textit{price}, \textit{shop})$ 加入到 $\textit{available}[\textit{movie}]$ 中。时间复杂度为 $O(\log m)$。

对于 $\textit{report}()$ 操作，我们返回 $\textit{rented}$ 中前 5 个已借出电影的商店编号和电影编号。时间复杂度为 $O(1)$。

空间复杂度 $O(m)$。其中 $m$ 是 $\textit{entries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Ordered Set

> **Thinking**
>
> Both $\textit{search}$ and $\textit{report}$ need the first five tuples in a fixed order while rent/drop mutate the sets. Sorting from scratch under $n,m\le 10^5$ is too slow.
>
> Unrented copies of each movie live in a sorted list of $(\textit{price},\textit{shop})$; all rented copies live in one sorted list of $(\textit{price},\textit{shop},\textit{movie})$. A hash map stores prices for $O(1)$ key lookup.
>
> Rent moves an entry from the movie bucket to the rented list; drop does the reverse. The first five rows are a slice, and each update is logarithmic.

We define an ordered set $\textit{available}$, where $\textit{available}[\textit{movie}]$ stores a list of all shops that have not rented out the movie $\textit{movie}$. Each element in the list is $(\textit{price}, \textit{shop})$, sorted in ascending order by $\textit{price}$, and if prices are equal, by $\textit{shop}$ in ascending order.

Additionally, we define a hash map $\textit{price\_map}$, where $\textit{price\_map}[f(\textit{shop}, \textit{movie})]$ stores the rental price of movie $\textit{movie}$ in shop $\textit{shop}$.

We also define an ordered set $\textit{rented}$, which stores all rented movies as $(\textit{price}, \textit{shop}, \textit{movie})$, sorted in ascending order by $\textit{price}$, then by $\textit{shop}$, and if both are equal, by $\textit{movie}$.

For the $\textit{MovieRentingSystem}(n, \textit{entries})$ operation, we iterate through $\textit{entries}$ and add each shop's movie information to both $\textit{available}$ and $\textit{price\_map}$. The time complexity is $O(m \log m)$, where $m$ is the length of $\textit{entries}$.

For the $\textit{search}(\textit{movie})$ operation, we return the shop IDs of the first 5 shops in $\textit{available}[\textit{movie}]$. The time complexity is $O(1)$.

For the $\textit{rent}(\textit{shop}, \textit{movie})$ operation, we remove $(\textit{price}, \textit{shop})$ from $\textit{available}[\textit{movie}]$ and add $(\textit{price}, \textit{shop}, \textit{movie})$ to $\textit{rented}$. The time complexity is $O(\log m)$.

For the $\textit{drop}(\textit{shop}, \textit{movie})$ operation, we remove $(\textit{price}, \textit{shop}, \textit{movie})$ from $\textit{rented}$ and add $(\textit{price}, \textit{shop})$ back to $\textit{available}[\textit{movie}]$. The time complexity is $O(\log m)$.

For the $\textit{report}()$ operation, we return the shop and movie IDs of the first 5 rented movies in $\textit{rented}$. The time complexity is $O(1)$.

The space complexity is $O(m)$, where $m$ is the length of $\textit{entries}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化电影租借系统 entries"]) --> A["按 movie 分桶维护未租有序集 (price, shop)，哈希记价格"]
    A --> B["全局维护已租有序集 rented (price, shop, movie)"]
    B --> C{"接收操作指令?"}
    C -->|"search"| D["取 movie 对应未租集合前 5 个 shop"]
    C -->|"rent/drop"| E["查价格并在未租桶与 rented 集合间迁移记录"]
    C -->|"report"| F["取 rented 集合前 5 个 (shop, movie)"]
    D --> Z(["返回查询结果或继续等待指令"])
    E --> Z
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1912 Design Movie Rental System.js](./1912%20Design%20Movie%20Rental%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-movie-rental-system/description/
 */

/**
 * @param {number} n
 * @param {number[][]} entries
 */
var MovieRentingSystem = function(n, entries) {
  this.shopMovies = new Map();
  this.movieShops = new Map();
  this.rented = new _PQ((a, b) => {
    if (a[2] !== b[2]) return a[2] - b[2];
    if (a[0] !== b[0]) return a[0] - b[0];
    return a[1] - b[1];
  });
  this.rentedLookup = new Map();

  for (const [shop, movie, price] of entries) {
    if (!this.shopMovies.has(shop)) {
      this.shopMovies.set(shop, new Map());
    }
    this.shopMovies.get(shop).set(movie, price);

    if (!this.movieShops.has(movie)) {
      this.movieShops.set(movie, new _PQ((a, b) => {
        if (a[1] !== b[1]) return a[1] - b[1];
        return a[0] - b[0];
      }));
    }
    this.movieShops.get(movie).enqueue([shop, price]);
  }
};

/**
 * @param {number} movie
 * @return {number[]}
 */
MovieRentingSystem.prototype.search = function(movie) {
  if (!this.movieShops.has(movie)) return [];

  const queue = this.movieShops.get(movie);
  const result = [];
  const seen = new Set();

  while (!queue.isEmpty() && result.length < 5) {
    const [shop, price] = queue.dequeue();
    if (this.shopMovies.get(shop)?.has(movie) && !seen.has(shop)) {
      result.push(shop);
      seen.add(shop);
    }
  }

  for (const shop of result) {
    queue.enqueue([shop, this.shopMovies.get(shop).get(movie)]);
  }

  return result;
};

/**
 * @param {number} shop
 * @param {number} movie
 * @return {void}
 */
MovieRentingSystem.prototype.rent = function(shop, movie) {
  const price = this.shopMovies.get(shop).get(movie);
  this.shopMovies.get(shop).delete(movie);
  this.rented.enqueue([shop, movie, price]);
  this.rentedLookup.set(`${shop}:${movie}`, price);
};

/**
 * @param {number} shop
 * @param {number} movie
 * @return {void}
 */
MovieRentingSystem.prototype.drop = function(shop, movie) {
  const price = this.rentedLookup.get(`${shop}:${movie}`);
  this.rentedLookup.delete(`${shop}:${movie}`);
  if (!this.shopMovies.get(shop).has(movie)) {
    this.shopMovies.get(shop).set(movie, price);
    this.movieShops.get(movie).enqueue([shop, price]);
  }
};

/**
 * @return {number[][]}
 */
MovieRentingSystem.prototype.report = function() {
  const result = [];
  const seen = new Set();

  while (!this.rented.isEmpty() && result.length < 5) {
    const [shop, movie, price] = this.rented.dequeue();
    const key = `${shop}:${movie}`;
    if (this.rentedLookup.has(key) && !seen.has(key)) {
      result.push([shop, movie]);
      seen.add(key);
    }
  }

  for (const [shop, movie] of result) {
    const price = this.rentedLookup.get(`${shop}:${movie}`);
    this.rented.enqueue([shop, movie, price]);
  }

  return result;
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

> 源码：[1912 Design Movie Rental System.go](./1912%20Design%20Movie%20Rental%20System.go)

```go
// @desc see:https://leetcode.com/problems/design-movie-rental-system/description/

type MovieRentingSystem struct {
	available map[int]*treeset.Set // movie -> (price, shop)
	priceMap  map[int64]int
	rented    *treeset.Set // (price, shop, movie)
}

func Constructor(n int, entries [][]int) MovieRentingSystem {
	// comparator for (price, shop)
	cmpAvail := func(a, b any) int {
		x := a.([2]int)
		y := b.([2]int)
		if x[0] != y[0] {
			return x[0] - y[0]
		}
		return x[1] - y[1]
	}
	// comparator for (price, shop, movie)
	cmpRented := func(a, b any) int {
		x := a.([3]int)
		y := b.([3]int)
		if x[0] != y[0] {
			return x[0] - y[0]
		}
		if x[1] != y[1] {
			return x[1] - y[1]
		}
		return x[2] - y[2]
	}

	mrs := MovieRentingSystem{
		available: make(map[int]*treeset.Set),
		priceMap:  make(map[int64]int),
		rented:    treeset.NewWith(cmpRented),
	}

	for _, e := range entries {
		shop, movie, price := e[0], e[1], e[2]
		if _, ok := mrs.available[movie]; !ok {
			mrs.available[movie] = treeset.NewWith(cmpAvail)
		}
		mrs.available[movie].Add([2]int{price, shop})
		mrs.priceMap[f(shop, movie)] = price
	}

	return mrs
}

func (this *MovieRentingSystem) Search(movie int) []int {
	res := []int{}
	if _, ok := this.available[movie]; !ok {
		return res
	}
	it := this.available[movie].Iterator()
	it.Begin()
	cnt := 0
	for it.Next() && cnt < 5 {
		pair := it.Value().([2]int)
		res = append(res, pair[1])
		cnt++
	}
	return res
}

func (this *MovieRentingSystem) Rent(shop int, movie int) {
	price := this.priceMap[f(shop, movie)]
	this.available[movie].Remove([2]int{price, shop})
	this.rented.Add([3]int{price, shop, movie})
}

func (this *MovieRentingSystem) Drop(shop int, movie int) {
	price := this.priceMap[f(shop, movie)]
	this.rented.Remove([3]int{price, shop, movie})
	this.available[movie].Add([2]int{price, shop})
}

func (this *MovieRentingSystem) Report() [][]int {
	res := [][]int{}
	it := this.rented.Iterator()
	it.Begin()
	cnt := 0
	for it.Next() && cnt < 5 {
		t := it.Value().([3]int)
		res = append(res, []int{t[1], t[2]})
		cnt++
	}
	return res
}

func f(shop, movie int) int64 {
	return (int64(shop) << 30) | int64(movie)
}

/**
 * Your MovieRentingSystem object will be instantiated and called as such:
 * obj := Constructor(n, entries);
 * param_1 := obj.Search(movie);
 * obj.Rent(shop,movie);
 * obj.Drop(shop,movie);
 * param_4 := obj.Report();
 */
```

### Rust

> 源码：[1912 Design Movie Rental System.rs](./1912%20Design%20Movie%20Rental%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/design-movie-rental-system/description/

use std::collections::hash_map::Entry;
use std::collections::{BTreeSet, HashMap};

struct MovieState {
    unrented: BTreeSet<(u32, u32)>,
    prices: HashMap<u32, u32>,
}

pub struct MovieRentingSystem {
    unrented: HashMap<u32, MovieState>,
    rented: BTreeSet<(u32, u32, u32)>,
}

impl MovieRentingSystem {
    fn new(n: i32, entries: Vec<Vec<i32>>) -> Self {
        let _ = n;
        let mut unrented = HashMap::<u32, MovieState>::new();

        for entry in entries {
            let [shop, movie, price] = <[_; 3]>::map(entry.try_into().ok().unwrap(), i32::cast_unsigned);

            match unrented.entry(movie) {
                Entry::Occupied(entry) => {
                    let state = entry.into_mut();

                    state.unrented.insert((price, shop));
                    state.prices.insert(shop, price);
                }
                Entry::Vacant(entry) => {
                    entry.insert(MovieState {
                        unrented: BTreeSet::from([(price, shop)]),
                        prices: HashMap::from([(shop, price)]),
                    });
                }
            }
        }

        Self {
            unrented,
            rented: BTreeSet::new(),
        }
    }

    fn search(&self, movie: i32) -> Vec<i32> {
        let mut result = Vec::new();

        if let Some(state) = self.unrented.get(&movie.cast_unsigned()) {
            result.extend(state.unrented.iter().take(5).map(|&(_, shop)| shop as i32));
        }

        result
    }

    fn rent(&mut self, shop: i32, movie: i32) {
        let (shop, movie) = (shop.cast_unsigned(), movie.cast_unsigned());
        let state = self.unrented.get_mut(&movie).unwrap();
        let price = state.prices[&shop];

        state.unrented.remove(&(price, shop));
        self.rented.insert((price, shop, movie));
    }

    fn drop(&mut self, shop: i32, movie: i32) {
        let (shop, movie) = (shop.cast_unsigned(), movie.cast_unsigned());
        let state = self.unrented.get_mut(&movie).unwrap();
        let price = state.prices[&shop];

        state.unrented.insert((price, shop));
        self.rented.remove(&(price, shop, movie));
    }

    fn report(&self) -> Vec<Vec<i32>> {
        self.rented
            .iter()
            .take(5)
            .map(|&(_, shop, movie)| vec![shop as _, movie as _])
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1912](https://leetcode.cn/problems/design-movie-rental-system/description/) · [LeetCode #1912](https://leetcode.com/problems/design-movie-rental-system/description/)。
