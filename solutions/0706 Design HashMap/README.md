# [706. 设计哈希映射 (Design HashMap)](https://leetcode.cn/problems/design-hashmap/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`链表`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/design-hashmap/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-hashmap/description/) | 源码：[JavaScript](./706%20Design%20HashMap.js) · [Go](./706%20Design%20HashMap.go) · [Rust](./706%20Design%20HashMap.rs)

## 题目描述

<p>不使用任何内建的哈希表库设计一个哈希映射（HashMap）。</p>

<p>实现 <code>MyHashMap</code> 类：</p>

<ul>
	<li><code>MyHashMap()</code> 用空映射初始化对象</li>
	<li><code>void put(int key, int value)</code> 向 HashMap 插入一个键值对 <code>(key, value)</code> 。如果 <code>key</code> 已经存在于映射中，则更新其对应的值 <code>value</code> 。</li>
	<li><code>int get(int key)</code> 返回特定的 <code>key</code> 所映射的 <code>value</code> ；如果映射中不包含 <code>key</code> 的映射，返回 <code>-1</code> 。</li>
	<li><code>void remove(key)</code> 如果映射中存在 <code>key</code> 的映射，则移除 <code>key</code> 和它所对应的 <code>value</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>：
["MyHashMap", "put", "put", "get", "get", "put", "get", "remove", "get"]
[[], [1, 1], [2, 2], [1], [3], [2, 1], [2], [2], [2]]
<strong>输出</strong>：
[null, null, null, 1, -1, null, 1, null, -1]

<strong>解释</strong>：
MyHashMap myHashMap = new MyHashMap();
myHashMap.put(1, 1); // myHashMap 现在为 [[1,1]]
myHashMap.put(2, 2); // myHashMap 现在为 [[1,1], [2,2]]
myHashMap.get(1);    // 返回 1 ，myHashMap 现在为 [[1,1], [2,2]]
myHashMap.get(3);    // 返回 -1（未找到），myHashMap 现在为 [[1,1], [2,2]]
myHashMap.put(2, 1); // myHashMap 现在为 [[1,1], [2,1]]（更新已有的值）
myHashMap.get(2);    // 返回 1 ，myHashMap 现在为 [[1,1], [2,1]]
myHashMap.remove(2); // 删除键为 2 的数据，myHashMap 现在为 [[1,1]]
myHashMap.get(2);    // 返回 -1（未找到），myHashMap 现在为 [[1,1]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= key, value &lt;= 10<sup>6</sup></code></li>
	<li>最多调用 <code>10<sup>4</sup></code> 次 <code>put</code>、<code>get</code> 和 <code>remove</code> 方法</li>
</ul>

## 解题思路（中文）

### 方法一：静态数组实现

> **思考**
>
> 需要实现键值映射，键与值均在 $[0, 10^6]$，操作不超过 $10^4$ 次。与哈希集合类似，键可直接当作下标。
>
> 开辟长度为 $10^6+1$ 的数组，用 $-1$ 表示缺省。 $\textit{put}$、 $\textit{get}$、 $\textit{remove}$ 分别写成赋值、读取和写回 $-1$，均为 $O(1)$。
>
> 值域与键域相同，哨兵 $-1$ 不会与合法值冲突。空间按值域分配，在本题限制下可行。

直接创建一个大小为 $1000001$ 的数组，初始时数组中的每个元素都为 $-1$，表示哈希表中不存在该键值对。

调用 $\textit{put}$ 方法时，将数组中对应的位置赋值为 `value`；调用 $\textit{get}$ 方法时，返回数组中对应的位置的值；调用 $\textit{remove}$ 方法时，将数组中对应的位置赋值为 $-1$。

