// @desc see:https://leetcode.com/problems/design-bus-seat-booking-system/description/

struct BusBooking {
    tot: i32,
    min_tot: i32,
    cost_data: Vec<[i32; 4]>,
}

impl BusBooking {
    fn new(n: i32) -> Self {
        Self {
            tot: 0,
            min_tot: 0,
            cost_data: vec![[0; 4]; n as usize],
        }
    }

    fn toggle(&mut self, seat: String) {
        let bytes = seat.as_bytes();
        let j = (bytes[0] - b'A') as usize;
        let i = seat[1..].parse::<usize>().unwrap() - 1;

        if self.cost_data[i][j] > 0 {
            self.min_tot -= 1;
            self.tot -= self.cost_data[i][j];
            self.cost_data[i][j] = 0;
            return;
        }

        let mut cost = 1;
        if (j == 0 && self.cost_data[i][1] > 0) || (j == 3 && self.cost_data[i][2] > 0) {
            cost = 3;
        }
        self.min_tot += 1;
        self.tot += cost;
        self.cost_data[i][j] = cost;
    }

    fn get_total_time(&self) -> i32 {
        self.tot
    }

    fn get_min_time(&self) -> i32 {
        self.min_tot
    }
}
