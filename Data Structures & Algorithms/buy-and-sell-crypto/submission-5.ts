class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let prevBuyPoint = 0;
        let profit = 0;
        let profitBuyPoint = 0;
        for (let i = 1; i < prices.length; ++i) {
            if (prices[i] - prices[prevBuyPoint] > profit || prices[i] - prices[profitBuyPoint] > profit) {
                const isLessThanProfitBuyPrice = prices[prevBuyPoint] < prices[profitBuyPoint];

                profit = isLessThanProfitBuyPrice
                    ? prices[i] - prices[prevBuyPoint]
                    : prices[i] - prices[profitBuyPoint];
                profitBuyPoint = isLessThanProfitBuyPrice ? prevBuyPoint : profitBuyPoint;
                prevBuyPoint = i;
            }

            if (prices[i] < prices[prevBuyPoint]) prevBuyPoint = i;
        }

        return profit;
    }
}