以上操作，时间复杂度均为 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need a map whose keys and values lie in $[0, 10^6]$, with at most $10^4$ operations. As with the hash set, the key itself is a valid index.
>
> Allocate an array of length $10^6+1$ filled with $-1$. $\textit{put}$, $\textit{get}$, and $\textit{remove}$ become an assignment, a read, and a write of $-1$.
>
> The sentinel $-1$ is outside the value range, so it cannot collide with a stored value. Space follows the universe, which is acceptable here.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化数组 data[10^6 + 1] 为 -1"]) --> A{"接收操作类型?"}
    A -->|"put(key, val)"| B["置 data[key] = val"]
    A -->|"get(key)"| C(["返回 data[key]"])
    A -->|"remove(key)"| D["重置 data[key] = -1"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[706 Design HashMap.js](./706%20Design%20HashMap.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-hashmap/description/
 */

class MyHashMap {
    data;
    constructor(){
        this.data = new Array(10 ** 6 + 1).fill(-1);
    }
    put(key, value) {
        this.data[key] = value;
    }
    get(key) {
        return this.data[key];
    }
    remove(key) {
        this.data[key] = -1;
    }
}
```

### Go

> 源码：[706 Design HashMap.go](./706%20Design%20HashMap.go)

```go
// @desc see:https://leetcode.com/problems/design-hashmap/description/

type MyHashMap struct {
	data []int
}

func Constructor() MyHashMap {
	data := make([]int, 1000010)
	for i := range data {
		data[i] = -1
	}
	return MyHashMap{data}
}

func (this *MyHashMap) Put(key int, value int) {
	this.data[key] = value
}

func (this *MyHashMap) Get(key int) int {
	return this.data[key]
}

func (this *MyHashMap) Remove(key int) {
	this.data[key] = -1
}

/**
 * Your MyHashMap object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Put(key,value);
 * param_2 := obj.Get(key);
 * obj.Remove(key);
 */
```

### Rust

> 源码：[706 Design HashMap.rs](./706%20Design%20HashMap.rs)

```rust
// @desc see:https://leetcode.com/problems/design-hashmap/description/

pub struct MyHashMap {
    buckets: Vec<Vec<(i32, i32)>>,
    length: usize,
}

fn hash_key(key: i32) -> u32 {
    key.cast_unsigned().wrapping_mul(0x9E37_79B9)
}

impl MyHashMap {
    fn new() -> Self {
        Self {
            buckets: vec![Vec::new(); 4],
            length: 0,
        }
    }

    fn put(&mut self, key: i32, value: i32) {
        let num_buckets = self.buckets.len();
        let bucket_bits = num_buckets.trailing_zeros();
        let hash = hash_key(key);
        let bucket = &mut self.buckets[(hash >> (32 - bucket_bits)) as usize];

        if let Some((_, v)) = bucket.iter_mut().find(|(k, _)| *k == key) {
            *v = value;
        } else {
            if (self.length + 1) * 4 > num_buckets * 3 {
                let mut new_buckets = vec![Vec::new(); num_buckets * 2];

                for bucket in &self.buckets {
                    for &(k, v) in bucket {
                        new_buckets[(hash_key(k) >> (31 - bucket_bits)) as usize].push((k, v));
                    }
                }

                new_buckets[(hash >> (31 - bucket_bits)) as usize].push((key, value));

                self.buckets = new_buckets;
            } else {
                bucket.push((key, value));
            }

            self.length += 1;
        }
    }

    fn bucket_index(&self, key: i32) -> usize {
        let bucket_bits = self.buckets.len().trailing_zeros();

        (hash_key(key) >> (32 - bucket_bits)) as _
    }

    fn get(&self, key: i32) -> i32 {
        let bucket_index = self.bucket_index(key);

        self.buckets[bucket_index]
            .iter()
            .find_map(|&(k, v)| (k == key).then_some(v))
            .unwrap_or(-1)
    }

    fn remove(&mut self, key: i32) {
        let bucket_index = self.bucket_index(key);
        let bucket = &mut self.buckets[bucket_index];

        if let Some(i) = bucket.iter().position(|&(k, _)| k == key) {
            bucket.swap_remove(i);

            self.length -= 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #706](https://leetcode.cn/problems/design-hashmap/description/) · [LeetCode #706](https://leetcode.com/problems/design-hashmap/description/)。
