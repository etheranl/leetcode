# [2115. 从给定原材料中找到所有可以做出的菜 (Find All Possible Recipes from Given Supplies)](https://leetcode.cn/problems/find-all-possible-recipes-from-given-supplies/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`数组`、`哈希表`、`字符串`、`有向无环图`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-possible-recipes-from-given-supplies/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/description/) | 源码：[JavaScript](./2115%20Find%20All%20Possible%20Recipes%20from%20Given%20Supplies.js) · [Go](./2115%20Find%20All%20Possible%20Recipes%20from%20Given%20Supplies.go) · [Rust](./2115%20Find%20All%20Possible%20Recipes%20from%20Given%20Supplies.rs)

## 题目描述

<p>你有 <code>n</code>&nbsp;道不同菜的信息。给你一个字符串数组&nbsp;<code>recipes</code>&nbsp;和一个二维字符串数组&nbsp;<code>ingredients</code>&nbsp;。第&nbsp;<code>i</code>&nbsp;道菜的名字为&nbsp;<code>recipes[i]</code>&nbsp;，如果你有它&nbsp;<strong>所有</strong>&nbsp;的原材料&nbsp;<code>ingredients[i]</code>&nbsp;，那么你可以&nbsp;<strong>做出</strong>&nbsp;这道菜。一份食谱也可以是 <strong>其它</strong>&nbsp;食谱的原料，也就是说&nbsp;<code>ingredients[i]</code>&nbsp;可能包含&nbsp;<code>recipes</code>&nbsp;中另一个字符串。</p>

<p>同时给你一个字符串数组&nbsp;<code>supplies</code>&nbsp;，它包含你初始时拥有的所有原材料，每一种原材料你都有无限多。</p>

<p>请你返回你可以做出的所有菜。你可以以 <strong>任意顺序</strong>&nbsp;返回它们。</p>

<p>注意两道菜在它们的原材料中可能互相包含。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>recipes = ["bread"], ingredients = [["yeast","flour"]], supplies = ["yeast","flour","corn"]
<b>输出：</b>["bread"]
<strong>解释：</strong>
我们可以做出 "bread" ，因为我们有原材料 "yeast" 和 "flour" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>recipes = ["bread","sandwich"], ingredients = [["yeast","flour"],["bread","meat"]], supplies = ["yeast","flour","meat"]
<b>输出：</b>["bread","sandwich"]
<strong>解释：</strong>
我们可以做出 "bread" ，因为我们有原材料 "yeast" 和 "flour" 。
我们可以做出 "sandwich" ，因为我们有原材料 "meat" 且可以做出原材料 "bread" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>recipes = ["bread","sandwich","burger"], ingredients = [["yeast","flour"],["bread","meat"],["sandwich","meat","bread"]], supplies = ["yeast","flour","meat"]
<b>输出：</b>["bread","sandwich","burger"]
<strong>解释：</strong>
我们可以做出 "bread" ，因为我们有原材料 "yeast" 和 "flour" 。
我们可以做出 "sandwich" ，因为我们有原材料 "meat" 且可以做出原材料 "bread" 。
我们可以做出 "burger" ，因为我们有原材料 "meat" 且可以做出原材料 "bread" 和 "sandwich" 。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<b>输入：</b>recipes = ["bread"], ingredients = [["yeast","flour"]], supplies = ["yeast"]
<b>输出：</b>[]
<strong>解释：</strong>
我们没法做出任何菜，因为我们只有原材料 "yeast" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == recipes.length == ingredients.length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= ingredients[i].length, supplies.length &lt;= 100</code></li>
	<li><code>1 &lt;= recipes[i].length, ingredients[i][j].length, supplies[k].length &lt;= 10</code></li>
	<li><code>recipes[i], ingredients[i][j]</code>&nbsp;和&nbsp;<code>supplies[k]</code>&nbsp;只包含小写英文字母。</li>
	<li>所有&nbsp;<code>recipes</code> 和&nbsp;<code>supplies</code>&nbsp;中的值互不相同。</li>
	<li><code>ingredients[i]</code>&nbsp;中的字符串互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：拓扑排序

> **思考**
>
> 一道菜能否做成取决于其原料是否都能从初始供应或已做成的菜中获得，依赖关系构成有向图。若对每道菜反复检查原料，可能因相互等待而重复扫描，也难以处理链式解锁。
>
> 将原料指向依赖它的菜，入度为该菜所需原料种数。初始供应相当于入度为零的起点，拓扑序中入度降为零的菜即可做成，并可作为新的供应继续解锁。
>
> 为此建图后把 $\textit{supplies}$ 当作队列做拓扑排序，入度归零的菜加入答案。

