// Helper function to get random phone series
function getRandomPhoneSeries(): string {
  const phoneSeries = ['Jaguar', 'Leopard', 'Lion'];
  return phoneSeries[Math.floor(Math.random() * phoneSeries.length)];
}

// Interface for repair log
interface RepairLog {
  customerName: string;
  phone: string;
  phoneRepairBy: string;
}

class Technician {
  private _name: string;
  private _averageRepairTime: number; // in seconds
  private _isBusy: boolean;
  private _repairLogs: RepairLog[];

  constructor(name: string, averageRepairTime: number) {
    this._name = name;
    this._averageRepairTime = averageRepairTime;
    this._isBusy = false;
    this._repairLogs = [];
  }

  public set name(name: string) {
    this._name = name;
  }

  public get name() {
    return this._name;
  }

  public set averageRepairTime(averageRepairTime: number) {
    this._averageRepairTime = averageRepairTime;
  }

  public get averageRepairTime() {
    return this._averageRepairTime;
  }

  public get isBusy() {
    return this._isBusy;
  }

  public get repairLogs() {
    return this._repairLogs;
  }

  public async repairing(customer: Customer): Promise<Customer> {
    this._isBusy = true;
    console.log(`>> Technician ${this._name} is repairing ${customer.name}'s phone. Customer phone is ${customer.phoneSeries} series <<`);

    return new Promise<Customer>((resolve) => {
      setTimeout(() => {
        console.log(`   REPAIRING DONE: ${this._name} FIXED ${customer.name}'s phone!`);

        // Log the repair
        this._repairLogs.push({
          customerName: customer.name,
          phone: customer.phoneSeries,
          phoneRepairBy: this._name
        });

        this._isBusy = false;
        resolve(customer);
      }, this._averageRepairTime * 1000);
    });
  }

  // you can add your own method here

}

class Customer {
  private _name: string;
  private _phoneSeries: string;
  private _queueNumber: number;

  constructor(name: string, phoneSeries: string, queueNumber: number = 0) {
    this._name = name;
    this._phoneSeries = phoneSeries;
    this._queueNumber = queueNumber;
  }

  public set name(name: string) {
    this._name = name;
  }

  public get name() {
    return this._name;
  }

  public set phoneSeries(phoneSeries: string) {
    this._phoneSeries = phoneSeries;
  }

  public get phoneSeries() {
    return this._phoneSeries;
  }

  public get queueNumber() {
    return this._queueNumber;
  }

  // you can add your own method here
}

class ServiceCenter {
  private _name: string;
  private _address: string;
  private _technicians: Technician[];
  private _customers: Customer[];
  private _customerQueue: Customer[];
  private _startTime: number;

  constructor(name: string, address: string, technicians: Technician[], customers: Customer[]) {
    this._name = name;
    this._address = address;
    this._technicians = technicians;
    this._customers = customers;
    this._customerQueue = [...customers];
    this._startTime = 0;
  }

  public get name() {
    return this._name;
  }

  public async startOperating() {
    this._startTime = Date.now();

    // Start processing customers recursively
    await this.processCustomers();

    // Print final summary
    this.printSummary();
  }

  private async processCustomers(): Promise<void> {
    // Base case: no more customers in queue
    if (this._customerQueue.length === 0) {
      return;
    }

    // Find available technician
    const availableTechnician = this._technicians.find(tech => !tech.isBusy);

    if (availableTechnician && this._customerQueue.length > 0) {
      const customer = this._customerQueue.shift()!;
      console.log(`${availableTechnician.name} available, call another customer...`);

      // Start repair (non-blocking)
      availableTechnician.repairing(customer).then(() => {
        // After repair is done, process next customer recursively
        this.processCustomers();
      });

      // Immediately try to assign next customer to another technician
      await this.processCustomers();
    } else {
      // Wait a bit and try again
      await new Promise(resolve => setTimeout(resolve, 100));
      await this.processCustomers();
    }
  }

  private printSummary() {
    const elapsedTime = ((Date.now() - this._startTime) / 1000).toFixed(2);

    console.log('\n');
    console.log('Service Center Log for today:');
    console.log('\n');

    // Collect all repair logs
    const allLogs: RepairLog[] = [];
    this._technicians.forEach(tech => {
      allLogs.push(...tech.repairLogs);
    });

    // Display in table format
    console.table(allLogs);

    console.log(`\nDone in ${elapsedTime}s.`);
  }

  // you can add your own method here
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
const serviceCenter: ServiceCenter = new ServiceCenter('First Service Center', 'Long Ring Long Land Street', technicians, customers);
console.log('Customer on queue: ');
console.table(customers);
console.log('\n');

// Begin Operating
console.log(`${serviceCenter.name} start operating today: `);
serviceCenter.startOperating().catch(err => console.log(err));
