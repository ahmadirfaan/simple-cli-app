var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// Helper function to get random phone series
function getRandomPhoneSeries() {
    const phoneSeries = ['Jaguar', 'Leopard', 'Lion'];
    return phoneSeries[Math.floor(Math.random() * phoneSeries.length)];
}
class Technician {
    constructor(name, averageRepairTime) {
        this._name = name;
        this._averageRepairTime = averageRepairTime;
        this._isBusy = false;
        this._repairLogs = [];
    }
    set name(name) {
        this._name = name;
    }
    get name() {
        return this._name;
    }
    set averageRepairTime(averageRepairTime) {
        this._averageRepairTime = averageRepairTime;
    }
    get averageRepairTime() {
        return this._averageRepairTime;
    }
    get isBusy() {
        return this._isBusy;
    }
    get repairLogs() {
        return this._repairLogs;
    }
    repairing(customer) {
        return __awaiter(this, void 0, void 0, function* () {
            this._isBusy = true;
            console.log(`>> Technician ${this._name} is repairing ${customer.name}'s phone. Customer phone is ${customer.phoneSeries} series <<`);
            return new Promise((resolve) => {
                setTimeout(() => {
                    console.log(`   REPAIRING DONE: ${this._name} FIXED ${customer.name}'s phone!`);
                    // Log the repair
                    this._repairLogs.push({
                        customerName: customer.name,
                        phone: customer.phoneSeries,
                        phoneRepairedBy: this._name
                    });
                    this._isBusy = false;
                    resolve(customer);
                }, this._averageRepairTime * 1000);
            });
        });
    }
}
class Customer {
    constructor(name, phoneSeries, queueNumber = 0) {
        this._name = name;
        this._phoneSeries = phoneSeries;
        this._queueNumber = queueNumber;
    }
    set name(name) {
        this._name = name;
    }
    get name() {
        return this._name;
    }
    set phoneSeries(phoneSeries) {
        this._phoneSeries = phoneSeries;
    }
    get phoneSeries() {
        return this._phoneSeries;
    }
    get queueNumber() {
        return this._queueNumber;
    }
}
class ServiceCenter {
    constructor(name, address, technicians, customers) {
        this._name = name;
        this._address = address;
        this._technicians = technicians;
        this._customers = customers;
        this._startTime = 0;
    }
    get name() {
        return this._name;
    }
    startOperating() {
        return __awaiter(this, void 0, void 0, function* () {
            this._startTime = Date.now();
            // Loop until all processing is complete:
            // Continue while there are customers in the queue OR any technician is currently busy
            while (this._customers.length > 0 || this._technicians.some(tech => tech.isBusy)) {
                yield this.processCustomers();
                // Wait a small tick to prevent tight loop and allow time to pass
                yield new Promise(resolve => setTimeout(resolve, 100));
            }
            // Print final summary
            this.printSummary();
        });
    }
    processCustomers() {
        return __awaiter(this, void 0, void 0, function* () {
            // Try to assign waiting customers to available technicians
            this._technicians.forEach(tech => {
                if (!tech.isBusy && this._customers.length > 0) {
                    const customer = this._customers.shift();
                    console.log(`${tech.name} available, call another customer...`);
                    // Start repair (fire and forget - the main loop monitors isBusy state)
                    tech.repairing(customer);
                }
            });
        });
    }
    printSummary() {
        const elapsedTime = ((Date.now() - this._startTime) / 1000).toFixed(2);
        console.log('\n');
        console.log('Service Center Log for today:');
        console.log('\n');
        // Collect all repair logs
        const allLogs = [];
        this._technicians.forEach(tech => {
            allLogs.push(...tech.repairLogs);
        });
        // Sort all logs based on customer name
        allLogs.sort((a, b) => a.customerName.localeCompare(b.customerName));
        // Display in table format
        const logTable = allLogs.map(log => ({
            'Customer Name': log.customerName,
            'Phone Group': log.phone,
            'Technician': log.phoneRepairedBy
        }));
        console.table(logTable);
        console.log(`\nDone in ${elapsedTime}s.`);
    }
}
// ====================================================================================
// MAIN
// ====================================================================================
// Define Technician
const dalton = new Technician('Dalton', 15); // 15 seconds (10 minutes)
const wapol = new Technician('Wapol', 25); // 25 seconds (20 minutes)
const technicians = [dalton, wapol];
// Define Customer
// Generate 10 customers with random phone series
const customers = new Array(10).fill(null).map((_, index) => {
    const customer = new Customer(`Customer ${index}`, getRandomPhoneSeries(), index);
    return customer;
});
// Define Service Center
const serviceCenter = new ServiceCenter('First Service Center', 'Long Ring Long Land Street', technicians, customers);
console.log('Customer on queue: ');
const customerTable = customers.map(c => ({
    'Customer Name': c.name,
    'Phone Series': c.phoneSeries,
    'Queue Number': c.queueNumber
}));
console.table(customerTable);
console.log('\n');
// Begin Operating
console.log(`${serviceCenter.name} start operating today: `);
serviceCenter.startOperating().catch(err => console.log(err));