首先，我们可以将每道菜看成一个节点，每个节点的入度表示其所需的原材料数量。我们可以通过拓扑排序的方式，找到所有可以做出的菜。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A recipe is cookable once every ingredient is available from the initial supplies or from already cooked recipes, which is a directed dependency graph. Rechecking ingredients per recipe repeats work and mishandles chains.
>
> Point each ingredient to recipes that need it, with in-degree equal to the number of ingredients. Supplies are the sources; a recipe whose in-degree falls to zero can be cooked and used to unlock others.
>
> We build that graph and run Kahn’s algorithm from $\textit{supplies}$, appending a recipe when its in-degree hits zero.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 recipes、ingredients 与 supplies"]) --> A["建原料 → 菜有向图, 记录每道菜所需原料数作入度"]
    A --> B["将初始 supplies 全部入队 queue"]
    B --> C{"队列是否为空?"}
    C -->|"是"| Z(["返回可做出的菜列表 result"])
    C -->|"否"| D["出队原料 u, 遍历依赖 u 的菜品 v 并令入度减 1"]
    D --> E{"v 的入度是否归零?"}
    E -->|"是"| F["将 v 加入 result 并作为新原料入队"]
    E -->|"否"| C
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2115 Find All Possible Recipes from Given Supplies.js](./2115%20Find%20All%20Possible%20Recipes%20from%20Given%20Supplies.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/description/
 */

/**
 * @param {string[]} recipes
 * @param {string[][]} ingredients
 * @param {string[]} supplies
 * @return {string[]}
 */
var findAllRecipes = function(recipes, ingredients, supplies) {
  const available = new Set(supplies);
  const recipeGraph = new Map();
  const inDegree = new Map();
  const queue = [];
  const result = [];

  recipes.forEach((recipe, index) => {
    inDegree.set(recipe, ingredients[index].length);
    ingredients[index].forEach(ing => {
      if (!recipeGraph.has(ing)) recipeGraph.set(ing, []);
      recipeGraph.get(ing).push(recipe);
    });
  });

  available.forEach(supply => {
    if (recipeGraph.has(supply)) {
      recipeGraph.get(supply).forEach(recipe => {
        const count = inDegree.get(recipe) - 1;
        inDegree.set(recipe, count);
        if (count === 0) queue.push(recipe);
      });
    }
  });

  while (queue.length) {
    const currentRecipe = queue.shift();
    result.push(currentRecipe);
    if (recipeGraph.has(currentRecipe)) {
      recipeGraph.get(currentRecipe).forEach(nextRecipe => {
        const count = inDegree.get(nextRecipe) - 1;
        inDegree.set(nextRecipe, count);
        if (count === 0) queue.push(nextRecipe);
      });
    }
  }

  return result;
};
```

### Go

> 源码：[2115 Find All Possible Recipes from Given Supplies.go](./2115%20Find%20All%20Possible%20Recipes%20from%20Given%20Supplies.go)

```go
// @desc see:https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/description/

func findAllRecipes(recipes []string, ingredients [][]string, supplies []string) []string {
	g := map[string][]string{}
	indeg := map[string]int{}
	for i, a := range recipes {
		for _, b := range ingredients[i] {
			g[b] = append(g[b], a)
		}
		indeg[a] = len(ingredients[i])
	}
	q := []string{}
	for _, s := range supplies {
		q = append(q, s)
	}
	ans := []string{}
	for len(q) > 0 {
		for n := len(q); n > 0; n-- {
			i := q[0]
			q = q[1:]
			for _, j := range g[i] {
				indeg[j]--
				if indeg[j] == 0 {
					ans = append(ans, j)
					q = append(q, j)
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2115 Find All Possible Recipes from Given Supplies.rs](./2115%20Find%20All%20Possible%20Recipes%20from%20Given%20Supplies.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/description/

use std::collections::hash_map::Entry;
use std::collections::{HashMap, VecDeque};
use std::{iter, mem};

impl Solution {
    fn intern<'a>(word_to_id: &mut HashMap<&'a str, u16>, word: &'a str) -> u16 {
        let candidate = word_to_id.len() as _;

        match word_to_id.entry(word) {
            Entry::Occupied(entry) => *entry.get(),
            Entry::Vacant(entry) => {
                entry.insert(candidate);

                candidate
            }
        }
    }

    pub fn find_all_recipes(recipes: Vec<String>, ingredients: Vec<Vec<String>>, supplies: Vec<String>) -> Vec<String> {
        let mut word_to_id = (0..).zip(&recipes).map(|(id, recipe)| (recipe.as_str(), id)).collect();

        let mut in_degrees = ingredients
            .iter()
            .map(|ingredients| ingredients.len() as u8)
            .collect::<Box<_>>();

        let mut graph = Vec::<Vec<u16>>::new();

        for (recipe, ingredients) in (0..).zip(&ingredients) {
            for ingredient in ingredients {
                let ingredient = usize::from(Self::intern(&mut word_to_id, ingredient));

                if let Some(nexts) = graph.get_mut(ingredient) {
                    nexts.push(recipe);
                } else {
                    let extra = ingredient - graph.len();

                    graph.extend(iter::repeat_with(Vec::new).take(extra));
                    graph.push(vec![recipe]);
                }
            }
        }

        let mut result = Vec::new();

        let mut queue = supplies
            .iter()
            .filter_map(|supply| word_to_id.get(supply.as_str()).copied())
            .collect::<VecDeque<_>>();

        drop(word_to_id);

        let mut recipes = recipes;

        while !queue.is_empty() {
            for _ in 0..queue.len() {
                let ingredient = usize::from(queue.pop_front().unwrap());

                for &recipe in &graph[ingredient] {
                    let recipe = usize::from(recipe);
                    let in_degree = &mut in_degrees[recipe];

                    if *in_degree == 1 {
                        result.push(mem::take(&mut recipes[recipe]));
                        queue.push_back(recipe as _);
                    } else {
                        *in_degree -= 1;
                    }
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2115](https://leetcode.cn/problems/find-all-possible-recipes-from-given-supplies/description/) · [LeetCode #2115](https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/description/)。
