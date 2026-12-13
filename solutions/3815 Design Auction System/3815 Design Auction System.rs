// @desc see:https://leetcode.com/problems/design-auction-system/description/

use std::collections::{BinaryHeap, HashMap};

#[derive(Default)]
struct ItemBids {
    bids: HashMap<i32, i32>,
    heap: BinaryHeap<(i32, i32)>,
}

struct AuctionSystem {
    items: HashMap<i32, ItemBids>,
}

impl AuctionSystem {
    fn new() -> Self {
        Self {
            items: HashMap::new(),
        }
    }

    fn add_bid(&mut self, user_id: i32, item_id: i32, bid_amount: i32) {
        let entry = self.items.entry(item_id).or_default();
        entry.bids.insert(user_id, bid_amount);
        entry.heap.push((bid_amount, user_id));
    }

    fn update_bid(&mut self, user_id: i32, item_id: i32, new_amount: i32) {
        let entry = self.items.entry(item_id).or_default();
        entry.bids.insert(user_id, new_amount);
        entry.heap.push((new_amount, user_id));
    }

    fn remove_bid(&mut self, user_id: i32, item_id: i32) {
        if let Some(entry) = self.items.get_mut(&item_id) {
            entry.bids.remove(&user_id);
        }
    }

    fn get_highest_bidder(&mut self, item_id: i32) -> i32 {
        let Some(entry) = self.items.get_mut(&item_id) else {
            return -1;
        };
        while let Some(&(amount, user_id)) = entry.heap.peek() {
            if entry.bids.get(&user_id) == Some(&amount) {
                return user_id;
            }
            entry.heap.pop();
        }
        -1
    }
}
