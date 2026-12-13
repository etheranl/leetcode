// @desc see:https://leetcode.com/problems/design-memory-allocator/description/

// Credit: https://leetcode.com/problems/design-memory-allocator/solutions/3388396/btreemap-hashmap-by-ymlchris-yx8o/

struct Allocator {
    empties: std::collections::BTreeMap<i32, i32>,
    ids: std::collections::HashMap<i32, std::collections::BTreeMap<i32, i32>>,
}

impl Allocator {
    fn new(n: i32) -> Self {
        let mut empties = std::collections::BTreeMap::new();
        empties.insert(0, n - 1);
        return Allocator {
            empties,
            ids: std::collections::HashMap::new(),
        };
    }

    fn allocate(&mut self, size: i32, m_id: i32) -> i32 {
        let mut result_x = -1;
        let mut result_y = -1;
        for (k, v) in self.empties.iter() {
            if size <= *v - *k + 1 {
                result_x = *k;
                result_y = *v;
                break;
            }
        }
        if result_x != -1 {
            self.empties.remove(&result_x);
            if result_y - result_x + 1 > size {
                self.empties.insert(result_x + size, result_y);
            }
            self.ids
                .entry(m_id)
                .or_insert(std::collections::BTreeMap::new());
            Self::merge(
                self.ids.get_mut(&m_id).unwrap(),
                result_x,
                size + result_x - 1,
            );
        }
        result_x
    }

    fn free_memory(&mut self, m_id: i32) -> i32 {
        let mut result = 0;
        let empties = &mut self.empties;
        self.ids.entry(m_id).and_modify(|o| {
            o.retain(|result_x, result_y| {
                result += *result_y + 1 - *result_x;
                Self::merge(empties, *result_x, *result_y);
                false
            });
        });
        result
    }

    fn merge(sorted_list: &mut std::collections::BTreeMap<i32, i32>, result_x: i32, result_y: i32) {
        let mut back_x = -1;
        let mut final_x = sorted_list
            .range(..result_x)
            .next_back()
            .map_or(result_x, |(k, v)| {
                if result_x == 1 + *v {
                    back_x = *k;
                    return *k;
                }
                result_x
            });
        let mut forward_x = -1;
        let mut final_y = sorted_list
            .range((result_y + 1)..)
            .next()
            .map_or(result_y, |(k, v)| {
                if result_y == *k - 1 {
                    forward_x = *k;
                    return *v;
                }
                result_y
            });
        if back_x != -1 {
            sorted_list.remove(&back_x);
        }
        if forward_x != -1 {
            sorted_list.remove(&forward_x);
        }
        sorted_list.insert(final_x, final_y);
    }
}
