// Unit tests for Phonetic Service Center
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// Mock console methods for testing
const originalLog = console.log;
const originalTable = console.table;
let logOutput = [];
function mockConsole() {
    logOutput = [];
    console.log = (message) => {
        logOutput.push(String(message));
    };
    console.table = (data) => {
        logOutput.push(JSON.stringify(data));
    };
}
function restoreConsole() {
    console.log = originalLog;
    console.table = originalTable;
}
// Helper function to get random phone series
function getRandomPhoneSeries() {
    const phoneSeries = ['Jaguar', 'Leopard', 'Lion'];
    return phoneSeries[Math.floor(Math.random() * phoneSeries.length)];
}
// Test getRandomPhoneSeries
function testGetRandomPhoneSeries() {
    const validSeries = ['Jaguar', 'Leopard', 'Lion'];
    const result = getRandomPhoneSeries();
    if (validSeries.indexOf(result) === -1) {
        throw new Error(`Test failed: getRandomPhoneSeries returned invalid series: ${result}`);
    }
    console.log('✓ testGetRandomPhoneSeries passed');
}
// Test multiple calls to ensure randomness is working
function testGetRandomPhoneSeriesRandomness() {
    const results = new Set();
    // Call 20 times to increase chance of getting different values
    for (let i = 0; i < 20; i++) {
        results.add(getRandomPhoneSeries());
    }
    // We should get at least 2 different values in 20 tries
    if (results.size < 2) {
        throw new Error('Test failed: getRandomPhoneSeries does not appear to be random');
    }
    console.log('✓ testGetRandomPhoneSeriesRandomness passed');
}
// Test Technician class
class Technician {
    constructor(name, averageRepairTime) {
        this._name = name;
        this._averageRepairTime = averageRepairTime;
        this._isBusy = false;
        this._repairLogs = [];
    }
    get name() {
        return this._name;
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
            return new Promise((resolve) => {
                setTimeout(() => {
                    this._repairLogs.push({
                        customerName: customer.name,
                        phone: customer.phoneSeries,
                        phoneRepairBy: this._name
                    });
                    this._isBusy = false;
                    resolve(customer);
                }, this._averageRepairTime * 1000);
            });
        });
    }
}
function testTechnicianCreation() {
    const tech = new Technician('Dalton', 15);
    if (tech.name !== 'Dalton') {
        throw new Error('Test failed: Technician name not set correctly');
    }
    if (tech.averageRepairTime !== 15) {
        throw new Error('Test failed: Technician averageRepairTime not set correctly');
    }
    if (tech.isBusy !== false) {
        throw new Error('Test failed: Technician should not be busy initially');
    }
    if (tech.repairLogs.length !== 0) {
        throw new Error('Test failed: Technician should have no repair logs initially');
    }
    console.log('✓ testTechnicianCreation passed');
}
function testTechnicianRepairing() {
    return __awaiter(this, void 0, void 0, function* () {
        const tech = new Technician('Dalton', 0.1); // 0.1 seconds for fast test
        const customer = { name: 'Customer 0', phoneSeries: 'Jaguar' };
        mockConsole();
        // Start repair
        const repairPromise = tech.repairing(customer);
        // Should be busy during repair
        if (!tech.isBusy) {
            restoreConsole();
            throw new Error('Test failed: Technician should be busy during repair');
        }
        // Wait for repair to complete
        yield repairPromise;
        // Should not be busy after repair
        if (tech.isBusy) {
            restoreConsole();
            throw new Error('Test failed: Technician should not be busy after repair');
        }
        // Should have one repair log
        if (tech.repairLogs.length !== 1) {
            restoreConsole();
            throw new Error('Test failed: Technician should have one repair log');
        }
        // Check repair log content
        const log = tech.repairLogs[0];
        if (log.customerName !== 'Customer 0' || log.phone !== 'Jaguar' || log.phoneRepairBy !== 'Dalton') {
            restoreConsole();
            throw new Error('Test failed: Repair log content is incorrect');
        }
        restoreConsole();
        console.log('✓ testTechnicianRepairing passed');
    });
}
// Test Customer class
class Customer {
    constructor(name, phoneSeries, queueNumber = 0) {
        this._name = name;
        this._phoneSeries = phoneSeries;
        this._queueNumber = queueNumber;
    }
    get name() {
        return this._name;
    }
    get phoneSeries() {
        return this._phoneSeries;
    }
    get queueNumber() {
        return this._queueNumber;
    }
}
function testCustomerCreation() {
    const customer = new Customer('Customer 0', 'Jaguar', 0);
    if (customer.name !== 'Customer 0') {
        throw new Error('Test failed: Customer name not set correctly');
    }
    if (customer.phoneSeries !== 'Jaguar') {
        throw new Error('Test failed: Customer phoneSeries not set correctly');
    }
    if (customer.queueNumber !== 0) {
        throw new Error('Test failed: Customer queueNumber not set correctly');
    }
    console.log('✓ testCustomerCreation passed');
}
// Run all tests
function runTests() {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('Running unit tests...\n');
        try {
            testGetRandomPhoneSeries();
            testGetRandomPhoneSeriesRandomness();
            testTechnicianCreation();
            yield testTechnicianRepairing();
            testCustomerCreation();
            console.log('\n✅ All tests passed!');
        }
        catch (error) {
            console.error('\n❌ Test suite failed:');
            console.error(error);
            throw error;
        }
    });
}
runTests();
