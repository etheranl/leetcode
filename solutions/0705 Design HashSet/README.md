# [705. 设计哈希集合 (Design HashSet)](https://leetcode.cn/problems/design-hashset/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`链表`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/design-hashset/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-hashset/description/) | 源码：[JavaScript](./705%20Design%20HashSet.js) · [Go](./705%20Design%20HashSet.go) · [Rust](./705%20Design%20HashSet.rs)

## 题目描述

<p>不使用任何内建的哈希表库设计一个哈希集合（HashSet）。</p>

<p>实现 <code>MyHashSet</code> 类：</p>

<ul>
	<li><code>void add(key)</code> 向哈希集合中插入值 <code>key</code> 。</li>
	<li><code>bool contains(key)</code> 返回哈希集合中是否存在这个值 <code>key</code> 。</li>
	<li><code>void remove(key)</code> 将给定值 <code>key</code> 从哈希集合中删除。如果哈希集合中没有这个值，什么也不做。</li>
</ul>
&nbsp;

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["MyHashSet", "add", "add", "contains", "contains", "add", "contains", "remove", "contains"]
[[], [1], [2], [1], [3], [2], [2], [2], [2]]
<strong>输出：</strong>
[null, null, null, true, false, null, true, null, false]

<strong>解释：</strong>
MyHashSet myHashSet = new MyHashSet();
myHashSet.add(1);      // set = [1]
myHashSet.add(2);      // set = [1, 2]
myHashSet.contains(1); // 返回 True
myHashSet.contains(3); // 返回 False ，（未找到）
myHashSet.add(2);      // set = [1, 2]
myHashSet.contains(2); // 返回 True
myHashSet.remove(2);   // set = [1]
myHashSet.contains(2); // 返回 False ，（已移除）</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= key &lt;= 10<sup>6</sup></code></li>
	<li>最多调用 <code>10<sup>4</sup></code> 次 <code>add</code>、<code>remove</code> 和 <code>contains</code></li>
</ul>

## 解题思路（中文）

### 方法一：静态数组实现

> **思考**
>
> 需要实现不含重复键的集合，键的范围是 $[0, 10^6]$，操作次数不超过 $10^4$。用平衡树或哈希表库函数可以完成，但题目意在自行设计底层存储。
>
> 键本身已是非负整数且上界固定，可直接作为下标。开辟长度为 $10^6+1$ 的布尔数组，添加、删除、查询都变成对单个位置的读写，均为 $O(1)$。
>
> 空间与值域成正比而非与操作次数成正比，在本题限制下可以接受。

直接创建一个大小为 $1000001$ 的数组，初始时数组中的每个元素都为 `false`，表示哈希集合中不存在该元素。

往哈希集合添加元素时，将数组中对应位置的值置为 `true`；删除元素时，将数组中对应位置的值置为 `false`；当查询元素是否存在时，直接返回数组中对应位置的值即可。

以上操作的时间复杂度均为 $O(1)$。

## Solution Explanation (English)

### Solution 1: Static Array Implementation

> **Thinking**
>
> Implement a set of keys in $[0, 10^6]$ with at most $10^4$ operations. A library map would work, but the point is to design the store.
>
> Keys are already non-negative integers with a fixed bound, so they can be indices. A boolean array of length $10^6+1$ turns add, remove, and contains into a single write or read.
>
> Space follows the value range rather than the number of keys; that is acceptable under these limits.

Directly create an array of size $1000001$, initially with each element set to `false`, indicating that the element does not exist in the hash set.

When adding an element to the hash set, set the corresponding position in the array to `true`; when deleting an element, set the corresponding position in the array to `false`; when checking if an element exists, directly return the value at the corresponding position in the array.

The time complexity of the above operations is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化布尔数组 data[10^6 + 1] 为 false"]) --> A{"接收操作类型?"}
    A -->|"add(key)"| B["置 data[key] = true"]
    A -->|"remove(key)"| C["置 data[key] = false"]
    A -->|"contains(key)"| D(["返回 data[key]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[705 Design HashSet.js](./705%20Design%20HashSet.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-hashset/description/
 */

class MyHashSet {
    data;
    constructor(){
        this.data = new Array(10 ** 6 + 1).fill(false);
    }
    add(key) {
        this.data[key] = true;
    }
    remove(key) {
        this.data[key] = false;
    }
    contains(key) {
        return this.data[key];
    }
}
```

### Go

> 源码：[705 Design HashSet.go](./705%20Design%20HashSet.go)

```go
// @desc see:https://leetcode.com/problems/design-hashset/description/

type MyHashSet struct {
	data []bool
}

func Constructor() MyHashSet {
	data := make([]bool, 1000010)
	return MyHashSet{data}
}

func (this *MyHashSet) Add(key int) {
	this.data[key] = true
}

func (this *MyHashSet) Remove(key int) {
	this.data[key] = false
}

func (this *MyHashSet) Contains(key int) bool {
	return this.data[key]
}

/**
 * Your MyHashSet object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Add(key);
 * obj.Remove(key);
 * param_3 := obj.Contains(key);
 */
```

### Rust

> 源码：[705 Design HashSet.rs](./705%20Design%20HashSet.rs)

```rust
// @desc see:https://leetcode.com/problems/design-hashset/description/

pub struct MyHashSet {
    buckets: Vec<Vec<i32>>,
    length: usize,
}

fn hash_key(key: i32) -> u32 {
    key.cast_unsigned().wrapping_mul(0x9E37_79B9)
}

impl MyHashSet {
    fn new() -> Self {
        Self {
            buckets: vec![Vec::new(); 4],
            length: 0,
        }
    }

    fn add(&mut self, key: i32) {
        let num_buckets = self.buckets.len();
        let bucket_bits = num_buckets.trailing_zeros();
        let hash = hash_key(key);
        let bucket = &mut self.buckets[(hash >> (32 - bucket_bits)) as usize];

        if !bucket.contains(&key) {
            if (self.length + 1) * 4 > num_buckets * 3 {
                let mut new_buckets = vec![Vec::new(); num_buckets * 2];

                for bucket in &self.buckets {
                    for &k in bucket {
                        new_buckets[(hash_key(k) >> (31 - bucket_bits)) as usize].push(k);
                    }
                }

                new_buckets[(hash >> (31 - bucket_bits)) as usize].push(key);

                self.buckets = new_buckets;
            } else {
                bucket.push(key);
            }

            self.length += 1;
        }
    }

    fn bucket_index(&self, key: i32) -> usize {
        let bucket_bits = self.buckets.len().trailing_zeros();

        (hash_key(key) >> (32 - bucket_bits)) as _
    }

    fn remove(&mut self, key: i32) {
        let bucket_index = self.bucket_index(key);
        let bucket = &mut self.buckets[bucket_index];

        if let Some(i) = bucket.iter().position(|&k| k == key) {
            bucket.swap_remove(i);

            self.length -= 1;
        }
    }

    fn contains(&self, key: i32) -> bool {
        let bucket_index = self.bucket_index(key);

        self.buckets[bucket_index].contains(&key)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #705](https://leetcode.cn/problems/design-hashset/description/) · [LeetCode #705](https://leetcode.com/problems/design-hashset/description/)。
