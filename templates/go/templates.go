// Zero-dependency Go algorithm templates for LeetCode & interviews.
// Copy any structure/function directly into a LeetCode Go submission.
package templates

import "container/heap"

// --- 1. Generic Min/Max Heap (container/heap) ---

type Heap[T any] struct {
	data []T
	less func(a, b T) bool
}

func NewHeap[T any](less func(a, b T) bool) *Heap[T] {
	return &Heap[T]{less: less}
}

func (h Heap[T]) Len() int           { return len(h.data) }
func (h Heap[T]) Less(i, j int) bool { return h.less(h.data[i], h.data[j]) }
func (h Heap[T]) Swap(i, j int)      { h.data[i], h.data[j] = h.data[j], h.data[i] }
func (h *Heap[T]) Push(x any)        { h.data = append(h.data, x.(T)) }
func (h *Heap[T]) Pop() any {
	old := h.data
	n := len(old)
	v := old[n-1]
	h.data = old[:n-1]
	return v
}
func (h *Heap[T]) PushVal(v T) { heap.Push(h, v) }
func (h *Heap[T]) PopVal() T   { return heap.Pop(h).(T) }
func (h *Heap[T]) Peek() T     { return h.data[0] }

// --- 2. Disjoint Set Union (Path Compression + Union by Size) ---

type DSU struct {
	Parent     []int
	Size       []int
	Components int
}

func NewDSU(n int) *DSU {
	p := make([]int, n)
	sz := make([]int, n)
	for i := 0; i < n; i++ {
		p[i] = i
		sz[i] = 1
	}
	return &DSU{Parent: p, Size: sz, Components: n}
}

func (d *DSU) Find(x int) int {
	r := x
	for d.Parent[r] != r {
		r = d.Parent[r]
	}
	for d.Parent[x] != r {
		d.Parent[x], x = r, d.Parent[x]
	}
	return r
}

func (d *DSU) Union(a, b int) bool {
	ra, rb := d.Find(a), d.Find(b)
	if ra == rb {
		return false
	}
	if d.Size[ra] < d.Size[rb] {
		ra, rb = rb, ra
	}
	d.Parent[rb] = ra
	d.Size[ra] += d.Size[rb]
	d.Components--
	return true
}

// --- 3. Fenwick Tree (Binary Indexed Tree, 1-indexed) ---

type Fenwick struct {
	bit []int64
}

func NewFenwick(n int) *Fenwick {
	return &Fenwick{bit: make([]int64, n+1)}
}

func (f *Fenwick) Add(i int, delta int64) {
	for ; i < len(f.bit); i += i & -i {
		f.bit[i] += delta
	}
}

func (f *Fenwick) PrefixSum(i int) int64 {
	var s int64
	for ; i > 0; i -= i & -i {
		s += f.bit[i]
	}
	return s
}

func (f *Fenwick) RangeSum(l, r int) int64 {
	if l > r {
		return 0
	}
	return f.PrefixSum(r) - f.PrefixSum(l-1)
}

// --- 4. Modular Arithmetic & Sieve ---

const Mod int64 = 1_000_000_007

func ModPow(base, exp, mod int64) int64 {
	res := int64(1)
	b := ((base % mod) + mod) % mod
	for exp > 0 {
		if exp&1 == 1 {
			res = (res * b) % mod
		}
		b = (b * b) % mod
		exp >>= 1
	}
	return res
}

func SievePrimes(n int) []int {
	if n < 2 {
		return nil
	}
	comp := make([]bool, n+1)
	primes := make([]int, 0, n/10)
	for i := 2; i*i <= n; i++ {
		if !comp[i] {
			for j := i * i; j <= n; j += i {
				comp[j] = true
			}
		}
	}
	for i := 2; i <= n; i++ {
		if !comp[i] {
			primes = append(primes, i)
		}
	}
	return primes
}

// --- 5. KMP String Search ---

func KMPSearch(text, pattern string) []int {
	if len(pattern) == 0 {
		return []int{0}
	}
	pi := make([]int, len(pattern))
	for i, j := 1, 0; i < len(pattern); i++ {
		for j > 0 && pattern[i] != pattern[j] {
			j = pi[j-1]
		}
		if pattern[i] == pattern[j] {
			j++
		}
		pi[i] = j
	}
	var res []int
	for i, j := 0, 0; i < len(text); i++ {
		for j > 0 && text[i] != pattern[j] {
			j = pi[j-1]
		}
		if text[i] == pattern[j] {
			j++
		}
		if j == len(pattern) {
			res = append(res, i-len(pattern)+1)
			j = pi[j-1]
		}
	}
	return res
}
