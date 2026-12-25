class CartPage {
    private items: string[] = [];

    addItem(name: string): void {
        this.items.push(name);
        console.log(`Added ${name}`);
    }

    count(): number {
        return this.items.length;
    }

    clear(): void {
        this.items = [];
    }

}

const cart = new CartPage();
cart.addItem("Hammer");
cart.addItem("Saq");
console.log(cart.count());
cart.clear();
console.log(cart.count());
