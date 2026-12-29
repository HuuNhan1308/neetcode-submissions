class MinStack {
    private array: number[];
    private mins: number[];

    constructor() {
        this.array = new Array<number>();
        this.mins = new Array<number>();
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.array.push(val);
        const currentMin =
            this.mins.length === 0 ? val : Math.min(this.mins[this.mins.length - 1], val);
        this.mins.push(currentMin);
    }

    /**
     * @return {void}
     */
    pop(): void {
        this.array.pop();
        this.mins.pop();
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.array[this.array.length - 1];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.mins[this.mins.length - 1];
    }
}
