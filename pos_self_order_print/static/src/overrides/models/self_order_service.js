/** @odoo-module */

import { SelfOrder } from "@pos_self_order/app/self_order_service";
import { patch } from "@web/core/utils/patch";

class ConsolePrinter {
    constructor(selfOrderService) {
        this.selfOrder = selfOrderService;
    }

    printReceipt(receipt) {
        const order = this.selfOrder.currentOrder;
        if (order) {
            const receiptData =
                "--- Receipt Data ---\n\n" +
                JSON.stringify(order, null, 2) +
                "\n\n--- End of Receipt Data ---";

            console.log(receiptData);

            fetch("http://localhost:10113/receipt", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(order),
            })
                .then((response) => response.text())
                .then((data) => {
                    console.log(data);
                })
                .catch((error) => {
                    console.error("Error:", error);
                });
        } else {
            console.log("--- No current order found for receipt printing ---");
            console.log(JSON.stringify(receipt, null, 2)); // Log the empty receipt if any
        }
        // Return a success object to prevent the TypeError
        return Promise.resolve({
            message: { title: "Receipt logged to console." },
        });
    }
}

patch(SelfOrder.prototype, {
    async setup() {
        await super.setup(...arguments);
        // Pass the SelfOrder instance to the ConsolePrinter
        this.printer.setPrinter(new ConsolePrinter(this));
    },
});
